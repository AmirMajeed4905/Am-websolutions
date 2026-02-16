import AnimatedCard from "./components/AnimatedCard";
import CTASection from "./components/CTASection";
// import TestimonialCard from "./components/TestimonialCard";
import Button from "./components/Button";
import NewsletterForm from "./components/NewsletterForm";

export const metadata = {
  title: "Home - AM webSolutions",
  description: "Welcome to MyBrand, your destination for modern web experiences.",
};


const testimonials = [
  {
    name: "Alice",
    role: "CEO, CompanyX",
    message: `Working with AM webSolutions was a game-changer for our business. 
    They understood our vision perfectly, delivered ahead of schedule, and 
    the quality of work exceeded our expectations. The team was professional, 
    creative, and incredibly responsive throughout the entire process.`,
  },
  {
    name: "Bob",
    role: "CTO, StartupY",
    message: `AM webSolutions transformed our website into a modern, 
    responsive platform that our users absolutely love. 
    Their attention to detail, innovative ideas, and technical expertise 
    made the development process seamless and enjoyable.`,
  },
  {
    name: "Clara",
    role: "Manager, BizZ",
    message: `The team at AM webSolutions delivered the best web development experience 
    I've ever had. They went above and beyond to ensure everything was perfect, 
    from the design to the final deployment. Highly recommended for any company 
    looking for top-quality work.`,
  },
  {
    name: "David",
    role: "Founder, StartHub",
    message: `We approached AM webSolutions with a complex project and tight deadlines. 
    Not only did they meet every milestone, but the final product also exceeded our 
    expectations in terms of both design and functionality. Truly a reliable and talented team.`,
  },
  {
    name: "Eva",
    role: "Lead Designer, Creatify",
    message: `Working alongside AM webSolutions was a pleasure. 
    They brought our ideas to life with innovative solutions, 
    beautiful UI/UX, and attention to detail that is hard to find 
    elsewhere. Communication and support were flawless.`,
  },
  {
    name: "Frank",
    role: "Product Manager, TechSolutions",
    message: `AM webSolutions is our go-to web development partner. 
    Their ability to combine technical expertise with creative problem-solving 
    makes them invaluable for any digital project. They consistently deliver 
    high-quality results on time.`,
  },
];

export default function HomePage() {
  return (
    <main className="bg-linear-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="text-center pt-32 px-6 animate-fadeIn">
        <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-500 to-purple-600">
          Welcome to AM webSolutions
        </h1>
        <p className="mt-6 text-gray-700 text-lg animate-slideUp">
          Modern, responsive, and colorful web experiences.
        </p>
        <div className="mt-8">
          <Button>Explore Services</Button>
        </div>
      </section>

      {/* Features Section */}
     <section className="mt-20 grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-6 max-w-7xl mx-auto">
  <AnimatedCard
    title="Web Development"
    description={`We build responsive, high-performance websites tailored to your business needs. 
Our solutions include dynamic animations, SEO-friendly structures, and fast load times.`}
    colorClass="text-blue-500"
  />
  <AnimatedCard
    title="Mobile Apps"
    description={`Create beautiful and intuitive mobile applications for iOS and Android. 
We focus on performance, smooth interactions, and native-like experience for your users.`}
    colorClass="text-purple-500"
  />
  <AnimatedCard
    title="UI/UX Design"
    description={`Designing user interfaces that are modern, clean, and easy to navigate. 
We enhance user engagement through thoughtful UX strategies and stunning visuals.`}
    colorClass="text-pink-500"
  />
  <AnimatedCard
    title="E-Commerce Solutions"
    description={`Develop online stores that convert visitors into customers. 
From shopping carts to payment integrations, we ensure a seamless experience.`}
    colorClass="text-green-500"
  />
  <AnimatedCard
    title="Branding & Identity"
    description={`Craft strong brand identities that resonate with your audience. 
From logos to complete brand guidelines, we make your business memorable.`}
    colorClass="text-orange-500"
  />
  <AnimatedCard
    title="Digital Marketing"
    description={`Boost your online presence with targeted digital marketing strategies. 
SEO, social media campaigns, and analytics-driven approaches to grow your business.`}
    colorClass="text-red-500"
  />
</section>


      {/* CTA Section */}
      <CTASection />

      {/* Testimonials */}
    <section className="mt-20 max-w-6xl mx-auto px-6 grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((t, idx) => (
        <div
          key={idx}
          className="bg-linear-to-b from-purple-50 to-pink-50 p-8 rounded-3xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2 hover:scale-105"
        >
          <p className="text-gray-700 mb-6 italic">{t.message}</p>
          <h3 className="text-lg font-bold">{t.name}</h3>
          <p className="text-sm text-gray-500">{t.role}</p>
        </div>
      ))}
    </section>
      {/* Newsletter Signup */}
      <h1 className="text-3xl font-bold text-center mt-12">Stay Updated</h1>
      <NewsletterForm />
      <h1 className="text-3xl font-bold text-center mt-12 text-purple-600">Our Services</h1>
     <section className="mt-20 grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-6 max-w-7xl mx-auto">
  <AnimatedCard
    title="Web Development"
    description={`We build responsive, high-performance websites tailored to your business needs. 
Our solutions include dynamic animations, SEO-friendly structures, and fast load times.`}
    colorClass="text-blue-500"
  />
  <AnimatedCard
    title="Mobile Apps"
    description={`Create beautiful and intuitive mobile applications for iOS and Android. 
We focus on performance, smooth interactions, and native-like experience for your users.`}
    colorClass="text-purple-500"
  />
  <AnimatedCard
    title="UI/UX Design"
    description={`Designing user interfaces that are modern, clean, and easy to navigate. 
We enhance user engagement through thoughtful UX strategies and stunning visuals.`}
    colorClass="text-pink-500"
  />
  <AnimatedCard
    title="E-Commerce Solutions"
    description={`Develop online stores that convert visitors into customers. 
From shopping carts to payment integrations, we ensure a seamless experience.`}
    colorClass="text-green-500"
  />
  <AnimatedCard
    title="Branding & Identity"
    description={`Craft strong brand identities that resonate with your audience. 
From logos to complete brand guidelines, we make your business memorable.`}
    colorClass="text-orange-500"
  />
  <AnimatedCard
    title="Digital Marketing"
    description={`Boost your online presence with targeted digital marketing strategies. 
SEO, social media campaigns, and analytics-driven approaches to grow your business.`}
    colorClass="text-red-500"
  />
</section>


    </main>
  );
}
