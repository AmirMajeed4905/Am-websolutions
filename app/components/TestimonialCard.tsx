interface TestimonialCardProps {
  name: string;
  role: string;
  message: string;
}

export default function TestimonialCard({ name, role, message }: TestimonialCardProps) {
  return (
    <div className="bg-linear-to-b from-purple-50 to-pink-50 p-6 rounded-2xl shadow-xl hover:shadow-2xl transform transition hover:-translate-y-2 hover:scale-105 animate-fadeIn">
      <p className="text-gray-700 italic mb-4">{message}</p>
      <h3 className="text-lg font-bold">{name}</h3>
      <p className="text-sm text-gray-500">{role}</p>
    </div>
  );
}
