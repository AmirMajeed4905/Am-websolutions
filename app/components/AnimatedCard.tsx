interface AnimatedCardProps {
  title: string;
  description: string;
  colorClass?: string;
}

export default function AnimatedCard({ title, description, colorClass = "text-blue-500" }: AnimatedCardProps) {
  return (
    <div className={`bg-linear-to-b from-blue-50 to-purple-50 p-6 rounded-2xl shadow-xl hover:shadow-2xl transform transition hover:-translate-y-2 hover:scale-105 animate-fadeIn`}>
      <h2 className={`text-xl font-bold ${colorClass}`}>{title}</h2>
      <p className="mt-2 text-gray-600">{description}</p>
    </div>
  );
}
