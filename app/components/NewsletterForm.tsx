"use client";

export default function NewsletterForm() {
  return (
    <section className="bg-purple-50 py-16 px-6 mt-20 rounded-3xl animate-fadeIn">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-purple-700">Subscribe to our Newsletter</h2>
        <p className="mb-6 text-gray-700">
          Get the latest updates, tips, and exclusive offers delivered straight to your inbox.
        </p>
        <form className="flex flex-col md:flex-row gap-4 justify-center">
          <input
            type="email"
            placeholder="Your email"
            className="p-4 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-400 flex-1"
          />
          <button type="submit" className="px-6 py-3 bg-purple-500 text-white rounded-full font-bold hover:bg-purple-600 transition">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
