export default function MobileServicesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-purple-50 to-white px-6 py-20">
      <section className="max-w-4xl mx-auto text-center animate-fadeIn">
        <h1 className="text-4xl md:text-5xl font-bold text-purple-600">
          Mobile App Development
        </h1>
        <p className="mt-4 text-gray-700 animate-slideUp">
          Beautiful, responsive mobile apps for iOS and Android platforms.
        </p>
      </section>

      <section className="mt-12 max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transform transition hover:-translate-y-2 hover:scale-105 animate-fadeIn">
          <h2 className="text-xl font-bold text-purple-500">Cross-Platform</h2>
          <p className="mt-2 text-gray-600">
            Apps that work seamlessly on both iOS and Android.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transform transition hover:-translate-y-2 hover:scale-105 animate-fadeIn delay-100">
          <h2 className="text-xl font-bold text-purple-500">Intuitive UI</h2>
          <p className="mt-2 text-gray-600">
            Clean interfaces with smooth animations for better user experience.
          </p>
        </div>
      </section>
    </main>
  );
}
