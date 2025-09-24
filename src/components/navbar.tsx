"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/cart", label: "Cart" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="space-x-6">
      {links.map(link => (
        <Link
          key={link.href}
          href={link.href}
          className={`${
            pathname === link.href ? "text-blue-600 font-semibold" : "text-gray-700"
          } hover:text-blue-500`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
