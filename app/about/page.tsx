import AnimatedCard from "../components/AnimatedCard";
import CTASection from "../components/CTASection";
import FAQItem from "../components/FAQItem";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-linear-to-b from-purple-50 to-white px-6 py-20">
      {/* Hero */}
      <section className="text-center animate-fadeIn">
        <h1 className="text-5xl font-bold text-purple-600">About Us</h1>
        <p className="mt-4 text-gray-700 animate-slideUp">We deliver modern, responsive, animated websites.</p>
      </section>

      {/* Mission & Vision */}
      <section className="mt-12 grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <AnimatedCard title="Our Mission" description="Deliver cutting-edge web experiences." colorClass="text-purple-500" />
        <AnimatedCard title="Our Vision" description="Set new standards in UI/UX & web design." colorClass="text-pink-500" />
      </section>

      {/* FAQ */}
      <section className="mt-20 max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-center">FAQ</h2>
        <FAQItem question="Do you offer Mern stack apps?" answer="Yes! We build full-stack applications using the MERN stack (MongoDB, Express.js, React, Node.js)." />
        <FAQItem question="Can you create custom animations?" answer="Absolutely! We specialize in creating unique, engaging animations tailored to your brand." />
        <FAQItem question="What technologies do you use?" answer="We primarily use Next.js, React, Tailwind CSS, and TypeScript." />
        <FAQItem question="Do you offer mobile apps?" answer="Yes! Both iOS and Android development is available." />
      </section>

      {/* CTA */}
      <CTASection />
       <section className="mt-20 grid gap-6 md:grid-cols-3 px-6 max-w-7xl mx-auto">
              <AnimatedCard title="Web Development" description="Responsive websites with animations.we are making modern web experiences." colorClass="text-blue-500" />
              <AnimatedCard title="Mobile Apps" description="Beautiful mobile experiences." colorClass="text-purple-500" />
              <AnimatedCard title="UI/UX Design" description="Intuitive, modern interfaces." colorClass="text-pink-500" />
            </section>
    </main>
  );
}
