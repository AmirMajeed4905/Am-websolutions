export default function WebServicesPage() {
  return (
    <main className="min-h-screen bg-linear-to-b from-blue-50 to-white px-6 py-20">
      <section className="max-w-4xl mx-auto text-center animate-fadeIn">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-600">
          Web Development
        </h1>
        <p className="mt-4 text-gray-700 animate-slideUp">
          We build responsive, modern websites using Next.js, React, and Tailwind CSS.
        </p>
      </section>

      <section className="mt-12 max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transform transition hover:-translate-y-2 hover:scale-105 animate-fadeIn">
          <h2 className="text-xl font-bold text-blue-500">Responsive Design</h2>
          <p className="mt-2 text-gray-600">
            Websites that look perfect on any device, big or small.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transform transition hover:-translate-y-2 hover:scale-105 animate-fadeIn delay-100">
          <h2 className="text-xl font-bold text-blue-500">Modern UI</h2>
          <p className="mt-2 text-gray-600">
            Clean, minimal, and highly engaging user interfaces.
          </p>
        </div>
      </section>
    </main>
  );
}
