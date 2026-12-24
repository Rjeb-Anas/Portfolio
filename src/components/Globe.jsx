import land from "../data/land.json";

// Orthographic view over the Atlantic, facing northwest Africa.
const rad = Math.PI / 180;
const tilt = 21 * rad;
const radius = 226;
const center = 320;
function project(lon, lat) {
  const a = (lon + 13) * rad;
  const b = lat * rad;
  const depth = Math.cos(b) * Math.cos(a);
  const z = depth * Math.cos(tilt) + Math.sin(b) * Math.sin(tilt);
  const x = center + radius * Math.cos(b) * Math.sin(a);
  const y = center - radius * (Math.sin(b) * Math.cos(tilt) - depth * Math.sin(tilt));
  return [x, y, z];
}

const coord = ([x, y]) => x.toFixed(1) + " " + y.toFixed(1);
function dottedContinents() {
  // Each latitude contains a sample count, then pairs of land boundaries.
  // Grouping dots by depth keeps the SVG small and compresses the horizon.
  const layers = Array.from({ length: 6 }, () => []);
  land.forEach(([count, ...ranges], i) => {
    const lat = 90 - (i + 0.5) * 180 / land.length;
    for (let j = 0; j < ranges.length; j += 2) {
      for (let k = ranges[j]; k < ranges[j + 1]; k++) {
        const p = project((k + 0.5) / count * 360 - 180, lat);
        if (p[2] > 0) layers[Math.min(5, Math.floor(p[2] * 6))].push("M" + coord(p) + "h.01");
      }
    }
  });
  return layers.map(points => points.join(""));
}

function grid() {
  let d = "";
  function line(from, to, getPoint) {
    let visible = false;
    for (let i = from; i <= to; i += 2) {
      const p = getPoint(i);
      if (p[2] >= 0) d += (visible ? "L" : "M") + coord(p);
      visible = p[2] >= 0;
    }
  }
  for (let lon = -180; lon < 180; lon += 20) line(-90, 90, lat => project(lon, lat));
  for (let lat = -80; lat <= 80; lat += 20) line(-180, 180, lon => project(lon, lat));
  return d;
}

const dots = dottedContinents();
const graticule = grid();
const origin = project(-5, 34);
const routes = [
  [-74, 40.7, 238, 72],
  [-46.6, -23.6, 184, 280],
  [18.1, 59.3, 318, 94],
  [55.3, 25.2, 513, 102],
  [36.8, -1.3, 485, 248],
  [18.4, -33.9, 376, 396],
].map(([lon, lat, x, y]) => {
  const end = project(lon, lat);
  return { end, path: "M" + coord(origin) + "Q" + x + " " + y + " " + coord(end) };
});

export default function Globe() {
  return (
    <svg className="globe" viewBox="0 0 640 640" aria-hidden="true" fill="none">
      <defs>
        <radialGradient id="globeShade" cx="35%" cy="25%" r="76%">
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset=".75" stopColor="currentColor" stopOpacity=".018" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".086" />
        </radialGradient>
        <g id="ticks" stroke="currentColor">
          {Array.from({length: 90}, (_,i) =>
            <path key={i} d={i % 5 ? "M320 71v3" : "M320 66v8"} transform={"rotate(" + (i * 4) + " 320 320)"}/>
          )}
        </g>
      </defs>
      <g opacity=".45" strokeWidth=".8">
        <use href="#ticks"/>
        <circle cx="320" cy="320" r="240" stroke="currentColor" opacity=".5"/>
      </g>
      <ellipse cx="320" cy="320" rx="333" ry="104" transform="rotate(-27 320 320)" stroke="currentColor" opacity=".45" strokeWidth=".85" />
      <ellipse cx="320" cy="320" rx="305" ry="154" transform="rotate(32 320 320)" stroke="currentColor" opacity=".44" strokeWidth=".85" strokeDasharray="3 5" />
      <circle cx="320" cy="320" r={radius} fill="var(--paper)" />
      <circle cx="320" cy="320" r={radius} fill="url(#globeShade)" stroke="currentColor" strokeWidth=".5" strokeOpacity=".38" />
      <path d={graticule} stroke="currentColor" strokeWidth=".65" opacity=".19"/>
      <g stroke="currentColor" strokeLinecap="round">
        {dots.map((d,i) => <path d={d} key={i} strokeWidth={1.18 + .32*i} opacity={.68 + i*.059}/>)}
      </g>
      <path d="M23.3 471.2a333 104 -27 0 0 593.4 -302.4" stroke="currentColor" opacity=".46" strokeWidth=".9"/>
      <g fill="var(--accent)">
        <circle cx="23.3" cy="471.2" r="4.5"/>
        <circle cx="616.7" cy="168.8" r="4.5"/>
      </g>
      {routes.map(({end,path},i) => (
        <g key={i} className="route" style={{"--i":i}}>
          <path d={path} stroke="var(--paper)" strokeWidth="3.4" strokeOpacity=".78" pathLength="1"/>
          <path d={path} stroke="var(--accent)" strokeWidth="1.65" pathLength="1"/>
          <circle cx={end[0]} cy={end[1]} r="5.4" fill="var(--accent)" stroke="var(--paper)" strokeWidth="2"/>
        </g>
      ))}
      <g transform={"translate(" + coord(origin) + ")"}>
        <circle r="17" className="signal" fill="var(--accent)" opacity=".25"/>
        <circle r="8" fill="var(--accent)" stroke="var(--paper)" strokeWidth="2.5"/>
      </g>
    </svg>
  );
}
