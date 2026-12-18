import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer>
      <div className="wrap footerLine">
        <span>© {new Date().getFullYear()} Anass Rjeb</span>
        <a href="#home">Retour en haut <ArrowUp size={16}/></a>
      </div>
    </footer>
  );
}
