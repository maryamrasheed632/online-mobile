

import Footer from "@/components/footer";
import Header from "@/components/header";
import ProductCard from "@/components/productCard";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <>
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-10">
        <section className="text-center mb-10">
          <h2 className="text-4xl font-bold text-blue-600">Welcome to MobileMart</h2>
          <p className="text-gray-600 mt-2">
            Find the latest smartphones at the best prices.
          </p>
        </section>
        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
