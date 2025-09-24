import Navbar from "./navbar";


export default function Header() {
  return (
    <header className="shadow-md bg-white sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">MobileMart</h1>
        <Navbar />
      </div>
    </header>
  );
}
