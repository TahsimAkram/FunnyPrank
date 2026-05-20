import { useEffect, useRef, useState } from "react";

function BsodScreen() {
  const [percent, setPercent] = useState(0);

  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 1;

      audioRef.current.play().catch((err) => {
        console.log(err);
      });
    }

    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);

          return 100;
        }

        return prev + 1;
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bsod">
      <audio ref={audioRef} src="/audio/haha.mp3" autoPlay loop />

      <div className="sad">:(</div>

      <div className="title">
        Your PC ran into a problem and needs to restart.
        <br />
        We are just collecting some error info, and then we will restart for
        you.
      </div>

      <div className="progress">{percent}% complete</div>

      <div className="info">Stop Code: CRITICAL_PROCESS_DIED</div>
    </div>
  );
}

export default BsodScreen;
