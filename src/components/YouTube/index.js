import React, { useState } from "react";
import { Play } from "lucide-react";
import { Pattern } from "../Pattern";
import styles from "./index.module.css";

// shows the cover, and loads the YouTube player only when someone asks for it:
// pages open faster, and no cookies before the click
const YouTubeEmbed = ({ videoId, title = "Video", plain }) => {
  const [playing, setPlaying] = useState(false);
  const [id, params] = (videoId || "").split("?");

  return (
    <div className={styles.container}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0${params ? `&${params}` : ""}`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          aria-label={`Play: ${title}`}
          onClick={(e) => {
            e.preventDefault();
            setPlaying(true);
          }}
        >
          {plain ? <Pattern /> : <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />}
          <span className={styles.play}><Play fill="currentColor" /></span>
        </button>
      )}
    </div>
  );
};

export default YouTubeEmbed;
