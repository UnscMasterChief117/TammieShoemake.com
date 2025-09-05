import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "./componets/Navbar";
import FloatingHearts from "./componets/FloatingHearts"

export default function App() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="text-gray-900">
      <FloatingHearts />
      <Navbar />

      {/* Hero */}
      <section
        id="home"
        className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-pink-400 to-rose-500 text-white text-center"
      >
        <h1 className="text-5xl md:text-7xl font-bold" data-aos="fade-up">
          Hi, I’m Tammie 💖
        </h1>
        <p
          className="mt-4 text-xl md:text-2xl"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Welcome to my little corner of the internet
        </p>
      </section>

      {/* About */}
      <section
        id="about"
        className="bg-pink-100 py-16 px-6"
        data-aos="fade-right"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">About Me 🌸</h2>
        <p className="max-w-3xl mx-auto text-lg leading-relaxed text-center">
          [Write something sweet about Tammie here – personality, hobbies,
          dreams, or fun facts.]
        </p>
      </section>

      {/* Gallery */}
      <section
        id="gallery"
        className="bg-white py-16 px-6"
        data-aos="zoom-in"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">Gallery 📸</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          <img src="/images/pic1.jpg" alt="memory1" className="rounded-lg shadow" />
          <img src="/images/pic2.jpg" alt="memory2" className="rounded-lg shadow" />
          <img src="/images/pic3.jpg" alt="memory3" className="rounded-lg shadow" />
        </div>
      </section>

      {/* Timeline */}
      <section
        id="timeline"
        className="bg-rose-50 py-16 px-6"
        data-aos="fade-left"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">Our Journey 🌍</h2>
        <ul className="space-y-6 max-w-3xl mx-auto">
          <li className="bg-white p-4 rounded-lg shadow">
            <strong>First Date:</strong> [Add date & memory]
          </li>
          <li className="bg-white p-4 rounded-lg shadow">
            <strong>Trip Together:</strong> [Add details]
          </li>
          <li className="bg-white p-4 rounded-lg shadow">
            <strong>Future Dream:</strong> [Plan something special together]
          </li>
        </ul>
      </section>

      {/* Favorites */}
      <section
        id="favorites"
        className="bg-pink-200 py-16 px-6"
        data-aos="flip-up"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">Tammie’s Favorites 💕</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto text-center">
          <div className="bg-white p-6 rounded-lg shadow">🎵 Favorite Song: [Song]</div>
          <div className="bg-white p-6 rounded-lg shadow">🎬 Favorite Movie: [Movie]</div>
          <div className="bg-white p-6 rounded-lg shadow">📚 Favorite Book: [Book]</div>
          <div className="bg-white p-6 rounded-lg shadow">🍕 Favorite Food: [Food]</div>
        </div>
      </section>

      {/* Love Letter */}
      <section
        id="love"
        className="py-16 px-6 bg-gradient-to-r from-rose-500 to-pink-400 text-white text-center"
        data-aos="fade-up"
      >
        <h2 className="text-3xl font-bold mb-6">Why I Love You ❤️</h2>
        <p className="max-w-2xl mx-auto text-lg leading-relaxed">
          [Write a heartfelt message or list reasons you love Tammie here.]
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-4">
        Made with 💖 for Tammie
      </footer>
    </div>
  );
}
