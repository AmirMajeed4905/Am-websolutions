import Button from "../components/Button";

export default function CTASection() {
  return (
    <section className="bg-linear-to-r from-purple-500 to-pink-500 text-white py-20 px-6 rounded-3xl mt-20 animate-fadeIn">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to start your project?</h2>
        <p className="text-lg md:text-xl mb-8">
          Let’s build something amazing together. Get in touch and see your ideas come to life.
        </p>
        <Button>Get Started</Button>
      </div>
    </section>
  );
}
