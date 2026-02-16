import Link from "next/link";

export default function ServicesPage() {
  const services = [
    {
      title: "Web Development",
      href: "/services/web",
      colorClass: "text-purple-600",
      description: `We create fully responsive, high-performance websites tailored to your business goals. 
Our team focuses on clean code, fast load times, SEO optimization, and incorporating subtle animations 
to provide an engaging user experience across all devices.`,
    },
    {
      title: "Mobile Apps",
      href: "/services/mobile",
      colorClass: "text-blue-600",
      description: `Design and develop intuitive mobile applications for both iOS and Android. 
We prioritize smooth interactions, native-like performance, and scalable architecture to ensure your 
app grows seamlessly with your business needs.`,
    },
    {
      title: "UI/UX Design",
      href: "/services/design",
      colorClass: "text-pink-600",
      description: `Our UI/UX design services focus on crafting intuitive, visually appealing interfaces. 
From user research to prototyping, we ensure that each interaction is meaningful, accessible, 
and enhances engagement with your product.`,
    },
    {
      title: "E-Commerce Solutions",
      href: "/services/ecommerce",
      colorClass: "text-green-600",
      description: `We build robust e-commerce platforms that convert visitors into loyal customers. 
This includes shopping cart integration, payment gateways, inventory management, and seamless 
checkout experiences designed to maximize sales.`,
    },
    {
      title: "Branding & Identity",
      href: "/services/branding",
      colorClass: "text-orange-600",
      description: `We craft strong, memorable brand identities that resonate with your audience. 
From logos to full brand guidelines, we ensure consistency across all digital and physical touchpoints, 
helping your brand stand out in a crowded market.`,
    },
    {
      title: "Digital Marketing",
      href: "/services/marketing",
      colorClass: "text-red-600",
      description: `Our digital marketing strategies are data-driven and designed to grow your online presence. 
We provide SEO, social media campaigns, email marketing, and analytics reporting to maximize engagement, 
traffic, and conversions for your business.`,
    },
  ];

  return (
    <main className="min-h-screen bg-linear-to-b from-pink-50 to-white px-6 py-20">
      {/* Page Header */}
      <section className="text-center animate-fadeIn">
        <h1 className="text-4xl md:text-5xl font-bold text-pink-600">
          Our Services
        </h1>
        <p className="mt-4 text-gray-700 animate-slideUp">
          Explore our wide range of professional services designed to help your business grow.
        </p>
      </section>

      {/* Services Grid */}
      <section className="mt-12 grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {services.map((service, idx) => (
          <Link
            key={idx}
            href={service.href}
            className={`block bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transform transition hover:-translate-y-2 hover:scale-105 animate-fadeIn delay-${idx * 100}`}
          >
            <h2 className={`text-2xl font-bold mb-2 ${service.colorClass}`}>
              {service.title}
            </h2>
            <p className="text-gray-700 leading-relaxed">{service.description}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
