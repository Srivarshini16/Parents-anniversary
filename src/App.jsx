import { useRef, useEffect, useState } from "react";
import FloatingPetals from "./components/FloatingPetals";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import Message from "./components/Message";
import Footer from "./components/Footer";
import { Music, Volume2, VolumeX } from "lucide-react";

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(error => {
          console.log("Audio play failed:", error);
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    // Attempt auto-play on load (might be blocked by browser)
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          setIsPlaying(true);
        }).catch(error => {
          console.log("Auto-play prevented:", error);
          // User interaction required
        });
      }
    }
  }, []);

  return (
    <div className="relative min-h-screen font-sans bg-[var(--color-bg-start)] text-[var(--color-text-main)] overflow-x-hidden">
      {/* Background Petals */}
      <FloatingPetals />

      {/* Audio Control */}
      <button
        onClick={toggleAudio}
        className="fixed top-4 right-4 z-50 p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors duration-300 group"
        aria-label={isPlaying ? "Mute Music" : "Play Music"}
      >
        {isPlaying ? (
          <Volume2 className="w-6 h-6 text-rose-400 group-hover:text-rose-600" />
        ) : (
          <VolumeX className="w-6 h-6 text-gray-400 group-hover:text-gray-600" />
        )}
      </button>

      {/* Hero Section */}
      <Hero />

      {/* Gallery Section - Their Beautiful Journey */}
      <Gallery />

      {/* Message Section - From the Heart */}
      <Message />

      {/* Footer Section - Emotional Ending */}
      <Footer />

      {/* Music - hidden audio element. Replace /music.mp3 with actual file */}
      <audio ref={audioRef} id="bg-music" loop>
        <source src="https://assets.mixkit.co/music/preview/mixkit-wedding-bells-soft-piano-669.mp3" type="audio/mpeg" />
      </audio>
    </div>
  )
}
