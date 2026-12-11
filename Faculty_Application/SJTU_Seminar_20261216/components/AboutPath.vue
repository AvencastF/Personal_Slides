<script setup>
const base = import.meta.env.BASE_URL
// Opening profile: a thin timeline from 2012 (SJTU, the year of the Higgs discovery) to today, and four short lists.
// Facts from the CV. Line drawing only, in the manner of the closing path slide.
const X = y => 24 + (y - 2012) / 15 * 892
const spans = [
  { a: 2012.7, b: 2016.5, t: 'B.Sc. in physics, SJTU', w: 'in the particle physics group from 2013', home: true, logos: [['sjtu', 22]] },
  { a: 2016.7, b: 2018.4, t: 'M.Sc., Columbia', w: 'financial engineering', logos: [['columbia', 125]] },
  { a: 2019.7, b: 2024.2, t: 'Ph.D., jointly supervised', w: 'SJTU and Université Paris Cité (APC)', home: true, logos: [['sjtu', 22], ['paris-cite', 72]] },
  { a: 2024.4, b: 2027, t: 'Postdoctoral scholar', w: 'University of Washington', open: true, logos: [['uw', 97]] },
]
const lists = [
  { h: 'Leadership in ATLAS', rows: [['Analysis contact', 'Higgs pairs in multilepton final states'], ['Convener', 'non-resonant multilepton subgroup, 2024–2026'], ['Machine-learning coordinator', 'Higgs pairs to bb̄ττ'], ['Physics Office', 'member since 2026']] },
  { h: 'Selected papers', rows: [['Nature Machine Intelligence (2026)', 'EveNet · project lead'], ['JHEP 04 (2026) 190', 'τ-pair entanglement · co-first author'], ['JHEP 08 (2024) 164', 'Higgs pairs, multileptons · primary analyst'], ['Phys. Rev. D 110 (2024) 032012', 'Higgs pairs, bb̄ττ'], ['Phys. Rev. Lett. 133 (2024) 101801', 'Higgs pairs, combination'], ['Front. Phys. 21 (2026)', 'long-lived particles · co-first author']] },
  { h: 'Community', rows: [['Co-organiser', 'FAIR Universe challenges, NeurIPS 2024 and 2025'], ['Leader', 'A3D3 trainee union, 2024–2025'], ['Awards', 'A3D3 Emerging Scientist · UW Data Science Fellowship'], ['Mentoring', 'four Ph.D. students']] },
  { h: 'Selected talks', rows: [['ICHEP 2026', 'EveNet, a foundation model for collider data'], ['AI@LHC 2026, Beijing', 'foundation models for particle physics'], ['CHEP 2024', 'the FAIR Universe uncertainty challenge']] },
]
</script>

<template>
  <div class="about">
    <svg viewBox="0 0 940 132">
      <line class="axis" :x1="X(2012)" :x2="X(2027)" y1="74" y2="74" />
      <g v-for="y in 15" :key="y"><line class="yr" :x1="X(2011 + y)" :x2="X(2011 + y)" y1="70" y2="78" /><text v-if="y % 2" class="yl" :x="X(2011 + y)" y="94" text-anchor="middle">{{ 2011 + y }}</text></g>
      <g v-for="(s, i) in spans" :key="s.t" class="span" :class="{ home: s.home }" :style="{ animationDelay: i * .35 + .3 + 's' }">
        <line class="seg" :x1="X(s.a)" :x2="X(s.b)" y1="74" y2="74" />
        <circle :cx="X(s.a)" cy="74" r="4.5" /><circle v-if="!s.open" :cx="X(s.b)" cy="74" r="2.5" />
        <image v-for="([n, w], j) in s.logos" :key="n" :href="`${base}logos/${n}.svg`" :x="X(s.a) + (j ? s.logos[0][1] + 10 : 0)" :y="n === 'sjtu' ? 2 : 4" :width="w" :height="n === 'sjtu' ? 22 : 19" preserveAspectRatio="xMinYMid meet" />
        <text class="t" :x="X(s.a)" y="44">{{ s.t }}</text><text class="w" :x="X(s.a)" y="60">{{ s.w }}</text>
      </g>
      <line class="back" :x1="X(2018.9)" :x2="X(2019.7)" y1="74" y2="74" />
      <line class="backtick" :x1="X(2018.9)" :x2="X(2018.9)" y1="74" y2="108" />
      <text class="backl" :x="X(2018.9) + 8" y="118">late 2018: back to physics, at SJTU</text>
      <g class="higgs">
        <line :x1="X(2012.5)" :x2="X(2012.5)" y1="74" y2="112" />
        <circle :cx="X(2012.5)" cy="74" r="6.5" /><circle class="ring" :cx="X(2012.5)" cy="74" r="6.5" />
        <text :x="X(2012.5) + 10" y="118">4 July 2012: the Higgs boson is discovered</text>
      </g>
    </svg>
    <div class="grid">
      <section v-for="l in lists" :key="l.h">
        <h5>{{ l.h }}</h5>
        <p v-for="[a, b] in l.rows" :key="a"><b>{{ a }}</b><span>{{ b }}</span></p>
      </section>
    </div>
  </div>
</template>

<style scoped>
svg { display:block; width:100%; height:auto; overflow:visible; }
text { font-family:inherit; }
.axis { stroke:var(--model-line); stroke-width:1.2; }
.yr { stroke:var(--model-muted); stroke-width:.8; } .yl { font-size:10.5px; fill:var(--model-muted); }
.span { animation:in .6s both; }
.seg { stroke:var(--model-fg); stroke-width:2; } .span circle { fill:var(--model-fg); }
.span.home .seg { stroke:var(--model-accent); } .span.home circle { fill:var(--model-accent); }
.t { font-size:14.5px; font-weight:700; fill:var(--model-fg); } .home .t { fill:var(--model-accent); }
.w { font-size:12px; fill:var(--model-muted); }
.back { stroke:var(--model-accent); stroke-width:2; stroke-dasharray:3 3; }
.backtick { stroke:var(--model-accent); stroke-width:1; stroke-dasharray:2 3; } .backl { font-size:13px; font-weight:700; fill:var(--model-accent); }
.higgs line { stroke:var(--brass); stroke-width:1; stroke-dasharray:2 3; }
.higgs circle { fill:var(--brass); stroke:var(--paper); stroke-width:2; }
.higgs .ring { fill:none; stroke:var(--brass); stroke-width:1.2; transform-box:fill-box; transform-origin:center; animation:pulse 2.6s ease-out infinite; }
.higgs text { font-size:13px; font-weight:700; fill:var(--brass); }
.grid { display:grid; grid-template-columns:minmax(0, 1.12fr) minmax(0, 1fr); gap:6px 36px; margin-top:4px; }
h5 { margin:0 0 5px; padding-bottom:4px; border-bottom:1px solid var(--model-line); font-size:11px; font-weight:650; letter-spacing:.07em; text-transform:uppercase; color:var(--model-muted); }
.grid p { display:flex; gap:9px; align-items:baseline; margin:0 0 2px; font-size:13.5px; line-height:1.32; white-space:nowrap; }
.grid b { font-weight:700; color:var(--model-fg); } .grid span { color:var(--model-muted); overflow:hidden; text-overflow:ellipsis; }
@keyframes in { from { opacity:0; transform:translateY(6px); } }
@keyframes pulse { from { transform:scale(1); opacity:.9; } to { transform:scale(2.6); opacity:0; } }
</style>
