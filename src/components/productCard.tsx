import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import Button from "./button ";


interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
      <Image
        src={product.image}
        alt={product.title}
        width={300}
        height={300}
        className="rounded-md object-cover mx-auto"
      />
      <h3 className="mt-3 text-lg font-semibold">{product.title}</h3>
      <p className="text-blue-600 font-bold">${product.price}</p>
      <div className="mt-2 flex justify-between">
        <Link href={`/products/${product.id}`}>
          <Button>View</Button>
        </Link>
        <Button>Add to Cart</Button>
      </div>
    </div>
  );
}
