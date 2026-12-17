import "./ChristmasDecorations.css";

const SNOWFLAKES = [
    { left: "3%", size: 12, duration: 11, delay: -2, opacity: 0.8, drift: 18 },
    { left: "8%", size: 8, duration: 14, delay: -7, opacity: 0.55, drift: -14 },
    { left: "13%", size: 15, duration: 10, delay: -4, opacity: 0.85, drift: 22 },
    { left: "18%", size: 9, duration: 16, delay: -9, opacity: 0.6, drift: -16 },
    { left: "23%", size: 13, duration: 12, delay: -1, opacity: 0.75, drift: 12 },
    { left: "28%", size: 7, duration: 15, delay: -6, opacity: 0.5, drift: -20 },
    { left: "33%", size: 16, duration: 9.5, delay: -3, opacity: 0.9, drift: 16 },
    { left: "38%", size: 10, duration: 13, delay: -11, opacity: 0.65, drift: -12 },
    { left: "43%", size: 14, duration: 11.5, delay: -5, opacity: 0.8, drift: 20 },
    { left: "48%", size: 8, duration: 17, delay: -8, opacity: 0.55, drift: -18 },
    { left: "53%", size: 12, duration: 10.5, delay: -2.5, opacity: 0.75, drift: 14 },
    { left: "58%", size: 15, duration: 13.5, delay: -10, opacity: 0.85, drift: -15 },
    { left: "63%", size: 9, duration: 12, delay: -4.5, opacity: 0.6, drift: 19 },
    { left: "68%", size: 13, duration: 15.5, delay: -7.5, opacity: 0.75, drift: -22 },
    { left: "73%", size: 11, duration: 11, delay: -1.5, opacity: 0.7, drift: 15 },
    { left: "78%", size: 16, duration: 10, delay: -6.5, opacity: 0.88, drift: -13 },
    { left: "83%", size: 8, duration: 14.5, delay: -9.5, opacity: 0.55, drift: 17 },
    { left: "88%", size: 14, duration: 12.5, delay: -3.5, opacity: 0.8, drift: -19 },
    { left: "93%", size: 10, duration: 16, delay: -12, opacity: 0.65, drift: 14 },
    { left: "97%", size: 12, duration: 11, delay: -5.5, opacity: 0.78, drift: -16 },
    { left: "6%", size: 11, duration: 13, delay: -8.5, opacity: 0.7, drift: 10 },
    { left: "26%", size: 14, duration: 10.5, delay: -4.2, opacity: 0.82, drift: -11 },
    { left: "51%", size: 9, duration: 14, delay: -11.5, opacity: 0.6, drift: 16 },
    { left: "71%", size: 15, duration: 12, delay: -2.8, opacity: 0.85, drift: -14 },
    { left: "90%", size: 9, duration: 15, delay: -7.2, opacity: 0.58, drift: 12 },
];

const LIGHT_COLORS = ["red", "gold", "green", "blue"];

