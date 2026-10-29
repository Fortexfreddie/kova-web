type ArtProps = {
  className?: string;
};

export function FanArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 140 140" fill="none" aria-hidden="true">
      <circle cx="70" cy="54" r="31" stroke="currentColor" strokeWidth="2" />
      <circle cx="70" cy="54" r="4" fill="currentColor" />
      {[0, 90, 180, 270].map((angle) => (
        <path
          key={angle}
          d="M70 50c9-13 26-14 24 0-2 12-16 15-24 8"
          stroke="currentColor"
          strokeWidth="1.6"
          transform={`rotate(${angle + 45} 70 54)`}
        />
      ))}
      <path d="M63 85h14l3 21H60l3-21Z" fill="currentColor" fillOpacity=".1" stroke="currentColor" strokeWidth="2" />
      <path d="M46 119h48" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M70 119v-13" stroke="currentColor" strokeWidth="2.4" />
      <path d="M52 85c0 7 8 9 18 9s18-2 18-9" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function HotplateArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 140 140" fill="none" aria-hidden="true">
      <rect x="19" y="44" width="102" height="54" rx="10" stroke="currentColor" strokeWidth="2.4" />
      <ellipse cx="58" cy="66" rx="22" ry="13" stroke="currentColor" strokeWidth="2.2" />
      <ellipse cx="58" cy="66" rx="10" ry="5.5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="101" cy="60" r="5.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="101" cy="80" r="5.5" stroke="currentColor" strokeWidth="2" />
      <path d="M19 88h102" stroke="currentColor" strokeWidth="1.4" opacity=".5" />
      <path d="M47 36c0-6 6-7 6-13M67 36c0-6 6-7 6-13M87 36c0-6 6-7 6-13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity=".55" />
      <path d="M30 98v12M110 98v12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function LampArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 140 140" fill="none" aria-hidden="true">
      <path d="M45 118h50" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M70 118V95" stroke="currentColor" strokeWidth="2.4" />
      <path d="M70 95 48 47" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="70" cy="95" r="4.5" fill="currentColor" />
      <path d="M33 48h38L61 20H43L33 48Z" fill="currentColor" fillOpacity=".1" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M38 55c-6 10-7 19-2 26M46 57c-5 9-5 16-2 22M54 57c-4 8-3 14-1 19" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity=".5" />
      <path d="M82 84h18l-4 34H86l-4-34Z" fill="currentColor" fillOpacity=".08" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function DeskArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 140 140" fill="none" aria-hidden="true">
      <path d="M20 58h100" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M32 58v50M108 58v50" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M32 92h76" stroke="currentColor" strokeWidth="1.6" opacity=".45" />
      <rect x="40" y="38" width="28" height="16" rx="2" fill="currentColor" fillOpacity=".08" stroke="currentColor" strokeWidth="2" />
      <path d="M48 38v-7M56 31h9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="80" y="42" width="26" height="16" rx="2" fill="currentColor" fillOpacity=".1" stroke="currentColor" strokeWidth="2" />
      <path d="M93 42V28" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="93" cy="25" r="3.4" fill="currentColor" />
    </svg>
  );
}

export function DiscoverArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 320 220" fill="none" aria-hidden="true">
      <rect
        x="20"
        y="30"
        width="236"
        height="146"
        rx="12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeOpacity=".6"
      />
      <g stroke="currentColor" strokeWidth="1" strokeOpacity=".16">
        <path d="M96 30v146M172 30v146M20 78h236M20 124h236" />
      </g>
      <path
        d="M44 158c34 0 34-44 68-50s46 26 82 12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeDasharray="3 8"
        strokeLinecap="round"
        strokeOpacity=".85"
      />

      <path
        d="M124 62c-13 0-23 10-23 23 0 15 13 28 23 36 10-8 23-21 23-36 0-13-10-23-23-23Z"
        fill="currentColor"
        fillOpacity=".12"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path
        d="m113 90 11-8 11 8v12h-22V90Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />

      <circle cx="44" cy="158" r="5" fill="currentColor" fillOpacity=".45" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="44" cy="158" r="13" stroke="currentColor" strokeWidth="1.2" strokeOpacity=".35" />

      <path
        d="M176 130v-30l28-20 28 20v30h-56Z"
        fill="currentColor"
        fillOpacity=".08"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M197 130v-18h9v18" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M211 108h9v9h-9z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export function FurnishArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 320 220" fill="none" aria-hidden="true">
      <path
        d="M40 190h240"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity=".45"
      />

      {/* shelf unit */}
      <path
        d="M44 48v142M204 48v142M44 94h160M44 142h160"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* books */}
      <rect x="58" y="64" width="9" height="30" rx="1.5" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity=".07" />
      <rect x="71" y="58" width="9" height="36" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="84" y="68" width="9" height="26" rx="1.5" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity=".07" />
      <path d="M98 94V88" stroke="currentColor" strokeWidth="1.4" strokeOpacity=".4" />

      {/* desk lamp */}
      <path
        d="M126 92h36l-6-20h-24l-6 20Z"
        fill="currentColor"
        fillOpacity=".08"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M144 92v-4M138 94h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />

      {/* kettle */}
      <path
        d="M104 160h34l-4 24h-26l-4-24Z"
        fill="currentColor"
        fillOpacity=".07"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M104 168h-6a7 7 0 0 0 7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M138 164l9-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M113 160v-4h16v4" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />

      {/* standing fan */}
      <circle cx="246" cy="104" r="30" fill="currentColor" fillOpacity=".06" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="246" cy="104" r="5" fill="currentColor" fillOpacity=".5" stroke="currentColor" strokeWidth="1.4" />
      {[0, 120, 240].map((angle) => (
        <path
          key={angle}
          d="M246 99c8-7 19-5 18 5-1 8-11 10-18 6"
          stroke="currentColor"
          strokeWidth="1.5"
          transform={`rotate(${angle} 246 104)`}
        />
      ))}
      <path d="M246 134v50M228 190h36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ConnectArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 320 220" fill="none" aria-hidden="true">
      {/* student message */}
      <path
        d="M132 34h134a14 14 0 0 1 14 14v42a14 14 0 0 1-14 14h-108l-20 16V104h-6a14 14 0 0 1-14-14V48a14 14 0 0 1 14-14Z"
        fill="currentColor"
        fillOpacity=".06"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M150 58h104M150 76h72"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity=".7"
      />

      {/* agent reply */}
      <path
        d="M34 116h134a14 14 0 0 1 14 14v42a14 14 0 0 1-14 14h-6v18l-20-18H34a14 14 0 0 1-14-14v-42a14 14 0 0 1 14-14Z"
        fill="currentColor"
        fillOpacity=".06"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M52 142h64M52 160h44"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity=".7"
      />

      {/* verified badge */}
      <circle cx="196" cy="142" r="18" fill="currentColor" fillOpacity=".1" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="m188 142 6 6 11-12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* inspection slot */}
      <rect x="228" y="128" width="70" height="56" rx="10" stroke="currentColor" strokeWidth="1.8" strokeOpacity=".85" />
      <path d="M228 146h70M244 122v12M282 122v12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M242 160h14M242 170h28" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeOpacity=".6" />
    </svg>
  );
}

