import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { FaTimes } from "react-icons/fa";

/*
  Ventana para ver la demo en video sin salir del portafolio.
  Se cierra con el botón X, con la tecla Escape o haciendo clic fuera del video.
*/
function VideoModal({ title, url, closeLabel, onClose }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);

    // Evita que la página de fondo se mueva mientras el video está abierto
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      className="video-overlay"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <motion.div
        className="video-modal"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="video-header">
          <h3>{title}</h3>
          <button className="video-close" onClick={onClose} aria-label={closeLabel}>
            <FaTimes />
          </button>
        </div>

        <div className="video-frame">
          <iframe
            src={url}
            title={title}
            allow="autoplay; fullscreen"
            allowFullScreen
          ></iframe>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

export default VideoModal;
