import Button from "../components/Button";
import NewsletterForm from "../components/NewsletterForm";
import AnimatedCard from "../components/AnimatedCard";
export default function ContactPage() {
  return (
    <main className="min-h-screen bg-linear-to-b from-blue-50 to-white px-6 py-20">
      {/* Hero */}
      <section className="text-center animate-fadeIn">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-600">Contact Us</h1>
        <p className="mt-4 text-gray-700 animate-slideUp">Have a question or project? We’re ready to help!</p>
      </section>

      {/* Contact Form */}
      <form className="mt-12 max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl animate-fadeIn">
        <div className="grid gap-6">
          <input type="text" placeholder="Your Name" className="p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
          <input type="email" placeholder="Your Email" className="p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
          <textarea placeholder="Your Message" className="p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition" rows={6}></textarea>
          <Button>Send Message</Button>
        </div>
      </form>

      {/* Newsletter */}
      <NewsletterForm />
           <section className="mt-20 grid gap-6 md:grid-cols-3 px-6 max-w-7xl mx-auto">
              <AnimatedCard title="Web Development" description="Responsive websites with animations." colorClass="text-blue-500" />
              <AnimatedCard title="Mobile Apps" description="Beautiful mobile experiences." colorClass="text-purple-500" />
              <AnimatedCard title="UI/UX Design" description="Intuitive, modern interfaces." colorClass="text-pink-500" />
            </section>
    </main>
  );
}
