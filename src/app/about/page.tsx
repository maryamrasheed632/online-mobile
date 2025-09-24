import Footer from "@/components/footer";
import Header from "@/components/header";



export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-10 text-center">
        <h2 className="text-3xl font-bold mb-4">About MobileMart</h2>
        <p className="text-gray-700">
          MobileMart is your trusted online marketplace for the latest
          smartphones. We deliver premium devices at affordable prices.
        </p>
      </main>
      <Footer />
    </>
  );
}