function ChristmasDecorations() {
    return (
        <div className="christmasLayer" aria-hidden="true">
            {/* Twinkling Fairy Lights along top edge */}
            <div className="christmasLights">
                {Array.from({ length: 22 }).map((_, idx) => {
                    const color = LIGHT_COLORS[idx % LIGHT_COLORS.length];
                    return (
                        <span
                            key={idx}
                            className={`lightBulb light-${color}`}
                            style={{ animationDelay: `${(idx % 4) * 0.45}s` }}
                        />
                    );
                })}
            </div>

            {/* Falling Snowflakes */}
            <div className="snowfallContainer">
                {SNOWFLAKES.map((flake, idx) => (
                    <span
                        key={idx}
                        className="snowflake"
                        style={{
                            left: flake.left,
                            fontSize: `${flake.size}px`,
                            opacity: flake.opacity,
                            animationDuration: `${flake.duration}s`,
                            animationDelay: `${flake.delay}s`,
                            "--snow-drift": `${flake.drift}px`,
                        }}
                    >
                        ❄
                    </span>
                ))}
            </div>

            {/* Corner Christmas Tree + Presents */}
            <div className="christmasTreeCorner">
                <div className="treeGlow" />
                <svg
                    className="christmasTreeSvg"
                    viewBox="0 0 220 270"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    {/* Ground Snow */}
                    <ellipse cx="110" cy="256" rx="88" ry="12" fill="rgba(240, 249, 255, 0.85)" />

                    {/* Tree Trunk */}
                    <rect x="97" y="210" width="26" height="42" rx="4" fill="#6b3e26" />
                    <rect x="103" y="210" width="8" height="42" fill="#824d31" />

                    {/* Tree Tiers (Bottom to Top) */}
                    <path d="M110 120 L30 218 Q110 232 190 218 Z" fill="#145a32" />
                    <path d="M110 120 L38 214 Q110 224 182 214 Z" fill="#196f3d" />

                    <path d="M110 82 L44 168 Q110 182 176 168 Z" fill="#186a3b" />
                    <path d="M110 82 L52 164 Q110 175 168 164 Z" fill="#1e8449" />

                    <path d="M110 48 L58 122 Q110 134 162 122 Z" fill="#1e8449" />
                    <path d="M110 48 L66 118 Q110 128 154 118 Z" fill="#239b56" />

                    <path d="M110 20 L74 78 Q110 88 146 78 Z" fill="#239b56" />
                    <path d="M110 20 L80 74 Q110 82 140 74 Z" fill="#2ecc71" opacity="0.45" />

                    {/* Snow Caps on Branches */}
                    <path
                        d="M94 46 Q110 54 126 46 Q120 38 110 22 Q100 38 94 46 Z"
                        fill="#f4fbff"
                        opacity="0.88"
                    />
                    <path
                        d="M64 118 Q84 127 104 121 Q124 128 156 118 Q150 111 142 104 Q112 117 78 104 Z"
                        fill="#f4fbff"
                        opacity="0.7"
                    />
                    <path
                        d="M48 165 Q78 176 110 170 Q142 176 172 165 Q165 158 156 151 Q112 165 64 151 Z"
                        fill="#f4fbff"
                        opacity="0.65"
                    />

                    {/* Gold Tinsel Garlands */}
                    <path
                        d="M78 78 Q110 95 142 78"
                        stroke="#ffd166"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray="2 5"
                    />
                    <path
                        d="M58 126 Q110 148 162 126"
                        stroke="#ffd166"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeDasharray="2 5"
                    />
                    <path
                        d="M42 176 Q110 202 178 176"
                        stroke="#ffd166"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray="2 6"
                    />

                    {/* Ornaments */}
                    <circle className="ornament orn-1" cx="95" cy="68" r="5" fill="#e63946" />
                    <circle className="ornament orn-2" cx="126" cy="72" r="4.5" fill="#ffd166" />
                    <circle className="ornament orn-3" cx="82" cy="112" r="5.5" fill="#4cc9f0" />
                    <circle className="ornament orn-1" cx="114" cy="108" r="5" fill="#e63946" />
                    <circle className="ornament orn-2" cx="140" cy="114" r="5" fill="#ffd166" />
                    <circle className="ornament orn-3" cx="68" cy="156" r="6" fill="#ffd166" />
                    <circle className="ornament orn-1" cx="98" cy="160" r="5.5" fill="#4cc9f0" />
                    <circle className="ornament orn-2" cx="130" cy="154" r="6" fill="#e63946" />
                    <circle className="ornament orn-3" cx="154" cy="162" r="5" fill="#ffd166" />
                    <circle className="ornament orn-1" cx="56" cy="204" r="6" fill="#e63946" />
                    <circle className="ornament orn-2" cx="92" cy="206" r="6.5" fill="#ffd166" />
                    <circle className="ornament orn-3" cx="132" cy="204" r="6" fill="#4cc9f0" />
                    <circle className="ornament orn-1" cx="166" cy="206" r="5.5" fill="#e63946" />

                    {/* Top Star */}
                    <polygon
                        className="treeStar"
                        points="110,2 114,13 126,13 116,20 120,31 110,24 100,31 104,20 94,13 106,13"
                        fill="#ffd166"
                        stroke="#fff3b0"
                        strokeWidth="1"
                    />

                    {/* Gift Boxes */}
                    {/* Red Gift */}
                    <rect x="44" y="226" width="36" height="28" rx="4" fill="#d62828" />
                    <rect x="59" y="226" width="6" height="28" fill="#ffd166" />
                    <rect x="44" y="237" width="36" height="6" fill="#ffd166" />
                    <circle cx="58" cy="224" r="4" fill="#ffd166" />
                    <circle cx="66" cy="224" r="4" fill="#ffd166" />

                    {/* Blue Gift */}
                    <rect x="138" y="230" width="34" height="24" rx="4" fill="#1d6fa5" />
                    <rect x="152" y="230" width="6" height="24" fill="#f77f00" />
                    <rect x="138" y="239" width="34" height="5" fill="#f77f00" />
                    <circle cx="151" cy="228" r="3.5" fill="#f77f00" />
                    <circle cx="159" cy="228" r="3.5" fill="#f77f00" />

                    {/* Small Green Gift */}
                    <rect x="84" y="238" width="24" height="18" rx="3" fill="#2a9d8f" />
                    <rect x="94" y="238" width="4" height="18" fill="#e63946" />
                    <rect x="84" y="245" width="24" height="4" fill="#e63946" />
                </svg>
            </div>
        </div>
    );
}

export default ChristmasDecorations;
