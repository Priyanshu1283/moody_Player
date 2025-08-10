import React, { useState, useRef, useEffect } from "react";

const MoodSongs = ({ songs }) => {
  const [isPlaying, setIsPlaying] = useState(null); // index of playing song
  const [timeLeft, setTimeLeft] = useState({}); // { index: secondsLeft }
  const audioRefs = useRef([]); // store refs for each audio

  // Format time in MM:SS
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const handlePlayPause = (index) => {
    const currentAudio = audioRefs.current[index];

    if (!currentAudio) return;

    if (isPlaying === index) {
      currentAudio.pause();
      setIsPlaying(null);
    } else {
      // Pause any previously playing audio
      if (isPlaying !== null && audioRefs.current[isPlaying]) {
        audioRefs.current[isPlaying].pause();
      }
      currentAudio.play();
      setIsPlaying(index);
    }
  };

  useEffect(() => {
    // Attach time update listeners
    songs.forEach((_, index) => {
      const audio = audioRefs.current[index];
      if (audio) {
        audio.addEventListener("timeupdate", () => {
          const remaining = audio.duration - audio.currentTime;
          setTimeLeft((prev) => ({ ...prev, [index]: remaining }));
        });

        audio.addEventListener("ended", () => {
          setIsPlaying(null);
        });
      }
    });
  }, [songs]);

  return (
    <div className="w-full text-white">
      <h2 className="text-2xl font-bold mb-4 text-gray-200">Recommended Songs</h2>
      <div className="space-y-3">
        {songs.map((song, index) => (
          <div
            key={index}
            className="flex items-center justify-between bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 rounded-xl px-4 py-3 shadow-md hover:scale-[1.02] transition group gap-4"
          >
            <div>
              <h3 className="text-lg font-semibold group-hover:text-blue-200 mb-1">{song.title}</h3>
              <p className="text-gray-300">{song.artist}</p>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => handlePlayPause(index)}
                className="rounded-full bg-blue-600 hover:bg-blue-500 transition p-3"
                aria-label={isPlaying === index ? "Pause" : "Play"}
              >
                <i
                  className={`ri-${isPlaying === index ? "pause-line" : "play-circle-fill"} text-2xl`}
                ></i>
              </button>

              {/* Time left */}
              <span className="text-sm text-gray-300 w-10">
                {timeLeft[index] !== undefined
                  ? formatTime(timeLeft[index])
                  : "0:00"}
              </span>

              {/* Hidden audio element */}
              <audio
                ref={(el) => (audioRefs.current[index] = el)}
                src={song.audio}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MoodSongs;
