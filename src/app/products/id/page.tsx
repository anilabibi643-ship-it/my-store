interface ProductProps {
  params: { id: string };
}

export default function ProductDetail({ params }: ProductProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-bold">Product #{params.id}</h2>
      <p className="text-gray-600 mt-2">Detailed description of the product will go here.</p>
      <button className="mt-4 px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700">
        Add to Cart
      </button>
    </div>
  );
}
