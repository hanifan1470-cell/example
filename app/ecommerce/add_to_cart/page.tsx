"use client";

import React, { useState } from "react";
import Image from 'next/image';

type Product = {
  id: number;
  name: string;
  price: number;
  imageUrl?: string;
};

const products: Product[] = [
  { id: 1, name: "Bali Beach Escape", price: 19.99, imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80' },
  { id: 2, name: "Mountain Adventure", price: 24.99, imageUrl: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80' },
  { id: 3, name: "City Lights", price: 29.99, imageUrl: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=400&q=80' },
  { id: 4, name: "Island Retreat", price: 34.99, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80' },
];

export default function AddToCartPage() {
  const [cart, setCart] = useState<Product[]>([]);
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  // no local success state; checkout handled on separate page

  const addToCart = (product: Product) => {
    setCart((prev) => [...prev, product]);
    setQuantities((q) => ({ ...q, [product.id]: (q[product.id] || 0) + 1 }));
  };

  const updateQuantity = (productId: number, value: number) => {
    setQuantities((q) => ({ ...q, [productId]: Math.max(0, value) }));
    // remove from cart if quantity 0
    setCart((prev) => prev.filter((p) => (quantities[p.id] ?? 1) !== 0 || p.id !== productId));
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * (quantities[item.id] || 1)), 0);

  // Checkout is handled on /ecommerce/checkout (redirect)

  return (
    <div className="container py-5">
      <h1 className="mb-4">E-Shop</h1>

      <div className="row">
        <div className="col-lg-8">
          <div className="row g-3">
            {products.map((product) => (
              <div className="col-md-6" key={product.id}>
                <div className="card h-100 shadow-sm">
                  {product.imageUrl && (
                    <div className="ratio ratio-16x9">
                      <Image src={product.imageUrl} alt={product.name} width={400} height={225} className="card-img-top" unoptimized />
                    </div>
                  )}
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{product.name}</h5>
                    <p className="card-text text-muted">${product.price.toFixed(2)}</p>
                    <div className="d-flex gap-2 align-items-center mt-auto">
                      <div className="input-group input-group-sm w-auto">
                        <button className="btn btn-outline-secondary" onClick={() => updateQuantity(product.id, (quantities[product.id] || 0) - 1)}>-</button>
                        <span className="input-group-text">{quantities[product.id] || 0}</span>
                        <button className="btn btn-outline-secondary" onClick={() => addToCart(product)}>+</button>
                      </div>
                      <button className="btn btn-primary btn-sm ms-auto" onClick={() => {
                        const payloadCart = [...cart];
                        const payloadQuantities = { ...quantities };
                        if (!payloadCart.find((p) => p.id === product.id)) {
                          payloadCart.push(product);
                          payloadQuantities[product.id] = (payloadQuantities[product.id] || 0) + 1;
                        }
                        if (typeof window !== 'undefined') {
                          sessionStorage.setItem('checkout_cart', JSON.stringify({ cart: payloadCart, quantities: payloadQuantities }));
                          window.location.href = '/ecommerce/checkout';
                        }
                      }}>Checkout</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="col-lg-4">
          <div className="card sticky-top" style={{ top: '80px' }}>
            <div className="card-body">
              <h5 className="card-title">Your Cart</h5>

              {cart.length === 0 ? (
                <p className="text-muted">Keranjang kosong.</p>
              ) : (
                <>
                  <ul className="list-group mb-3">
                    {cart.map((item, idx) => (
                      <li className="list-group-item d-flex justify-content-between align-items-center" key={idx}>
                        <div>
                          <strong>{item.name}</strong>
                          <div className="text-muted small">Qty: {quantities[item.id] || 1}</div>
                        </div>
                        <div>${((item.price) * (quantities[item.id] || 1)).toFixed(2)}</div>
                      </li>
                    ))}
                  </ul>

                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div><strong>Subtotal:</strong></div>
                    <div className="h5 mb-0">${subtotal.toFixed(2)}</div>
                  </div>

                  <div className="d-grid gap-2">
                    <button className="btn btn-success" onClick={() => {
                      if (typeof window !== 'undefined') {
                        sessionStorage.setItem('checkout_cart', JSON.stringify({ cart, quantities }));
                        window.location.href = '/ecommerce/checkout';
                      }
                    }}>Proceed to Checkout</button>
                    <button className="btn btn-outline-secondary" onClick={() => { setCart([]); setQuantities({}); }}>Clear Cart</button>
                  </div>
                </>
              )}

            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