export function DealArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 320 220" fill="none" aria-hidden="true">
      {/* receipt */}
      <path
        d="M44 26h116v158l-14-9-15 9-15-9-14 9-15-9-14 9-15-9-14 9V26Z"
        fill="currentColor"
        fillOpacity=".05"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M62 54h50M62 72h74M62 90h58"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeOpacity=".55"
      />
      <path d="M62 118h80" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 6" strokeOpacity=".5" />
      <path
        d="M62 140h22v10H62zM92 140h22v10H92zM122 140h22v10h-22z"
        fill="currentColor"
        fillOpacity=".18"
        stroke="none"
      />
      <path d="M62 168h56" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity=".7" />

      {/* tracked payment check */}
      <circle cx="192" cy="60" r="17" fill="currentColor" fillOpacity=".1" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="m184 60 6 6 10-12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* key */}
      <circle cx="216" cy="152" r="21" fill="currentColor" fillOpacity=".06" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="216" cy="152" r="7" stroke="currentColor" strokeWidth="1.6" />
      <path d="M237 152h49" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M268 152v14M280 152v10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />

      <path
        d="M196 82c0 14 6 28 10 38"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeDasharray="3 8"
        strokeLinecap="round"
        strokeOpacity=".7"
      />
    </svg>
  );
}

export function CommunityArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 520 330" fill="none" aria-hidden="true">
      <path
        d="M36 322h448"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity=".28"
      />

      {/* what the app puts within reach: a place, things to buy, people to connect with */}
      <path
        d="M282 158C240 166 180 176 124 182"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="3 8"
        strokeOpacity=".55"
      />
      <path
        d="M289 152C284 140 272 132 262 130"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="3 8"
        strokeOpacity=".55"
      />
      <path
        d="M296 158C340 166 372 176 396 182"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="3 8"
        strokeOpacity=".55"
      />

      {/* rent */}
      <path
        d="M120 112c-15 0-27 12-27 27 0 17 15 32 27 43 12-11 27-26 27-43 0-15-12-27-27-27Z"
        fill="currentColor"
        fillOpacity=".07"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="m108 141 12-10 12 10"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M111 139v13h18v-13"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M117 152v-7h6v7" stroke="currentColor" strokeWidth="1.6" />

      {/* buy */}
      <path
        d="M260 57c-15 0-27 12-27 27 0 17 15 32 27 43 12-11 27-26 27-43 0-15-12-27-27-27Z"
        fill="currentColor"
        fillOpacity=".07"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M248 76h24l-2.5 17h-19L248 76Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M254 76v-4a6 6 0 0 1 12 0v4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* connect */}
      <path
        d="M400 112c-15 0-27 12-27 27 0 17 15 32 27 43 12-11 27-26 27-43 0-15-12-27-27-27Z"
        fill="currentColor"
        fillOpacity=".07"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect
        x="388"
        y="130"
        width="24"
        height="17"
        rx="5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M394 147l-2 6 7-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="394" cy="138.5" r="1.4" fill="currentColor" />
      <circle cx="400" cy="138.5" r="1.4" fill="currentColor" />
      <circle cx="406" cy="138.5" r="1.4" fill="currentColor" />

      {/* student using the app */}
      <ellipse cx="260" cy="319" rx="34" ry="4" fill="currentColor" fillOpacity=".07" />
      <g
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="260" cy="210" r="13" fill="currentColor" fillOpacity=".1" />
        <path d="M260 223v53" />
        <path d="M260 236l-22 23M260 236l20-16 4-44" />
        <path d="M260 276l-18 42M260 276l18 42" />
        <path d="M242 318h10M278 318h10" />
      </g>

      <rect
        x="282"
        y="150"
        width="14"
        height="26"
        rx="3"
        fill="currentColor"
        fillOpacity=".1"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M286 157h6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeOpacity=".55"
        strokeLinecap="round"
      />
    </svg>
  );
}
