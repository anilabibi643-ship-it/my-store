import Image from "next/image";

export default function HomePage() {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-bold mb-4 text-blue-600">Welcome to My Store</h2>

      <Image 
        src="/banner.jpg" 
        alt="Shopping Banner"
        width={1200}
        height={400}
        className="w-full max-h-96 object-cover rounded-lg shadow mb-6"
      />

      <p className="text-lg text-gray-600 mb-6">
        Find the best products at unbeatable prices
      </p>

      <a
        href="/products"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
      >
        Shop Now
      </a>
    </section>
  );
}
