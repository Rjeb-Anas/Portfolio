import { useRef, useState } from "react";
import { ArrowUp, Box, Play, X } from "lucide-react";
import Sculpture from "./Sculpture";

export default function Footer({ replay }) {
  const gallery = useRef(null);
  const [visible, setVisible] = useState(false);
  return (
    <footer>
      <div className="wrap footerLine">
        <span>© {new Date().getFullYear()} Anass Rjeb</span>
        <div className="experiments">
          <button onClick={replay}><Play size={15}/> Revoir l’intro</button>
          <button aria-haspopup="dialog" onClick={() => {
            setVisible(true);
            gallery.current.showModal();
          }}><Box size={16}/> Galerie 3D</button>
        </div>
        <a href="#home">Retour en haut <ArrowUp size={16}/></a>
      </div>
      <dialog className="gallery" ref={gallery} aria-labelledby="galleryTitle"
        onClose={() => setVisible(false)} onClick={event => {
          if (event.target === gallery.current) gallery.current.close();
        }}>
        <div className="dialogHead">
          <strong id="galleryTitle">Galerie 3D</strong>
          <button aria-label="Fermer la galerie" onClick={() => gallery.current.close()}><X size={20}/></button>
        </div>
        {visible && <Sculpture />}
      </dialog>
    </footer>
  );
}
