import {
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  forwardRef,
} from "react";
import { Howl } from "howler";

const BackgroundMusic = forwardRef((props, ref) => {
  const musicRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    musicRef.current = new Howl({
      src: ["/assets/audio/background.mp3"],
      loop: true,
      volume: 0.5,
    });
  }, []);

  useEffect(() => {
    const startMusic = () => {
      if (musicRef.current && !isPlaying) {
        musicRef.current.play();
        setIsPlaying(true);
        window.removeEventListener("click", startMusic);
        window.removeEventListener("keydown", startMusic);
        window.removeEventListener("touchstart", startMusic);
      }
    };

    window.addEventListener("click", startMusic);
    window.addEventListener("keydown", startMusic);
    window.addEventListener("touchstart", startMusic);

    return () => {
      window.removeEventListener("click", startMusic);
      window.removeEventListener("keydown", startMusic);
      window.removeEventListener("touchstart", startMusic);
    };
  }, [isPlaying]);

  useImperativeHandle(ref, () => ({
    stop: () => {
      if (musicRef.current && isPlaying) {
        musicRef.current.stop();
        setIsPlaying(false);
      }
    },
  }));

  return null;
});

export default BackgroundMusic;
// Usage in StartScreen.jsx
