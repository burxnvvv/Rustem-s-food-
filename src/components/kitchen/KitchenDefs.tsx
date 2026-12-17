/**
 * Общие SVG-градиенты и фильтры для всех кухонных сцен.
 * Рендерится один раз в App — на id можно ссылаться из любого <svg> на странице.
 */
export function KitchenDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
      <defs>
        {/* Металл */}
        <linearGradient id="k-steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5d6166" />
          <stop offset=".25" stopColor="#c9ccd0" />
          <stop offset=".5" stopColor="#8b9096" />
          <stop offset=".78" stopColor="#dfe2e5" />
          <stop offset="1" stopColor="#62666b" />
        </linearGradient>
        <radialGradient id="k-pan-in" cx=".5" cy=".42" r=".6">
          <stop offset="0" stopColor="#3a3a3c" />
          <stop offset=".7" stopColor="#1e1e20" />
          <stop offset="1" stopColor="#0e0e10" />
        </radialGradient>
        <linearGradient id="k-pan-rim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#56585c" />
          <stop offset="1" stopColor="#141416" />
        </linearGradient>
        <linearGradient id="k-handle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b2a20" />
          <stop offset=".5" stopColor="#21160f" />
          <stop offset="1" stopColor="#120c08" />
        </linearGradient>
        <radialGradient id="k-oil" cx=".45" cy=".4" r=".6">
          <stop offset="0" stopColor="#ffd56a" stopOpacity=".55" />
          <stop offset="1" stopColor="#c7860d" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="k-water" cx=".5" cy=".45" r=".6">
          <stop offset="0" stopColor="#d9eef2" stopOpacity=".9" />
          <stop offset=".7" stopColor="#8fb7c0" stopOpacity=".8" />
          <stop offset="1" stopColor="#56808a" stopOpacity=".9" />
        </radialGradient>

        <radialGradient id="k-fryoil" cx=".5" cy=".45" r=".6">
          <stop offset="0" stopColor="#ffe08a" />
          <stop offset=".6" stopColor="#f2b02c" />
          <stop offset="1" stopColor="#b8710c" />
        </radialGradient>

        {/* Доска / поверхность */}
        <linearGradient id="k-wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a86a36" />
          <stop offset=".5" stopColor="#8a5226" />
          <stop offset="1" stopColor="#6d3d1a" />
        </linearGradient>
        <pattern id="k-grain" width="160" height="22" patternUnits="userSpaceOnUse">
          <path d="M0 6 Q40 2 80 7 T160 6" fill="none" stroke="#5a3215" strokeOpacity=".25" strokeWidth="2" />
          <path d="M0 16 Q50 20 90 15 T160 17" fill="none" stroke="#c48448" strokeOpacity=".2" strokeWidth="1.5" />
        </pattern>

        {/* Продукты */}
        <radialGradient id="k-dough" cx=".4" cy=".35" r=".7">
          <stop offset="0" stopColor="#fbf3df" />
          <stop offset=".7" stopColor="#efe0bd" />
          <stop offset="1" stopColor="#d8c393" />
        </radialGradient>
        <radialGradient id="k-dough-steamed" cx=".4" cy=".35" r=".7">
          <stop offset="0" stopColor="#f4ecd2" />
          <stop offset=".65" stopColor="#e2d5a8" />
          <stop offset="1" stopColor="#c4b17a" />
        </radialGradient>
        <radialGradient id="k-raw" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#e2737a" />
          <stop offset=".6" stopColor="#b8434d" />
          <stop offset="1" stopColor="#7e2430" />
        </radialGradient>
        <radialGradient id="k-seared" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#a8663e" />
          <stop offset=".6" stopColor="#6e3b20" />
          <stop offset="1" stopColor="#3e1f10" />
        </radialGradient>
        <radialGradient id="k-chicken-raw" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#ffdcd2" />
          <stop offset=".6" stopColor="#f1b3a4" />
          <stop offset="1" stopColor="#cf8a7c" />
        </radialGradient>
        <radialGradient id="k-chicken-cooked" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#f1c58c" />
          <stop offset=".6" stopColor="#c98a4a" />
          <stop offset="1" stopColor="#8d5726" />
        </radialGradient>
        <linearGradient id="k-potato" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff2c4" />
          <stop offset="1" stopColor="#e9d28b" />
        </linearGradient>
        <linearGradient id="k-fry" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd36b" />
          <stop offset=".6" stopColor="#f0a531" />
          <stop offset="1" stopColor="#c46f17" />
        </linearGradient>
        <radialGradient id="k-tomato" cx=".4" cy=".35" r=".7">
          <stop offset="0" stopColor="#ff7a5c" />
          <stop offset=".7" stopColor="#e2301f" />
          <stop offset="1" stopColor="#a1140d" />
        </radialGradient>
        <radialGradient id="k-sauce" cx=".45" cy=".4" r=".65">
          <stop offset="0" stopColor="#e65a2e" />
          <stop offset=".7" stopColor="#b8341b" />
          <stop offset="1" stopColor="#7d1f10" />
        </radialGradient>
        <radialGradient id="k-yolk" cx=".38" cy=".35" r=".7">
          <stop offset="0" stopColor="#ffd35a" />
          <stop offset=".7" stopColor="#ff9d0a" />
          <stop offset="1" stopColor="#e0760a" />
        </radialGradient>
        <linearGradient id="k-cheese" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe48a" />
          <stop offset="1" stopColor="#f6b42a" />
        </linearGradient>
        <linearGradient id="k-sausage" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff9fa0" />
          <stop offset=".5" stopColor="#e0606a" />
          <stop offset="1" stopColor="#a8373f" />
        </linearGradient>
        <linearGradient id="k-crust" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e9a64e" />
          <stop offset=".55" stopColor="#c27329" />
          <stop offset="1" stopColor="#8b4a17" />
        </linearGradient>
        <linearGradient id="k-kebab-raw" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d46a6f" />
          <stop offset=".5" stopColor="#b14a52" />
          <stop offset="1" stopColor="#7c2b33" />
        </linearGradient>
        <linearGradient id="k-kebab-done" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b97546" />
          <stop offset=".5" stopColor="#8a4d2a" />
          <stop offset="1" stopColor="#4f2814" />
        </linearGradient>
        <radialGradient id="k-coal" cx=".5" cy=".5" r=".6">
          <stop offset="0" stopColor="#ffcf5a" />
          <stop offset=".35" stopColor="#ff6a1a" />
          <stop offset=".8" stopColor="#7a1d0a" />
          <stop offset="1" stopColor="#2a0e06" />
        </radialGradient>
        <radialGradient id="k-glow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#ff9a1f" stopOpacity=".75" />
          <stop offset="1" stopColor="#ff5a1f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="k-shadow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#000" stopOpacity=".55" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="k-plate" cx=".45" cy=".4" r=".6">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".85" stopColor="#ecebe8" />
          <stop offset="1" stopColor="#cfcdc8" />
        </radialGradient>
        <linearGradient id="k-bamboo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e0c27a" />
          <stop offset=".5" stopColor="#c49a4c" />
          <stop offset="1" stopColor="#8e6a2c" />
        </linearGradient>
        <filter id="k-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
    </svg>
  );
}
