export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-10 mt-20">
      <div className="max-w-7xl mx-auto px-6 md:flex justify-between items-center">
        <p className="text-center md:text-left">&copy; 2026 MyBrand. All rights reserved.</p>
        <div className="flex justify-center md:justify-end space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-blue-400 transition">Twitter</a>
          <a href="#" className="hover:text-blue-500 transition">LinkedIn</a>
          <a href="#" className="hover:text-pink-400 transition">Instagram</a>
        </div>
      </div>
    </footer>
  );
}
