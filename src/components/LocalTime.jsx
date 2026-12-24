import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";

const time = new Intl.DateTimeFormat("fr-FR", {
  timeZone: "Africa/Casablanca", hour: "2-digit", minute: "2-digit",
});

export default function LocalTime() {
  const [now, setNow] = useState(() => time.format());
  useEffect(() => {
    const timer = setInterval(() => setNow(time.format()), 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="location">
      <MapPin size={16} aria-hidden="true" /> Fès, Maroc
      <time aria-label={"Heure locale à Fès, " + now}>{now}</time>
    </span>
  );
}
