export default function ContactPage() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
      <form className="space-y-4 max-w-md">
        <input type="text" placeholder="Your Name" className="w-full border rounded p-2" />
        <input type="email" placeholder="Your Email" className="w-full border rounded p-2" />
        <textarea placeholder="Your Message" className="w-full border rounded p-2"></textarea>
        <button className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Send</button>
      </form>
    </div>
  );
}
