import { products } from "@/lib/products";
import { notFound } from "next/navigation";


import Image from "next/image";
import Header from "@/components/header";
import Button from "@/components/button ";
import Footer from "@/components/footer";


interface Props {
  params: { id: string };
}

export default function ProductDetail({ params }: Props) {
  const product = products.find(p => p.id === Number(params.id));
  if (!product) return notFound();

  return (
    <>
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-10">
        <div className="grid md:grid-cols-2 gap-8">
          <Image
            src={product.image}
            alt={product.title}
            width={500}
            height={500}
            className="rounded-md"
          />
          <div>
            <h2 className="text-3xl font-bold">{product.title}</h2>
            <p className="text-blue-600 text-2xl font-semibold my-2">
              ${product.price}
            </p>
            <p className="text-gray-700 mb-4">{product.description}</p>
            <Button>Add to Cart</Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
