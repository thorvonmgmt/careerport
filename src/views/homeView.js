export function renderHomeView() {
  return `
    <!-- 1. HERO: Minimal Editorial Poster -->
    <section class="art-hero">
      <div class="art-hero-grid-lines" aria-hidden="true">
        <span></span><span></span><span></span><span></span><span></span>
      </div>
      <div class="container art-hero-inner">
        <div class="art-hero-meta-row">
          <span class="micro-label">CAREERPORT / 00</span>
          <span class="micro-label">[ ↓ ]</span>
        </div>

        <div class="art-hero-poster" role="heading" aria-level="1" aria-label="Want to think less and do more?">
          <div class="poster-row poster-r1">
            <span class="poster-word">Want</span>
            <span class="micro-num">01</span>
            <span class="poster-word">to</span>
          </div>
          <div class="poster-row poster-r2">
            <span class="poster-word">think</span>
            <span class="micro-num">02</span>
            <span class="poster-word">less</span>
          </div>
          <div class="poster-row poster-r3">
            <span class="poster-word">and</span>
            <span class="micro-num">03</span>
            <span class="poster-word">do</span>
          </div>
          <div class="poster-row poster-r4">
            <span class="poster-word poster-more">more?</span>
          </div>
        </div>

        <div class="art-hero-bottom">
          <div class="art-hero-cta-row">
            <button class="btn-brutal btn-brutal-dark" data-nav="assessment">Take the Assessment</button>
            <button class="btn-brutal btn-brutal-ghost" data-nav="universe">Explore Careers →</button>
          </div>

          <div class="art-hero-figure" aria-hidden="true">
            <svg viewBox="0 0 180 240" fill="none" class="walking-svg">
              <circle cx="92" cy="34" r="17" fill="#0D0D0D" />
              <path d="M84 54 L106 54 L118 118 L98 122 L92 178 L112 228 L96 232 L78 176 L68 228 L52 224 L70 154 L76 112 L62 96 Z" fill="#0D0D0D" />
              <path d="M104 64 L132 106 L120 114 L96 80 Z" fill="#0D0D0D" />
              <rect x="20" y="232" width="145" height="3" fill="#0D0D0D" />
            </svg>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. HUMANITIES: Editorial Broadsheet & Stepped Archival Folder -->
    <section class="art-humanities">
      <div class="container">
        <div class="news-masthead">
          <span>01 · ARCHIVE</span>
          <span>HUMANITIES &amp; ARTS</span>
          <span>VOL. I</span>
        </div>

        <div class="hum-composition">
          <div class="hum-folder-stack" aria-hidden="true">
            <div class="hum-stack-back"><span>HISTORY</span></div>
            <div class="hum-stack-mid"><span>LITERATURE</span></div>
            <div class="hum-stack-front">
              <span class="hum-stack-tab">CULTURE</span>
              <div class="hum-stack-art">
                <span class="serif-display hum-giant-char">Aa</span>
                <span class="hum-rule"></span>
              </div>
            </div>
          </div>

          <div class="hum-capsule">
            <span class="micro-label" style="color:#7c2d12;">STREAM 01</span>
            <h2 class="serif-display news-headline">HUMANITIES</h2>
            <p class="news-descriptor">Ideas. Culture. Society.</p>
            <button class="btn-brutal btn-brutal-outline" data-nav="universe" data-universe-stream="Humanities / Arts">
              Explore
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. COMMERCE: Restrained Stone Monochrome & Structured Capsule -->
    <section class="art-commerce">
      <div class="container">
        <div class="com-top-rule">
          <span>02 · STRUCTURE</span>
          <span>COMMERCE</span>
        </div>
        <div class="art-commerce-inner">
          <div class="mono-emblem-box">
            <div class="mono-block">
              <div class="mono-top">
                <span class="mono-word-top">COMM</span>
                <span class="mono-notch"></span>
              </div>
              <div class="mono-bottom">
                <span class="mono-reg">®</span>
                <span class="mono-word-bot">ERCE</span>
              </div>
            </div>
            <div class="mono-micro-row">
              <span>BUSINESS.</span>
              <span>FINANCE.</span>
              <span>STRATEGY.</span>
            </div>
            <div class="mono-action">
              <button class="btn-brutal btn-brutal-mono" data-nav="universe" data-universe-stream="Commerce">
                Explore
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. SCIENCE: Experimental Pixelated & Lime-Green -->
    <section class="art-science">
      <div class="container art-science-grid">
        <div class="sci-pixel-visual" aria-hidden="true">
          <div class="sci-portrait-frame">
            <svg viewBox="0 0 260 280" fill="none" class="sci-svg">
              <rect width="260" height="280" fill="#262624" />
              <circle cx="130" cy="120" r="68" stroke="#737373" stroke-width="1.5" />
              <ellipse cx="130" cy="120" rx="100" ry="34" transform="rotate(-30 130 120)" stroke="#A3A3A3" stroke-width="1.2" />
              <ellipse cx="130" cy="120" rx="100" ry="34" transform="rotate(30 130 120)" stroke="#A3A3A3" stroke-width="1.2" />
              <rect x="20" y="20" width="32" height="32" fill="#D4F637" />
              <rect x="84" y="20" width="32" height="32" fill="#D4F637" />
              <rect x="148" y="52" width="32" height="32" fill="#D4F637" />
              <rect x="52" y="84" width="64" height="32" fill="#D4F637" />
              <rect x="180" y="84" width="32" height="64" fill="#D4F637" />
              <rect x="84" y="116" width="64" height="64" fill="#D4F637" />
              <rect x="20" y="148" width="32" height="32" fill="#D4F637" />
              <rect x="116" y="180" width="64" height="32" fill="#D4F637" />
              <rect x="212" y="180" width="32" height="32" fill="#D4F637" />
              <text x="156" y="148" fill="#141413" font-size="34" font-weight="800">*</text>
            </svg>
          </div>
        </div>

        <div class="sci-capsule">
          <div class="sci-micro">03 · PCM · PCB · PCMB</div>
          <h2 class="sci-title">SCIENCE</h2>
          <p class="sci-descriptor">Research. Technology. Discovery.</p>
          <button class="btn-brutal btn-brutal-lime" data-nav="universe" data-universe-stream="Science">
            Explore
          </button>
        </div>
      </div>
    </section>

    <!-- 5. UNCONVENTIONAL CAREERS: Bold Red & Black Poster -->
    <section class="art-red-poster">
      <div class="container">
        <div class="red-poster-header">
          <span class="red-micro">04 · [ UNCONVENTIONAL PATHWAYS ]</span>
          <h2 class="red-poster-title">NON-LINEAR<br />CAREERS.</h2>
        </div>

        <div class="red-collage">
          <button class="red-piece rp-lg rp-black" data-open-career="video-editor">
            <span class="rp-label">Video Editing</span>
            <span class="rp-go">→</span>
          </button>
          <button class="red-piece rp-md rp-outline" data-open-field="comedy-performing">
            <span class="rp-label">Comedy</span>
            <span class="rp-go">→</span>
          </button>
          <button class="red-piece rp-lg rp-solid" data-open-field="content-creation">
            <span class="rp-label">Content Creation</span>
            <span class="rp-go">→</span>
          </button>
          <button class="red-piece rp-sm rp-black" data-open-career="film-director-indie">
            <span class="rp-label">Filmmaking</span>
            <span class="rp-go">→</span>
          </button>
          <button class="red-piece rp-sm rp-outline" data-open-field="music-audio">
            <span class="rp-label">Music</span>
            <span class="rp-go">→</span>
          </button>
          <button class="red-piece rp-md rp-black" data-open-field="gaming-esports">
            <span class="rp-label">Gaming</span>
            <span class="rp-go">→</span>
          </button>
          <button class="red-piece rp-sm rp-solid" data-open-career="ux-ui-designer">
            <span class="rp-label">Design</span>
            <span class="rp-go">→</span>
          </button>
          <button class="red-piece rp-md rp-outline" data-open-career="newsletter-blogger-ghostwriter">
            <span class="rp-label">Writing</span>
            <span class="rp-go">→</span>
          </button>
          <button class="red-piece rp-lg rp-black" data-open-field="entrepreneurship">
            <span class="rp-label">Entrepreneurship</span>
            <span class="rp-go">→</span>
          </button>
        </div>
      </div>
    </section>

    <!-- 6. EXPLORE BY INTERESTS: Experimental Oversized Typography -->
    <section class="art-interests">
      <div class="container">
        <div class="micro-label" style="margin-bottom:28px;">05 · EXPLORE BY INTEREST</div>
        <div class="typo-interest-list">
          <button class="typo-word-btn tw-1" data-interest="Design">
            <span class="typo-word">CREATE</span>
            <span class="typo-cue">Design · Film · Art →</span>
          </button>
          <button class="typo-word-btn tw-2" data-interest="Comedy">
            <span class="typo-word">PERFORM</span>
            <span class="typo-cue">Comedy · Music · Stage →</span>
          </button>
          <button class="typo-word-btn tw-3" data-interest="Founder">
            <span class="typo-word">BUILD</span>
            <span class="typo-cue">SaaS · Engineering · Ventures →</span>
          </button>
          <button class="typo-word-btn tw-4" data-interest="Data">
            <span class="typo-word">ANALYSE</span>
            <span class="typo-cue">Data · Finance · Economics →</span>
          </button>
          <button class="typo-word-btn tw-5" data-interest="Research">
            <span class="typo-word">DISCOVER</span>
            <span class="typo-cue">Science · Medicine · Policy →</span>
          </button>
        </div>
      </div>
    </section>
  `;
}
