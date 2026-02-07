export default function Navbar({ scrollToSection, refs }) {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow z-50">
      <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* LOGO */}
        <h1 className="text-xl font-bold text-pink-600">Artistic Mind 🎨</h1>

        {/* NAV LINKS */}
        <ul className="flex space-x-6 text-pink-500 font-medium">
          <li>
            <button
              onClick={() => scrollToSection(refs.homeRef)}
              className="hover:text-pink-700"
            >
              Home
            </button>
          </li>

          <li>
            <button
              onClick={() => scrollToSection(refs.paintingRef)}
              className="hover:text-pink-700"
            >
              Painting
            </button>
          </li>

          <li>
            <button
              onClick={() => scrollToSection(refs.sketchRef)}
              className="hover:text-pink-700"
            >
              Sketch
            </button>
          </li>

          <li>
            <button
              onClick={() => scrollToSection(refs.tipsRef)}
              className="hover:text-pink-700"
            >
              Tips
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}