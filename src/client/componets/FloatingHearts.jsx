import { useState, useEffect } from "react";

export default function FloatingHearts() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    // Initialize 15 hearts
    const initialHearts = Array.from({ length: 15 }).map(() => createHeart());
    setHearts(initialHearts);

    const handleScroll = () => {
      const newHeart = createHeart();
      setHearts((prev) => [...prev, newHeart]);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const createHeart = () => ({
    id: Math.random(),
    left: Math.random() * 100,
    size: Math.random() * 24 + 16,
    duration: Math.random() * 4 + 6, // 6–10s duration
    delay: Math.random() * 5,
  });

  return (
    <div className="pointer-events-none fixed top-0 left-0 w-full h-full overflow-hidden z-0">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="absolute text-pink-400"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            animation: `fallDrift ${heart.duration}s linear infinite`,
            animationDelay: `${heart.delay}s`,
          }}
        >
          ❤️
        </span>
      ))}
      
    </div>

  );
}
