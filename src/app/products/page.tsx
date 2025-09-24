
import Footer from "@/components/footer";
import Header from "@/components/header";
import ProductCard from "@/components/productCard";
import { products } from "@/lib/products";

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-3xl font-bold mb-6">All Products</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
