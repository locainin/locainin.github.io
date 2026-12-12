// Search examples share the same values so the order of the probes is easy to compare
const values = [1, 3, 6, 8, 10, 12, 15];

// Keep the two halves apart until the final merge
const pairPositions = [112, 184, 328, 400];

function cells(items, y, positions) {
  return items.map((value, index) =>
    `<g transform="translate(${positions[index]} ${y})"><use href="#array-cell"/><text y="6">${value}</text></g>`).join('');
}

const searchPositions = values.map((_, index) => 64 + index * 64);

export function renderAlgorithms() {
  return `<svg viewBox="0 0 512 284" width="512" height="284" aria-hidden="true" text-anchor="middle" fill="#edf1fc" font-size="18">
    <defs>
      <pattern id="algorithm-grid" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r=".9" fill="#95acdf" opacity=".22"/></pattern>
      <circle id="tree-node" r="19" fill="#233550" stroke="#89b0e9" stroke-width="1.5"/>
      <rect id="array-cell" x="-27" y="-22" width="54" height="44" rx="7" fill="#1e304c" stroke="#779ad0"/>
      <g id="probe" fill="#ffd18c">
        <path d="M-6 -36h12L0 -28Z"/>
        <rect x="-27" y="-22" width="54" height="44" rx="7" fill-opacity=".14" stroke="#ffbe78" stroke-width="2"/>
      </g>
    </defs>
    <rect width="512" height="284" fill="#131c2d"/>
    <rect width="512" height="284" fill="url(#algorithm-grid)"/>
    <path d="M20 48H492" stroke="#344564"/>
    <g data-trace="tree">
      <text x="22" y="31" text-anchor="start">Tree search</text>
      <text x="490" y="31" text-anchor="end" fill="#ffca87">find(10)</text>
      <path d="M256 84 144 148 80 212M144 148l64 64M256 84l112 64 64 64M368 148l-64 64" fill="none" stroke="#556580" stroke-width="2"/>
      <path class="tree-route" d="M256 84 368 148 304 212" pathLength="1" fill="none" stroke="#ffbe78" stroke-width="3"/>
      ${[[256,84,8],[144,148,3],[368,148,12],[80,212,1],[208,212,6],[304,212,10],[432,212,15]].map(([x,y,n]) =>
        `<use href="#tree-node" x="${x}" y="${y}"/><text x="${x}" y="${y + 6}">${n}</text>`).join('')}
      <circle class="tree-cursor" cx="304" cy="212" r="24" stroke="#ffbe78" stroke-width="2" fill="none"/>
      <text class="result" x="256" y="265">8 → 12 → 10</text>
    </g>
    <g data-trace="linear" display="none">
      <text x="22" y="31" text-anchor="start">Linear search</text>
      <text x="490" y="31" text-anchor="end" fill="#ffca87">find(10)</text>
      ${cells([8, 3, 15, 6, 12, 10, 1], 134, searchPositions)}
      <use class="linear-cursor" href="#probe" x="384" y="134"/>
      <text class="result" x="256" y="233">Found at index 5</text>
    </g>
    <g data-trace="merge" display="none">
      <text x="22" y="31" text-anchor="start">Merge sort</text>
      <text x="490" y="31" text-anchor="end" fill="#ffca87">sort([8, 3, 6, 1])</text>
      <g stroke="#637fa6" stroke-width="1.5" fill="none">
        <path class="merge-pairs" d="M112 92l72 60M184 92l-72 60M328 92l72 60M400 92l-72 60"/>
        <path class="merge-output" d="M112 152l112 64M184 152l168 64M328 152l-168 64M400 152l-112 64"/>
      </g>
      <g class="merge-row">${cells([8, 3, 6, 1], 87, pairPositions)}</g>
      <g class="merge-row merge-pairs">${cells([3, 8, 1, 6], 151, pairPositions)}</g>
      <g class="merge-row merge-output">${cells([1, 3, 6, 8], 215, [160, 224, 288, 352])}</g>
      <text class="result" x="256" y="265">Sorted</text>
    </g>
    <g data-trace="binary" display="none">
      <text x="22" y="31" text-anchor="start">Binary search</text>
      <text x="490" y="31" text-anchor="end" fill="#ffca87">find(10)</text>
      ${cells(values, 134, searchPositions)}
      <g fill="#131c2d" opacity=".72">
        <rect class="left-half" x="32" y="105" width="256" height="58"/>
        <rect class="right-half" x="352" y="105" width="128" height="58"/>
      </g>
      <use class="binary-cursor" href="#probe" x="320" y="134"/>
      <text class="result" x="256" y="233">Found at index 4</text>
    </g>
  </svg>`;
}
