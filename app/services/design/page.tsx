export default function DesignServicesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-50 to-white px-6 py-20">
      <section className="max-w-4xl mx-auto text-center animate-fadeIn">
        <h1 className="text-4xl md:text-5xl font-bold text-pink-600">
          UI/UX Design
        </h1>
        <p className="mt-4 text-gray-700 animate-slideUp">
          Modern, intuitive, and user-friendly designs for web and mobile.
        </p>
      </section>

      <section className="mt-12 max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transform transition hover:-translate-y-2 hover:scale-105 animate-fadeIn">
          <h2 className="text-xl font-bold text-pink-500">User Research</h2>
          <p className="mt-2 text-gray-600">
            Designing experiences based on real user behavior and data.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transform transition hover:-translate-y-2 hover:scale-105 animate-fadeIn delay-100">
          <h2 className="text-xl font-bold text-pink-500">Prototyping</h2>
          <p className="mt-2 text-gray-600">
            Interactive prototypes to visualize the final product before development.
          </p>
        </div>
      </section>
    </main>
  );
}
