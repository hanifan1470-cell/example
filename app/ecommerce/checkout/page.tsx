"use client";

import React, { useEffect, useState } from 'react';

type Product = { id:number; name:string; price:number; };
type CartData = { cart: Product[]; quantities: Record<number, number> };

export default function CheckoutPage() {
  const [cartData, setCartData] = useState<CartData | null>(null);
  const [processing, setProcessing] = useState(false);
  const [paid, setPaid] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const raw = sessionStorage.getItem('checkout_cart');
      if (raw) {
        try {
          setCartData(JSON.parse(raw));
        } catch (e) {
          console.error('failed parse checkout_cart', e);
        }
      }
    }
  }, []);

  const total = cartData ? cartData.cart.reduce((s, it) => s + (it.price * (cartData.quantities[it.id]||1)), 0) : 0;

  const handlePay = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setPaid(true);
      sessionStorage.removeItem('checkout_cart');
    }, 1500);
  };

  if (!cartData) return (
    <div className="container py-5">
      <h3>Checkout</h3>
      <p>No items found for checkout. Please add products to cart first.</p>
      <a className="btn btn-link mt-2" href="/ecommerce">Back to shop</a>
    </div>
  );

  return (
    <div className="container py-5">
      <div className="bg-primary bg-gradient text-white rounded-3 p-4 mb-4 shadow-sm">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h2 className="mb-0">Checkout</h2>
            <small className="opacity-75">Secure payment &amp; fast delivery</small>
          </div>
          <div>
            <span className="badge bg-light text-dark">Step 3 of 3</span>
          </div>
        </div>
      </div>

      <div className="mb-3">
        <div className="d-flex gap-3 justify-content-center">
          <div className="text-center">
            <div className="badge rounded-pill bg-secondary mb-1">1</div>
            <div className="small text-muted">Cart</div>
          </div>
          <div className="text-center">
            <div className="badge rounded-pill bg-secondary mb-1">2</div>
            <div className="small text-muted">Details</div>
          </div>
          <div className="text-center">
            <div className="badge rounded-pill bg-primary mb-1">3</div>
            <div className="small">Payment</div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Order Summary</h5>
              <div className="list-group list-group-flush">
                {cartData.cart.map((it:Product, idx:number) => (
                  <div key={idx} className="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <strong>{it.name}</strong>
                      <div className="small text-muted">Qty: {cartData.quantities[it.id] || 1}</div>
                    </div>
                    <div className="fw-semibold">${(it.price * (cartData.quantities[it.id]||1)).toFixed(2)}</div>
                  </div>
                ))}
              </div>

              <div className="d-flex justify-content-between mt-3">
                <div>
                  <div className="small text-muted">Shipping</div>
                  <div className="fw-semibold">Free</div>
                </div>
                <div className="h5 mb-0">${total.toFixed(2)}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Payment</h5>
              {!paid ? (
                <>
                  <div className="mb-3">
                    <label className="form-label">Cardholder name</label>
                    <input className="form-control form-control-lg" placeholder="Full name" />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Card number</label>
                    <input className="form-control form-control-lg" placeholder="4242 4242 4242 4242" />
                  </div>
                  <div className="d-flex gap-2 mb-3">
                    <input className="form-control" placeholder="MM/YY" />
                    <input className="form-control" placeholder="CVC" />
                  </div>
                  <div className="d-grid">
                    <button className="btn btn-primary btn-lg" onClick={handlePay} disabled={processing}>{processing ? 'Processing...' : `Pay $${total.toFixed(2)}`}</button>
                    <a className="btn btn-link mt-2 text-decoration-none" href="/ecommerce">Back to shop</a>
                  </div>
                </>
              ) : (
                <div className="alert alert-success">
                  <h6 className="mb-1">Payment successful</h6>
                  <p className="mb-0">Thank you for your purchase — your order is confirmed.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
