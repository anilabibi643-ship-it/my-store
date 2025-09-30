export default function HomePage() {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-bold mb-4 text-blue-600">Welcome to My Store</h2>
      <p className="text-lg text-gray-600 mb-6">Find the best products at unbeatable prices</p>
      <a href="/products" className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">
        Shop Now
      </a>
    </section>
  );
}
