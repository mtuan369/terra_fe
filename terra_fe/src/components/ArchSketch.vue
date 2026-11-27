<template>
  <!-- Nét phác kiến trúc kiểu bản vẽ tay, lặp lại họa tiết trong Brand Guideline -->
  <svg viewBox="0 0 420 360" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" aria-hidden="true" focusable="false" class="pointer-events-none select-none">
    <defs>
      <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
        <line x1="0" y1="0" x2="0" y2="5" stroke="currentColor" stroke-width="0.9" />
      </pattern>
    </defs>
    <path d="M10 70 250 8l160 70-240 64L10 70Z" />
    <path d="M10 70v36l160 54v-18M170 142v178M410 78v36l-160 52M250 166v154" />
    <path d="M26 82 244 26l126 56-206 54-138-54Z" fill="url(#hatch)" />
    <path d="M170 160l240-62M170 190l240-62M170 220l240-62M170 250l240-62" opacity=".55" />
    <path d="M200 176v130M236 168v130M272 160v130M308 152v130M344 144v130M380 136v130" opacity=".45" />
    <path d="M170 320l240-70" />
  </svg>
</template>
