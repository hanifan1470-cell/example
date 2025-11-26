export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 to-purple-600">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white drop-shadow-lg mb-4">
          Halo 👋
        </h1>
        <p className="text-lg text-white/90">
          Selamat datang di website saya!
        </p>
        <button className="mt-6 px-6 py-3 bg-white text-blue-600 font-semibold rounded-2xl shadow-lg hover:bg-blue-100 transition">
          Mulai Sekarang
        </button>
      </div>
    </div>
  );
}
