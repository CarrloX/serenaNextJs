import Link from "next/link";

export function Hero() {
  return (
    <div className="relative bg-gradient-to-r from-purple-100 to-pink-100 py-20 px-4">
      <div className="container mx-auto flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Descubre la belleza natural
        </h1>
        <p className="text-xl text-gray-700 mb-8 max-w-2xl">
          Productos de belleza naturales y orgánicos para cuidar tu piel y cabello
          con ingredientes de la más alta calidad.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/products"
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Ver Productos
          </Link>
          <Link
            href="/kit-builder"
            className="bg-white hover:bg-gray-100 text-purple-700 font-semibold py-3 px-6 border border-purple-200 rounded-lg transition-colors"
          >
            Arma tu Kit
          </Link>
        </div>
      </div>
    </div>
  );
}
