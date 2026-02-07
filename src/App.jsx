import { useState, useRef } from "react";
import Navbar from "./components/Navbar";

// Painting & Sketch imports
import painting from "./assets/painting.png";
import vangogh from "./assets/vangogh.png";
import drawing from "./assets/drawing.png";
import drawing2 from "./assets/drawing2.png";
import tips from "./assets/tips.png";
import tips2 from "./assets/tips2.png";

// My Art imports
import myart from "./assets/myart.png";
import myart1 from "./assets/myart1.png";
import myart2 from "./assets/myart2.png";
import myart3 from "./assets/myart3.png";
import myart4 from "./assets/myart4.png";
import myart5 from "./assets/myart5.png";
import myart6 from "./assets/myart6.png";
import myart7 from "./assets/myart7.png";

function App() {
  const [openCard, setOpenCard] = useState(null);
  const [modalImg, setModalImg] = useState(null); // modal state

  const homeRef = useRef(null);
  const paintingRef = useRef(null);
  const sketchRef = useRef(null);
  const tipsRef = useRef(null);
  const galleryRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const myArts = [myart, myart1, myart2, myart3, myart4, myart5, myart6, myart7];

  return (
    <div className="min-h-screen bg-pink-50 font-sans">

      {/* NAVBAR */}
      <Navbar
        scrollToSection={scrollToSection}
        refs={{ homeRef, paintingRef, sketchRef, tipsRef, galleryRef }}
      />

      {/* HOME SECTION */}
      <section
        ref={homeRef}
        id="home"
        className="bg-gradient-to-b from-pink-200 to-pink-100 pt-48 pb-40 text-center rounded-b-[3rem] shadow-xl relative overflow-hidden"
      >
        {/* Floating emojis */}
        <div className="absolute top-5 left-10 text-pink-300 text-5xl animate-bounce">✨</div>
        <div className="absolute top-20 right-16 text-pink-400 text-4xl animate-pulse">💖</div>
        <div className="absolute bottom-10 left-1/3 text-pink-300 text-5xl animate-bounce">🌸</div>
        <div className="absolute bottom-20 right-1/4 text-pink-200 text-4xl animate-pulse">🎨</div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-pink-300 text-6xl animate-spin-slow">✏️</div>
        <div className="absolute top-1/3 right-10 text-pink-200 text-5xl animate-bounce">💡</div>
        <div className="absolute bottom-5 right-1/3 text-pink-400 text-4xl animate-pulse">🖌️</div>

        <h1 className="text-7xl md:text-8xl font-extrabold text-pink-700 drop-shadow-xl mb-8">
          Welcome ✨
        </h1>

        <p className="mt-6 text-2xl md:text-3xl text-pink-600 max-w-3xl mx-auto leading-relaxed drop-shadow-sm">
          Artistic Mind is your cozy corner to explore{" "}
          <span className="font-bold text-pink-800">painting styles</span>,{" "}
          <span className="font-bold text-pink-800">sketching basics</span>, and{" "}
          <span className="font-bold text-pink-800">helpful art tips</span> 🌸
        </p>

        <div className="mt-10 flex justify-center space-x-4 text-pink-400 text-4xl animate-pulse">
          <span>♡</span>
          <span>♡</span>
          <span>♡</span>
          <span>♡</span>
          <span>♡</span>
          <span>💖</span>
          <span>✨</span>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-20 bg-white rounded-t-full"></div>
      </section>

      {/* CONTENT SECTION */}
      <section className="max-w-5xl mx-auto mt-16 space-y-16 px-4">

        {/* PAINTING CARD */}
        <div
          ref={paintingRef}
          id="painting"
          onClick={() => setOpenCard(openCard === "painting" ? null : "painting")}
          className="bg-white p-6 rounded-2xl shadow-md border border-pink-100 cursor-pointer transition hover:shadow-lg"
        >
          <h2 className="text-3xl font-semibold text-pink-500 mb-4">Painting 🎨</h2>
          <p className="text-gray-600 mb-6">Explore different painting styles and learn about them.</p>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-pink-600 mb-2">Watercolor Painting</h3>
              <p className="text-gray-700 mb-2">
                Watercolors are soft, translucent, and great for beginners. They allow you to layer colors and create delicate blends.
              </p>
              <img src={painting} alt="Watercolor Painting" className="rounded-xl w-full" />
            </div>

            <div>
              <h3 className="text-xl font-semibold text-pink-600 mb-2">Van Gogh Style</h3>
              <p className="text-gray-700 mb-2">
                Inspired by Vincent Van Gogh, this style uses bold, expressive brush strokes and vibrant colors to convey emotion.
              </p>
              <img src={vangogh} alt="Van Gogh Style" className="rounded-xl w-full" />
            </div>
          </div>

          {openCard === "painting" && (
            <div className="mt-4 text-pink-600 text-sm space-y-1">
              <p>🎨 Acrylic paints dry fast and are beginner-friendly.</p>
              <p>🌻 Van Gogh style focuses on bold strokes and emotion.</p>
            </div>
          )}
        </div>

        {/* SKETCH CARD */}
        <div
          ref={sketchRef}
          id="sketch"
          onClick={() => setOpenCard(openCard === "sketch" ? null : "sketch")}
          className="bg-white p-6 rounded-2xl shadow-md border border-pink-100 cursor-pointer transition hover:shadow-lg"
        >
          <h2 className="text-3xl font-semibold text-pink-500 mb-4">Sketch & Drawing ✏️</h2>
          <p className="text-gray-600 mb-6">Learn the foundation of drawing with different styles.</p>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-pink-600 mb-2">Basic Pencil Sketch</h3>
              <p className="text-gray-700 mb-2">
                Start with light pencil strokes to outline shapes. Focus on proportion and hand control.
              </p>
              <img src={drawing} alt="Basic Pencil Sketch" className="rounded-xl w-full" />
            </div>

            <div>
              <h3 className="text-xl font-semibold text-pink-600 mb-2">Advanced Shading Sketch</h3>
              <p className="text-gray-700 mb-2">
                Learn to add depth and realism using shading techniques and varying pressure.
              </p>
              <img src={drawing2} alt="Advanced Shading Sketch" className="rounded-xl w-full" />
            </div>
          </div>

          {openCard === "sketch" && (
            <div className="mt-4 text-pink-600 text-sm space-y-1">
              <p>✏️ Practice regularly to improve line control and shading.</p>
              <p>🖐 Try different pencils and textures for variety.</p>
            </div>
          )}
        </div>

        {/* TIPS CARD */}
        <div
          ref={tipsRef}
          id="tips"
          onClick={() => setOpenCard(openCard === "tips" ? null : "tips")}
          className="bg-white p-6 rounded-2xl shadow-md border border-pink-100 cursor-pointer transition hover:shadow-lg"
        >
          <h2 className="text-3xl font-semibold text-pink-500 mb-2">Tips & Techniques 💡</h2>
          <p className="text-gray-600 mb-4">Improve your art step by step.</p>
          <div className="grid md:grid-cols-2 gap-4">
            <img src={tips} alt="Tips" className="rounded-xl w-full" />
            <img src={tips2} alt="Tips 2" className="rounded-xl w-full" />
          </div>
          {openCard === "tips" && (
            <div className="mt-4 text-pink-600 text-sm space-y-1">
              <p>💡 Practice a little every day.</p>
              <p>🎯 Focus on progress, not perfection.</p>
            </div>
          )}
        </div>

        {/* MY ART GALLERY */}
        <section ref={galleryRef} id="gallery" className="mt-16 px-4">
          <h2 className="text-3xl font-semibold text-pink-500 mb-6 text-center">My Art Gallery 🎨✨</h2>
          <p className="text-gray-600 mb-6 text-center">
            Here’s some of my artwork! Click to see them bigger 🌸
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {myArts.map((img, index) => (
              <div
                key={index}
                className="bg-white p-2 rounded-xl shadow-md hover:shadow-xl transition cursor-pointer"
                onClick={() => setModalImg(img)}
              >
                <img src={img} alt={`My Art ${index}`} className="rounded-xl w-full" />
              </div>
            ))}
          </div>
        </section>
      </section>

      {/* IMAGE MODAL WITH CLOSE BUTTON */}
      {modalImg && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4">
          <div className="relative">
            {/* Close button */}
            <button
              onClick={() => setModalImg(null)}
              className="absolute top-[-20px] right-[-20px] bg-pink-500 text-white w-10 h-10 rounded-full flex justify-center items-center font-bold shadow-lg hover:bg-pink-600 transition"
            >
              ✕
            </button>

            <img
              src={modalImg}
              alt="Artwork"
              className="max-w-full max-h-[80vh] rounded-xl shadow-2xl"
            />
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="text-center text-pink-400 mt-20 pb-6">
        Made with ♡ by Artistic Mind
      </footer>
    </div>
  );
}

export default App;