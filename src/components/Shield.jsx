// Illustration vectorielle du bouclier et des pistes du circuit imprimé.
const range = n => Array.from({ length: n }, (_, i) => i);
const traces = [
  "M300 357 193 300 159 300 67 251 23 251",
  "M307 342 191 281 128 281 89 260",
  "M317 334 194 269 148 269 96 241 35 241",
  "M298 376 192 320 122 320 41 277",
  "M241 373 191 346 98 346 47 319",
  "M243 389 211 372 106 372 60 397 20 397",
  "M251 403 214 383 140 383 77 417",
  "M303 413 228 413 148 456 60 456",
  "M316 426 244 426 192 454 192 477 146 502",
  "M330 428 330 454 260 491 260 527",
  "M297 436 276 447 276 459 210 494",
  "M335 417 299 398 266 398 211 369",
];
const plate = "M346 263 Q360 256 374 263 L527 343 Q542 351 527 359 L374 439 Q360 446 346 439 L193 359 Q178 351 193 343Z";
const face = "M360 68 Q412 103 478 113 L478 201 C478 275 431 323 360 361 C289 323 242 275 242 201 L242 113 Q308 103 360 68Z";

export default function Shield() {
  return (
    <svg className="shield" viewBox="0 0 720 540" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="aura">
          <stop stopColor="#14ddb7" stopOpacity=".23"/><stop offset="1" stopColor="#1098ae" stopOpacity="0"/>
        </radialGradient>
        <linearGradient id="edge" x2="1" y2=".7">
          <stop stopColor="#112a41"/><stop offset=".3" stopColor="#41bea9"/>
          <stop offset=".53" stopColor="#adfff0"/><stop offset=".77" stopColor="#118c84"/><stop offset="1" stopColor="#163c55"/>
        </linearGradient>
        <linearGradient id="metal" x2=".6" y2="1">
          <stop stopColor="#294b59"/><stop offset=".45" stopColor="#0a2536"/><stop offset="1" stopColor="#0b1727"/>
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2=".9" y2=".9">
          <stop stopColor="#70fddb" stopOpacity=".85"/><stop offset=".18" stopColor="#1ba698" stopOpacity=".65"/>
          <stop offset=".56" stopColor="#104456" stopOpacity=".9"/><stop offset="1" stopColor="#092132"/>
        </linearGradient>
        <linearGradient id="rim" x1="0" y1=".1" x2=".96" y2=".8">
          <stop stopColor="#efffff"/><stop offset=".3" stopColor="#4dffdc"/><stop offset=".62" stopColor="#16c2b2"/><stop offset="1" stopColor="#aaffef"/>
        </linearGradient>
        <pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r=".7" fill="#69ffe9" opacity=".4"/>
        </pattern>
        <pattern id="grid" width="64" height="34" patternUnits="userSpaceOnUse">
          <path d="m0 0 64 34m0-34L0 34" stroke="#62b7dc" strokeWidth=".6" opacity=".24"/>
        </pattern>
        <radialGradient id="fade"><stop offset=".34" stopColor="white"/><stop offset="1"/></radialGradient>
        <mask id="vignette"><ellipse cx="360" cy="315" rx="360" ry="260" fill="url(#fade)"/></mask>
        <filter id="light" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="6"/>
        </filter>
        <clipPath id="outline"><path d={face}/></clipPath>
        <linearGradient id="reflection">
          <stop stopColor="#acfff2" stopOpacity="0"/>
          <stop offset=".7" stopColor="#acfff2" stopOpacity=".2"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <ellipse cx="360" cy="268" rx="332" ry="263" fill="url(#aura)"/>
      <g mask="url(#vignette)">
        <path fill="url(#grid)" d="M0 70h720v470H0z"/>
        {[0,1].map(side => <g key={side} transform={side ? "translate(720) scale(-1 1)" : ""}>
          {traces.map((d,i) => (
            <g key={d}>
              <path d={d} stroke="#38868d" strokeWidth="1.25"/>
              <path d={d} className="pulse" stroke="#57efc7" strokeWidth="2" strokeDasharray="50 410" style={{animationDelay: -i*1.41+"s"}}/>
            </g>
          ))}
        </g>)}
      </g>
      {[[144,269],[104,310],[141,383],[155,452],[521,275],[613,347],[579,383],[632,411],[481,428],[260,490],[190,281],[229,413],[556,321],[325,457]].map(([x,y])=>
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle r="8" fill="#1aefd2" opacity=".48" filter="url(#light)"/>
          <circle r="2.6" fill="#72fadd"/>
        </g>
      )}
      {[43,20,0].map((dy,i) => (
        <g key={dy} className="plate" style={{"--layer":i}} transform={`translate(0 ${dy})`}>
          <path d={plate} transform="translate(0 9)" fill="#081625" stroke="url(#edge)" strokeWidth="1.7"/>
          <path d={plate} fill="url(#metal)" stroke="url(#edge)" strokeWidth="2"/>
          <path d={plate} transform="translate(36 35) scale(.9)" stroke="#48c9bb" strokeWidth="1" opacity=".55"/>
          {range(9).map(n=><path key={n} d={`M${405+n*5} ${430-n*2.61}v3`} stroke="#72ffdf" strokeWidth="2"/>)}
          {i===2 && <path d={plate} fill="url(#grid)"/>}
        </g>
      ))}
      <ellipse cx="360" cy="358" rx="151" ry="47" fill="url(#aura)"/>
      {[1,.86,.6].map(s=><ellipse key={s} cx="360" cy="355" rx={110*s} ry={35*s} stroke="#50e2c5" strokeDasharray={s===.86?"2 4":"none"} opacity=".55"/>)}
      <ellipse cx="360" cy="357" rx="65" ry="6" fill="#61ffdc" opacity=".55" filter="url(#light)"/>
      <ellipse className="wave" cx="360" cy="355" rx="110" ry="35" stroke="#64ffdc" opacity="0"/>
      <g className="float" transform="translate(1 -20)">
        <g className="parallax">
          <g transform="translate(45 -35) skewY(6) scale(.88 1)">
            <path d={face} transform="translate(-22 8)" stroke="#319c9e" strokeWidth="2" fill="#102c40"/>
            {range(18).map(i=><path key={i} d={face} transform={`translate(${i-19} ${(19-i)*.36})`} fill="#0c2636" stroke="url(#edge)" opacity=".65"/>)}
            <path d={face} stroke="#34ffdf" strokeWidth="7" filter="url(#light)" opacity=".58"/>
            <path d={face} fill="url(#glass)" stroke="url(#rim)" strokeWidth="3"/>
            <g clipPath="url(#outline)">
              <path d="M240 65H480V364H240z" fill="url(#dots)"/>
              <path d="M360 67V363L224 171V108Z" fill="#a0ffe8" opacity=".09"/>
              <path d="M360 67V363L490 132V96Z" fill="#0b3146" opacity=".28"/>
              <path d="M243 112L360 224 479 113 360 68Z" fill="#a0ffe8" opacity=".08"/>
              <path d="M360 67V361" stroke="#97fee4" opacity=".3"/>
              <path d={face} transform="translate(30.6 17.9) scale(.915)" fill="#093446" fillOpacity=".35" stroke="url(#rim)" strokeWidth="1.3"/>
              <path d={face} transform="translate(42.5 25) scale(.882)" stroke="#7bebd8" strokeDasharray="2 5" strokeWidth="1" opacity=".7"/>
              <g transform="skewX(-22)">
                <rect className="reflection" x="85" y="55" width="95" height="320" fill="url(#reflection)"/>
              </g>
            </g>
            <path className="rimLight" d={face} pathLength="100" stroke="#eefffa" strokeWidth="3.6" strokeLinecap="round" strokeDasharray="8 92" opacity="0"/>
            <g className="lock" transform="translate(360 210)">
              <path d="M-39 -1V-24a39 39 0 0 1 78 0V0M-47 -2H47V66H-47Z" stroke="#38ffcd" strokeWidth="14" filter="url(#light)" opacity=".5"/>
              <path d="M-33 -3V-24a33 33 0 0 1 66 0V-3" stroke="#b3fff1" strokeWidth="11"/>
              <rect x="-50" y="-8" width="100" height="74" rx="13" fill="url(#rim)" stroke="#cafff9" strokeWidth="1.5"/>
              <path d="M-5 29a11 11 0 1 1 10 0L8 47H-8Z" fill="#0a3944"/>
            </g>
          </g>
        </g>
      </g>
      {[[169,119],[102,203],[564,97],[601,208],[519,181],[212,209],[482,47],[207,487],[541,461]].map(([x,y])=>
        <path key={x} transform={`translate(${x} ${y})`} d="M-4 0H4M0-4V4" stroke="#63f7da" opacity=".58"/>
      )}
    </svg>
  );
}
