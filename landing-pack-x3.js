/*! RIPSTYLE - Landing Pack x3. Se instala con una sola linea: <script src="URL-DE-ESTE-ARCHIVO"></script> */
(function () {
  'use strict';
  var CSS = "/* ==========================================================================\n   RIPSTYLE \u00b7 LANDING PACK X3 REMERAS\n   Todo vive adentro de .rsl para no pisar (ni que lo pise) el tema de la tienda.\n   Toma tipografias y color de acento del tema (Ipanema) si existen.\n   ========================================================================== */\n.rsl{\n  --rsl-ink:#0b0b0b;\n  --rsl-bg:#ffffff;\n  --rsl-paper:#f4f0e9;\n  --rsl-sand:#e7ddcd;\n  --rsl-wood:var(--accent-color,#664d3a);\n  --rsl-mute:#6a625b;\n  --rsl-line:rgba(11,11,11,.13);\n  --rsl-ok:#1c7c4c;\n  --rsl-warn:#b3541e;\n  --rsl-r:16px;\n  --rsl-pill:var(--button-primary-border-radius,40px);\n  --rsl-fh:var(--heading-font,\"Sofia Sans Extra Condensed\"),\"Arial Narrow\",\"Helvetica Neue\",Arial,sans-serif;\n  --rsl-fb:var(--body-font,\"Public Sans\"),system-ui,-apple-system,\"Segoe UI\",Roboto,Arial,sans-serif;\n  --rsl-pad:20px;\n  position:relative;\n  display:block;\n  width:100%;\n  font-family:var(--rsl-fb);\n  font-size:16px;\n  line-height:1.5;\n  font-weight:400;\n  color:var(--rsl-ink);\n  background:var(--rsl-bg);\n  text-align:left;\n  letter-spacing:0;\n  -webkit-font-smoothing:antialiased;\n  -webkit-text-size-adjust:100%;\n  text-size-adjust:100%;\n  overflow-x:hidden;\n  overflow-x:clip;\n}\n.rsl,.rsl *,.rsl *::before,.rsl *::after{box-sizing:border-box}\n.rsl[hidden],.rsl [hidden]{display:none!important}\n.rsl h1,.rsl h2,.rsl h3,.rsl h4,.rsl p,.rsl ul,.rsl ol,.rsl li,.rsl figure,.rsl dl,.rsl dd,.rsl summary{margin:0;padding:0}\n.rsl h1,.rsl h2,.rsl h3,.rsl h4{font-size:inherit;font-weight:inherit;line-height:inherit;color:inherit;text-transform:none;letter-spacing:0}\n.rsl ul,.rsl ol{list-style:none}\n.rsl img,.rsl video,.rsl svg{display:block;max-width:100%}\n.rsl img,.rsl video{height:auto;border:0}\n.rsl a{color:inherit;text-decoration:none}\n.rsl s{text-decoration:line-through}\n.rsl b,.rsl strong{font-weight:700}\n.rsl button{font:inherit;color:inherit;background:none;border:0;border-radius:0;padding:0;margin:0;cursor:pointer;text-align:inherit;text-transform:none;letter-spacing:0;line-height:inherit;min-width:0;min-height:0;box-shadow:none;-webkit-appearance:none;appearance:none;-webkit-tap-highlight-color:transparent}\n.rsl table{width:100%;border-collapse:collapse;border-spacing:0;margin:0;font-size:inherit}\n.rsl th,.rsl td{padding:0;border:0;text-align:left;font-weight:400;background:none}\n.rsl :focus-visible{outline:2px solid var(--rsl-wood);outline-offset:3px}\n\n/* ---------- base ---------- */\n.rsl .rsl-wrap{width:100%;max-width:560px;margin:0 auto;padding:0 var(--rsl-pad)}\n.rsl .rsl-sec{padding:56px 0}\n.rsl .rsl-paper{background:var(--rsl-paper)}\n.rsl .rsl-dark{background:var(--rsl-ink);color:#fff}\n.rsl .rsl-i{width:22px;height:22px;flex:0 0 auto;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\n.rsl .rsl-head{margin-bottom:28px}\n.rsl .rsl-eyebrow{font-size:12px;line-height:1.3;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--rsl-wood);margin-bottom:10px}\n.rsl .rsl-dark .rsl-eyebrow{color:#d8c3a3}\n.rsl .rsl-h2{font-family:var(--rsl-fh);font-weight:700;font-size:clamp(46px,13.5vw,64px);line-height:.98;letter-spacing:-.005em;text-transform:uppercase}\n.rsl .rsl-lead{margin-top:14px;font-size:16px;line-height:1.55;color:var(--rsl-mute)}\n.rsl .rsl-dark .rsl-lead{color:rgba(255,255,255,.72)}\n.rsl .rsl-anchor{scroll-margin-top:84px}\n\n/* ---------- botones ---------- */\n.rsl .rsl-btn{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:56px;padding:16px 26px;border-radius:var(--rsl-pill);background:var(--rsl-ink);color:#fff;font-family:var(--rsl-fb);font-size:16px;line-height:1.2;font-weight:700;letter-spacing:.02em;text-transform:uppercase;text-align:center;transition:transform .15s ease,background-color .2s ease,opacity .2s ease}\n.rsl .rsl-btn:active{transform:scale(.985)}\n.rsl .rsl-btn .rsl-i{width:20px;height:20px;stroke-width:2.2}\n.rsl .rsl-btn-inv{background:#fff;color:var(--rsl-ink)}\n.rsl .rsl-btn-line{background:transparent;color:var(--rsl-ink);box-shadow:inset 0 0 0 1.5px var(--rsl-ink)}\n.rsl .rsl-btn[disabled],.rsl .rsl-btn.is-busy{opacity:.75;pointer-events:none}\n.rsl .rsl-btn.is-done{background:var(--rsl-ok)}\n.rsl .rsl-link{display:inline-flex;align-items:center;gap:6px;font-size:14px;font-weight:700;text-decoration:underline;text-underline-offset:3px;color:var(--rsl-ink)}\n.rsl .rsl-link .rsl-i{width:16px;height:16px}\n\n/* ---------- cinta ---------- */\n.rsl .rsl-mq{background:var(--rsl-ink);color:#fff;overflow:hidden;white-space:nowrap}\n.rsl .rsl-mq-t{display:inline-flex;animation:rsl-mq 26s linear infinite;will-change:transform}\n.rsl .rsl-mq-t span{display:inline-flex;align-items:center;padding:10px 0;font-family:var(--rsl-fh);font-weight:700;font-size:18px;line-height:1;letter-spacing:.06em;text-transform:uppercase}\n.rsl .rsl-mq-t span::after{content:\"\";width:5px;height:5px;border-radius:50%;background:#d8c3a3;margin:0 16px}\n@keyframes rsl-mq{from{transform:translateX(0)}to{transform:translateX(-50%)}}\n\n/* ---------- carrusel generico ---------- */\n.rsl .rsl-car{position:relative}\n.rsl .rsl-car-track{display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;overscroll-behavior-x:contain}\n.rsl .rsl-car-track::-webkit-scrollbar{display:none}\n.rsl .rsl-car-track>li{flex:0 0 100%;scroll-snap-align:center;scroll-snap-stop:always}\n.rsl .rsl-car-dots{display:flex;justify-content:center;gap:7px;margin-top:16px}\n.rsl .rsl-car-dots button{width:7px;height:7px;border-radius:50%;background:var(--rsl-ink);opacity:.22;transition:opacity .2s,width .2s}\n.rsl .rsl-car-dots button.is-on{opacity:1;width:22px;border-radius:7px}\n.rsl .rsl-dark .rsl-car-dots button{background:#fff}\n.rsl .rsl-car-nav{display:none}\n\n/* ---------- hero ---------- */\n.rsl .rsl-hero{background:var(--rsl-bg);padding-bottom:44px}\n.rsl .rsl-hero-gal{background:#f3f3f3}\n.rsl .rsl-hero-gal .rsl-car-track{align-items:flex-start;transition:height .28s ease}\n.rsl .rsl-hero-gal .rsl-car-track>li{position:relative}\n.rsl .rsl-hero-gal img{width:100%;height:100%;object-fit:cover}\n.rsl .rsl-hero-gal .rsl-car-dots{position:absolute;left:0;right:0;bottom:14px;margin:0}\n.rsl .rsl-badge{position:absolute;top:14px;left:14px;z-index:2;pointer-events:none;display:inline-flex;align-items:center;gap:8px;padding:7px 12px 6px;border-radius:6px;background:var(--rsl-ink);color:#fff;font-family:var(--rsl-fh);font-weight:700;font-size:20px;line-height:1;letter-spacing:.05em;text-transform:uppercase}\n.rsl .rsl-hero-txt{padding-top:26px}\n.rsl .rsl-h1{font-family:var(--rsl-fh);font-weight:700;font-size:clamp(76px,24vw,108px);line-height:.96;letter-spacing:-.015em;text-transform:uppercase;padding-top:.06em}\n.rsl .rsl-h1 em{font-style:normal;color:var(--rsl-wood)}\n.rsl .rsl-hero-sub{margin-top:16px;font-size:16px;line-height:1.5;color:var(--rsl-mute)}\n.rsl .rsl-price{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 12px;margin-top:22px}\n.rsl .rsl-price-now{font-family:var(--rsl-fh);font-weight:700;font-size:68px;line-height:.85;letter-spacing:-.01em}\n.rsl .rsl-price-was{font-size:19px;color:var(--rsl-mute)}\n.rsl .rsl-save{align-self:center;display:inline-flex;align-items:center;padding:6px 10px 5px;border-radius:6px;background:var(--rsl-wood);color:#fff;font-size:12px;line-height:1.2;font-weight:700;letter-spacing:.06em;text-transform:uppercase}\n.rsl .rsl-price-sub{margin-top:10px;font-size:15px;color:var(--rsl-ink)}\n.rsl .rsl-hl{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:22px}\n.rsl .rsl-hl li{display:flex;flex-direction:column;gap:10px;padding:16px 14px;border-radius:var(--rsl-r);background:var(--rsl-paper)}\n.rsl .rsl-hl .rsl-i{width:26px;height:26px;color:var(--rsl-wood)}\n.rsl .rsl-hl b{display:block;font-family:var(--rsl-fh);font-size:26px;line-height:.95;letter-spacing:.01em;text-transform:uppercase}\n.rsl .rsl-hl div>span{display:block;margin-top:5px;font-size:13px;line-height:1.35;color:var(--rsl-mute)}\n.rsl .rsl-hero .rsl-btn{margin-top:22px}\n.rsl .rsl-micro{display:flex;align-items:center;justify-content:center;gap:7px;margin-top:12px;font-size:13px;line-height:1.3;color:var(--rsl-mute);text-align:center}\n.rsl .rsl-micro .rsl-i{width:15px;height:15px;stroke-width:2}\n\n/* ---------- armador de pack (compacto) ---------- */\n.rsl .rsl-build{padding:26px 0 30px}\n.rsl .rsl-card{background:#fff;border-radius:20px;box-shadow:0 1px 0 rgba(11,11,11,.04),0 14px 34px -22px rgba(60,40,20,.35)}\n.rsl .rsl-builder{max-width:480px;margin:0 auto;padding:16px 14px 14px}\n.rsl .rsl-b-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:13px}\n.rsl .rsl-b-head b{font-family:var(--rsl-fh);font-size:30px;line-height:.95;text-transform:uppercase}\n.rsl .rsl-b-head .rsl-link{font-size:13px}\n.rsl .rsl-b-lab{margin:0 0 7px;font-size:11px;line-height:1.2;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--rsl-mute)}\n.rsl .rsl-chips{display:grid;grid-template-columns:repeat(auto-fit,minmax(40px,1fr));gap:6px}\n.rsl .rsl-chip{position:relative;display:inline-flex;align-items:center;justify-content:center;min-width:0;height:38px;padding:0 2px;border-radius:10px;box-shadow:inset 0 0 0 1.5px var(--rsl-line);background:#fff;font-size:13.5px;font-weight:700;line-height:1;transition:background-color .15s,color .15s,box-shadow .15s}\n.rsl .rsl-chip.is-on{background:var(--rsl-ink);color:#fff;box-shadow:inset 0 0 0 1.5px var(--rsl-ink)}\n.rsl .rsl-chip.is-off{color:rgba(11,11,11,.32);box-shadow:inset 0 0 0 1.5px rgba(11,11,11,.07);background:linear-gradient(to top right,transparent calc(50% - 1px),rgba(11,11,11,.16) calc(50% - 1px),rgba(11,11,11,.16) calc(50% + 1px),transparent calc(50% + 1px));cursor:not-allowed}\n.rsl .rsl-multi{display:inline-flex;align-items:center;gap:8px;margin:10px 0 14px;font-size:12.5px;line-height:1.3;color:var(--rsl-mute);cursor:pointer}\n.rsl .rsl-multi input{position:absolute;opacity:0;width:1px;height:1px;margin:0}\n.rsl .rsl-multi i{position:relative;flex:0 0 auto;width:30px;height:18px;border-radius:18px;background:rgba(11,11,11,.18);transition:background-color .2s}\n.rsl .rsl-multi i::after{content:\"\";position:absolute;top:3px;left:3px;width:12px;height:12px;border-radius:50%;background:#fff;transition:transform .2s}\n.rsl .rsl-multi input:checked+i{background:var(--rsl-ink)}\n.rsl .rsl-multi input:checked+i::after{transform:translateX(12px)}\n.rsl .rsl-multi input:focus-visible+i{outline:2px solid var(--rsl-wood);outline-offset:3px}\n.rsl .rsl-slots{display:flex;flex-direction:column;gap:7px}\n.rsl .rsl-slot{display:flex;align-items:center;gap:10px;min-height:32px}\n.rsl .rsl-slot-t{flex:0 0 auto;width:30px;height:auto;transition:color .2s ease}\n.rsl .rsl-sw{display:flex;flex:0 0 auto;gap:8px}\n.rsl .rsl-swatch{position:relative;width:30px;height:30px;border-radius:50%;background:var(--c,#ccc);box-shadow:inset 0 0 0 1px rgba(11,11,11,.18)}\n.rsl .rsl-swatch.is-on{box-shadow:inset 0 0 0 1px rgba(11,11,11,.18),0 0 0 2px #fff,0 0 0 3.5px var(--rsl-ink)}\n.rsl .rsl-swatch.is-off{opacity:.3;cursor:not-allowed}\n.rsl .rsl-swatch.is-off::after{content:\"\";position:absolute;left:50%;top:-2px;bottom:-2px;width:1.5px;background:var(--rsl-ink);transform:rotate(45deg)}\n.rsl .rsl-slot-c{flex:1 1 auto;min-width:0;font-size:12.5px;line-height:1.2;font-weight:700;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.rsl .rsl-sel{flex:0 0 auto;margin:0 0 0 auto;width:74px;height:32px;padding:0 22px 0 10px;border:0;border-radius:9px;box-shadow:inset 0 0 0 1.5px var(--rsl-line);background:#fff url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230b0b0b' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\") no-repeat right 7px center/11px;font-family:var(--rsl-fb);font-size:12.5px;font-weight:700;line-height:1;color:var(--rsl-ink);-webkit-appearance:none;appearance:none;cursor:pointer}\n.rsl .rsl-slot.is-added{opacity:.55;pointer-events:none}\n.rsl .rsl-msg{margin:10px 0 0;padding:9px 11px;border-radius:10px;background:#fbefe6;color:var(--rsl-warn);font-size:12.5px;line-height:1.4;font-weight:700}\n.rsl .rsl-msg.is-info{background:var(--rsl-paper);color:var(--rsl-ink);font-weight:400}\n.rsl .rsl-buy{display:flex;align-items:center;gap:12px;margin-top:14px;padding-top:14px;border-top:1px solid var(--rsl-line)}\n.rsl .rsl-buy-p{flex:0 0 auto}\n.rsl .rsl-buy-p b{display:block;font-family:var(--rsl-fh);font-size:38px;line-height:.86}\n.rsl .rsl-buy-p s{display:block;margin-top:3px;font-size:12px;line-height:1;color:var(--rsl-mute)}\n.rsl .rsl-buy .rsl-btn{flex:1 1 auto;width:auto;min-width:0;min-height:48px;padding:12px 10px;font-size:13.5px;letter-spacing:.01em}\n.rsl .rsl-b-perks{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:11px;font-size:12px;line-height:1.3;font-weight:700}\n.rsl .rsl-b-perks>span{display:inline-flex;align-items:center;gap:5px}\n.rsl .rsl-b-perks i{font-style:normal}\n.rsl .rsl-b-perks .rsl-i{width:15px;height:15px;color:var(--rsl-wood)}\n.rsl .rsl-b-safe{margin-top:11px;padding-top:11px;border-top:1px dashed var(--rsl-line)}\n.rsl .rsl-b-safe p{display:flex;align-items:center;gap:6px;font-size:12px;line-height:1.3;color:var(--rsl-mute)}\n.rsl .rsl-b-safe p .rsl-i{width:14px;height:14px;color:var(--rsl-ok);stroke-width:2.2}\n.rsl .rsl-b-safe .rsl-logos{gap:5px;margin-top:8px}\n.rsl .rsl-b-safe .rsl-logos li{height:24px;border-radius:5px}\n.rsl .rsl-b-safe .rsl-logos img{height:24px}\n.rsl .rsl-b-safe .rsl-logos .rsl-logo-txt{padding:0 8px;gap:5px;font-size:10.5px}\n.rsl .rsl-b-safe .rsl-logos .rsl-logo-txt .rsl-i{width:14px;height:14px}\n.rsl .rsl-shake{animation:rsl-shake .45s ease}\n@keyframes rsl-shake{20%{transform:translateX(-6px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}\n.rsl .rsl-spin{width:16px;height:16px;border-radius:50%;border:2.5px solid rgba(255,255,255,.35);border-top-color:#fff;animation:rsl-spin .7s linear infinite}\n@keyframes rsl-spin{to{transform:rotate(360deg)}}\n\n/* ---------- logos de pago ---------- */\n.rsl .rsl-logos{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:12px}\n.rsl .rsl-logos li{display:flex;align-items:center;justify-content:center;height:34px;border-radius:7px;background:#fff;color:var(--rsl-ink);box-shadow:inset 0 0 0 1px var(--rsl-line);overflow:hidden}\n.rsl .rsl-logos img{height:34px;width:auto}\n.rsl .rsl-logos .rsl-logo-txt{padding:0 11px;gap:6px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}\n.rsl .rsl-logos .rsl-logo-txt .rsl-i{width:17px;height:17px}\n.rsl .rsl-safe-img{margin-top:12px;width:100%;border-radius:12px}\n\n/* ---------- video ---------- */\n.rsl .rsl-vid{position:relative;width:100%;aspect-ratio:9/16;border-radius:22px;overflow:hidden;background:#1a1a1a;isolation:isolate}\n.rsl .rsl-vid video,.rsl .rsl-vid img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.rsl .rsl-vid-tag{position:absolute;left:12px;bottom:12px;z-index:2;display:inline-flex;align-items:center;gap:7px;padding:7px 11px 6px;border-radius:30px;background:rgba(11,11,11,.72);color:#fff;font-size:12px;line-height:1.2;font-weight:700;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}\n.rsl .rsl-vid-tag::before{content:\"\";width:7px;height:7px;border-radius:50%;background:#ff4d4d}\n.rsl .rsl-vid-play{position:absolute;inset:0;z-index:3;display:flex;align-items:center;justify-content:center;background:rgba(11,11,11,.18)}\n.rsl .rsl-vid-play span{display:flex;align-items:center;justify-content:center;width:66px;height:66px;border-radius:50%;background:#fff;color:var(--rsl-ink)}\n.rsl .rsl-vid-play .rsl-i{width:24px;height:24px;margin-left:3px;fill:currentColor;stroke:none}\n\n/* ---------- envio ---------- */\n.rsl .rsl-ship-grid{display:flex;flex-direction:column;gap:28px}\n.rsl .rsl-ship .rsl-vid{max-width:300px;margin:0 auto}\n.rsl .rsl-stepsl{display:flex;flex-direction:column;gap:0;counter-reset:rsl-s}\n.rsl .rsl-stepsl li{position:relative;padding:0 0 22px 52px;counter-increment:rsl-s}\n.rsl .rsl-stepsl li::before{content:counter(rsl-s);position:absolute;left:0;top:0;display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;background:var(--rsl-ink);color:#fff;font-family:var(--rsl-fh);font-size:22px;font-weight:700;line-height:1}\n.rsl .rsl-stepsl li::after{content:\"\";position:absolute;left:17.5px;top:40px;bottom:4px;width:1px;background:var(--rsl-line)}\n.rsl .rsl-stepsl li:last-child{padding-bottom:0}\n.rsl .rsl-stepsl li:last-child::after{display:none}\n.rsl .rsl-stepsl b{display:block;font-family:var(--rsl-fh);font-size:27px;line-height:1;text-transform:uppercase;padding-top:5px}\n.rsl .rsl-stepsl li>span{display:block;margin-top:6px;font-size:15px;line-height:1.5;color:var(--rsl-mute)}\n\n/* ---------- clientes ---------- */\n.rsl .rsl-cli .rsl-car-track{gap:12px;padding:0 var(--rsl-pad);scroll-padding:0 var(--rsl-pad)}\n.rsl .rsl-cli .rsl-car-track>li{flex:0 0 64%;max-width:290px;scroll-snap-align:start;scroll-snap-stop:normal}\n.rsl .rsl-cli-card{position:relative;aspect-ratio:9/16;border-radius:20px;overflow:hidden;background:var(--rsl-sand)}\n.rsl .rsl-cli-card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.rsl .rsl-cli-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:22px}\n.rsl .rsl-cli-foot p{font-size:14px;line-height:1.4;color:var(--rsl-mute)}\n.rsl .rsl-ig{flex:0 0 auto;display:inline-flex;align-items:center;gap:8px;padding:11px 15px;border-radius:var(--rsl-pill);box-shadow:inset 0 0 0 1.5px var(--rsl-ink);font-size:14px;font-weight:700;line-height:1}\n.rsl .rsl-ig .rsl-i{width:18px;height:18px}\n\n/* ---------- local ---------- */\n.rsl .rsl-loc-media{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:0 var(--rsl-pad);scroll-padding:0 var(--rsl-pad);margin:0}\n.rsl .rsl-loc-media::-webkit-scrollbar{display:none}\n.rsl .rsl-loc-media>li{flex:0 0 68%;max-width:310px;scroll-snap-align:start}\n.rsl .rsl-loc-media .rsl-vid{aspect-ratio:3/4}\n.rsl .rsl-loc-ph{aspect-ratio:3/4;border-radius:22px;overflow:hidden;background:var(--rsl-sand)}\n.rsl .rsl-loc-ph img{width:100%;height:100%;object-fit:cover}\n.rsl .rsl-loc-info{display:flex;flex-direction:column;gap:10px;margin-top:26px}\n.rsl .rsl-loc-info li{display:flex;align-items:center;gap:13px;padding:14px 16px;border-radius:var(--rsl-r);background:var(--rsl-paper);font-size:15px;line-height:1.35}\n.rsl .rsl-loc-info .rsl-i{color:var(--rsl-wood)}\n.rsl .rsl-loc-info small{display:block;font-size:12px;line-height:1.3;color:var(--rsl-mute)}\n.rsl .rsl-loc-info a{text-decoration:underline;text-underline-offset:3px}\n.rsl .rsl-since{display:flex;align-items:center;gap:14px;margin-top:22px;padding:16px 18px;border-radius:var(--rsl-r);background:var(--rsl-ink);color:#fff}\n.rsl .rsl-since b{font-family:var(--rsl-fh);font-size:54px;line-height:.82}\n.rsl .rsl-since>span{font-size:14px;line-height:1.4;color:rgba(255,255,255,.78)}\n\n/* ---------- talles ---------- */\n.rsl .rsl-size-card{padding:18px 16px 16px}\n.rsl .rsl-size-fig{display:flex;align-items:center;gap:14px;margin-bottom:16px;padding:12px 14px;border-radius:var(--rsl-r);background:var(--rsl-paper)}\n.rsl .rsl-size-fig svg{width:104px;height:auto;flex:0 0 auto}\n.rsl .rsl-size-fig ul{display:flex;flex-direction:column;gap:7px;font-size:13px;line-height:1.35;color:var(--rsl-mute)}\n.rsl .rsl-size-fig li b{display:inline-flex;align-items:center;justify-content:center;width:19px;height:19px;margin-right:7px;border-radius:50%;background:var(--rsl-ink);color:#fff;font-size:11px;line-height:1}\n.rsl .rsl-tbl-x{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:0 -4px;padding:0 4px}\n.rsl .rsl-tbl th,.rsl .rsl-tbl td{padding:12px 6px;text-align:center;font-size:15px;line-height:1.2;border-bottom:1px solid var(--rsl-line);white-space:nowrap}\n.rsl .rsl-tbl thead th{padding-top:4px;font-size:11px;line-height:1.25;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--rsl-mute);white-space:normal;vertical-align:bottom}\n.rsl .rsl-tbl thead th small{display:block;font-weight:400;letter-spacing:0;text-transform:none;font-size:11px}\n.rsl .rsl-tbl tbody th{font-family:var(--rsl-fh);font-weight:700;font-size:24px;line-height:1;text-align:left;padding-left:8px}\n.rsl .rsl-tbl tbody tr:last-child th,.rsl .rsl-tbl tbody tr:last-child td{border-bottom:0}\n.rsl .rsl-tbl td b{font-weight:700}\n.rsl .rsl-tbl-full th,.rsl .rsl-tbl-full td{font-size:13px;padding:10px 7px}\n.rsl .rsl-tbl-full tbody th{font-family:var(--rsl-fb);font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap;padding-left:4px}\n.rsl .rsl-tbl-full thead th{font-family:var(--rsl-fh);font-size:20px;letter-spacing:0;color:var(--rsl-ink)}\n.rsl .rsl-more{margin-top:10px;border-top:1px solid var(--rsl-line)}\n.rsl .rsl-more>summary{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 4px 4px;font-size:14px;font-weight:700;cursor:pointer;list-style:none}\n.rsl .rsl-more>summary::-webkit-details-marker{display:none}\n.rsl .rsl-more>summary .rsl-i{width:18px;height:18px;transition:transform .2s}\n.rsl .rsl-more[open]>summary .rsl-i{transform:rotate(180deg)}\n.rsl .rsl-more .rsl-tbl-x{margin-top:10px}\n.rsl .rsl-note{margin-top:12px;font-size:12px;line-height:1.5;color:var(--rsl-mute)}\n.rsl .rsl-tip{display:flex;gap:12px;margin-top:16px;padding:16px;border-radius:var(--rsl-r);background:#fff;font-size:14px;line-height:1.5}\n.rsl .rsl-tip .rsl-i{color:var(--rsl-wood);margin-top:1px}\n.rsl .rsl-tip a{font-weight:700;text-decoration:underline;text-underline-offset:3px}\n\n/* ---------- pago y envio ---------- */\n.rsl .rsl-pay-list{display:flex;flex-direction:column;gap:10px}\n.rsl .rsl-pay-item{display:flex;gap:14px;padding:18px 16px;border-radius:var(--rsl-r);background:var(--rsl-paper)}\n.rsl .rsl-pay-ic{flex:0 0 auto;display:flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:13px;background:#fff;color:var(--rsl-wood)}\n.rsl .rsl-pay-item b{display:block;font-family:var(--rsl-fh);font-size:27px;line-height:1;text-transform:uppercase}\n.rsl .rsl-pay-item div>span{display:block;margin-top:6px;font-size:14px;line-height:1.5;color:var(--rsl-mute)}\n.rsl .rsl-seal{margin-top:16px;padding:20px 18px;border-radius:var(--rsl-r);background:var(--rsl-ink);color:#fff;text-align:center}\n.rsl .rsl-seal .rsl-seal-t{display:inline-flex;margin:0;color:#fff;align-items:center;gap:10px;font-family:var(--rsl-fh);font-size:32px;line-height:1;font-weight:700;letter-spacing:.02em;text-transform:uppercase}\n.rsl .rsl-seal-t .rsl-i{width:26px;height:26px;color:#7fe0a8;stroke-width:2}\n.rsl .rsl-seal-d{margin-top:8px;font-size:14px;line-height:1.45;color:rgba(255,255,255,.75)}\n.rsl .rsl-seal .rsl-logos{justify-content:center;margin-top:16px}\n.rsl .rsl-seal .rsl-logos li{box-shadow:none}\n\n/* ---------- preguntas ---------- */\n.rsl .rsl-faq{border-top:1px solid var(--rsl-line)}\n.rsl .rsl-faq details{border-bottom:1px solid var(--rsl-line)}\n.rsl .rsl-faq summary{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:18px 2px;font-size:16px;line-height:1.35;font-weight:700;cursor:pointer;list-style:none}\n.rsl .rsl-faq summary::-webkit-details-marker{display:none}\n.rsl .rsl-faq summary .rsl-i{width:20px;height:20px;transition:transform .2s}\n.rsl .rsl-faq details[open] summary .rsl-i{transform:rotate(180deg)}\n.rsl .rsl-faq details>p{padding:0 2px 18px;font-size:15px;line-height:1.6;color:var(--rsl-mute)}\n.rsl .rsl-faq details>p a{color:var(--rsl-ink);font-weight:700;text-decoration:underline;text-underline-offset:3px}\n\n/* ---------- cierre ---------- */\n.rsl .rsl-end{text-align:center;padding:64px 0 116px}\n.rsl .rsl-end .rsl-h2{font-size:clamp(58px,17vw,84px)}\n.rsl .rsl-end .rsl-h2 em{font-style:normal;color:#d8c3a3}\n.rsl .rsl-end-p{margin:16px auto 0;max-width:330px;font-size:15px;line-height:1.5;color:rgba(255,255,255,.75)}\n.rsl .rsl-end .rsl-btn{margin-top:24px}\n.rsl .rsl-legal{margin:20px auto 0;max-width:420px;font-size:11px;line-height:1.5;color:rgba(255,255,255,.5)}\n\n/* ---------- barra fija ---------- */\n.rsl .rsl-sticky{position:fixed;left:0;right:0;bottom:0;z-index:900;display:flex;align-items:center;gap:12px;padding:10px 14px calc(10px + env(safe-area-inset-bottom,0px));background:rgba(255,255,255,.96);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:0 -1px 0 var(--rsl-line),0 -12px 30px -18px rgba(0,0,0,.35);transform:translateY(110%);transition:transform .28s ease;visibility:hidden}\n.rsl .rsl-sticky.is-on{transform:none;visibility:visible}\n.rsl .rsl-sticky-l{flex:1 1 auto;min-width:0;line-height:1.15}\n.rsl .rsl-sticky-l small{display:block;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--rsl-mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.rsl .rsl-sticky-l b{font-family:var(--rsl-fh);font-size:32px;line-height:.95}\n.rsl .rsl-sticky-l s{margin-left:6px;font-size:13px;color:var(--rsl-mute)}\n.rsl .rsl-sticky .rsl-btn{width:auto;flex:0 0 auto;min-height:48px;padding:13px 20px;font-size:14px}\n\n/* ---------- hoja guia de talles ---------- */\n.rsl .rsl-sheet{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center}\n.rsl .rsl-sheet-bd{position:absolute;inset:0;background:rgba(11,11,11,.55);animation:rsl-fade .2s ease}\n.rsl .rsl-sheet-box{position:relative;width:100%;max-width:560px;max-height:88vh;overflow-y:auto;padding:22px 18px calc(22px + env(safe-area-inset-bottom,0px));border-radius:22px 22px 0 0;background:#fff;animation:rsl-up .28s ease}\n.rsl .rsl-sheet-h{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}\n.rsl .rsl-sheet-h b{font-family:var(--rsl-fh);font-size:34px;line-height:1;text-transform:uppercase}\n.rsl .rsl-x{display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:50%;background:var(--rsl-paper)}\n@keyframes rsl-fade{from{opacity:0}to{opacity:1}}\n@keyframes rsl-up{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}\n\n/* ---------- la landing reemplaza la ficha nativa ---------- */\n[data-rsl-oculto]{display:none!important}\nhtml.rsl-sticky-on .btn-whatsapp{bottom:86px!important;transition:bottom .28s ease}\nhtml.rsl-lock{overflow:hidden}\n\n/* ---------- escritorio ---------- */\n@media (min-width:900px){\n  .rsl{--rsl-pad:32px}\n  .rsl .rsl-wrap{max-width:1160px}\n  .rsl .rsl-narrow{max-width:760px}\n  .rsl .rsl-sec{padding:88px 0}\n  .rsl .rsl-head{margin-bottom:40px;max-width:640px}\n  .rsl .rsl-h2{font-size:76px}\n  .rsl .rsl-lead{font-size:18px}\n  .rsl .rsl-mq-t span{font-size:20px;padding:12px 0}\n  .rsl .rsl-hero{padding:40px 0 72px}\n  .rsl .rsl-hero-in{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,1fr);gap:56px;align-items:center;max-width:1160px;margin:0 auto;padding:0 var(--rsl-pad)}\n  .rsl .rsl-hero-gal{border-radius:24px;overflow:hidden}\n  .rsl .rsl-hero-txt{padding:0;max-width:none}\n  .rsl .rsl-h1{font-size:128px}\n  .rsl .rsl-price-now{font-size:84px}\n  .rsl .rsl-btn{width:auto;min-width:300px;display:inline-flex}\n  .rsl .rsl-build{padding:44px 0 52px}\n  .rsl .rsl-builder{padding:24px 22px 20px}\n  .rsl .rsl-buy .rsl-btn{min-width:0;display:flex}\n  .rsl .rsl-hero .rsl-micro{justify-content:flex-start}\n  .rsl .rsl-car-nav{position:absolute;top:50%;z-index:3;display:flex;align-items:center;justify-content:center;width:44px;height:44px;margin-top:-22px;border-radius:50%;background:#fff;box-shadow:0 4px 16px rgba(0,0,0,.16)}\n  .rsl .rsl-car-nav[data-rsl-prev]{left:14px}\n  .rsl .rsl-car-nav[data-rsl-next]{right:14px}\n  .rsl .rsl-car-nav[data-rsl-prev] .rsl-i{transform:rotate(180deg)}\n  .rsl .rsl-ship-grid{flex-direction:row;align-items:center;gap:72px}\n  .rsl .rsl-ship .rsl-vid{flex:0 0 320px;max-width:320px;margin:0}\n  .rsl .rsl-stepsl b{font-size:34px}\n  .rsl .rsl-stepsl span{font-size:17px}\n  .rsl .rsl-cli .rsl-car-track,.rsl .rsl-loc-media{padding:0 max(var(--rsl-pad),calc((100vw - 1160px)/2 + var(--rsl-pad)));scroll-padding:0 max(var(--rsl-pad),calc((100vw - 1160px)/2 + var(--rsl-pad)))}\n  .rsl .rsl-cli .rsl-car-track>li{flex:0 0 250px}\n  .rsl .rsl-loc-media>li{flex:0 0 300px}\n  .rsl .rsl-loc-info{flex-direction:row}\n  .rsl .rsl-loc-info li{flex:1 1 0}\n  .rsl .rsl-size-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.7fr);gap:28px;align-items:start}\n  .rsl .rsl-size-card{padding:28px}\n  .rsl .rsl-tip{margin-top:0}\n  .rsl .rsl-pay-list{display:grid;grid-template-columns:1fr 1fr;gap:14px}\n  .rsl .rsl-pay-item{padding:24px}\n  .rsl .rsl-end{padding:104px 0 150px}\n  .rsl .rsl-end .rsl-h2{font-size:120px}\n  .rsl .rsl-end-p{max-width:480px;font-size:17px}\n  .rsl .rsl-sticky{left:50%;right:auto;bottom:18px;width:560px;margin-left:-280px;border-radius:60px;padding:10px 12px 10px 26px;transform:translateY(160%)}\n  .rsl .rsl-sticky .rsl-btn{min-width:0}\n  .rsl .rsl-sheet{align-items:center}\n  .rsl .rsl-sheet-box{border-radius:22px;padding:30px;max-width:640px}\n  html.rsl-sticky-on .btn-whatsapp{bottom:var(--spacing-3,16px)!important}\n}\n@media (prefers-reduced-motion:reduce){\n  .rsl .rsl-mq-t{animation:none}\n  .rsl *{scroll-behavior:auto!important;transition:none!important}\n}";
  var HTML = "<div id=\"rsl\" class=\"rsl\" lang=\"es\" hidden>\n\n  <!-- CINTA -->\n  <div class=\"rsl-mq\" aria-hidden=\"true\"><div class=\"rsl-mq-t\"><span>Pack x3: 3 x $19.450 c/u</span><span>Env\u00edo gratis</span><span>3 cuotas sin inter\u00e9s</span><span>100% algod\u00f3n</span><span>Pack x3: 3 x $19.450 c/u</span><span>Env\u00edo gratis</span><span>3 cuotas sin inter\u00e9s</span><span>100% algod\u00f3n</span><span>Pack x3: 3 x $19.450 c/u</span><span>Env\u00edo gratis</span><span>3 cuotas sin inter\u00e9s</span><span>100% algod\u00f3n</span><span>Pack x3: 3 x $19.450 c/u</span><span>Env\u00edo gratis</span><span>3 cuotas sin inter\u00e9s</span><span>100% algod\u00f3n</span></div></div>\n\n  <!-- 1 \u00b7 OFERTA -->\n  <section class=\"rsl-hero\">\n    <div class=\"rsl-hero-in\">\n      <div class=\"rsl-car rsl-hero-gal\" data-rsl-car data-rsl-auto>\n        <ul class=\"rsl-car-track\">\n          <li style=\"aspect-ratio:1024/1024\"><span class=\"rsl-badge\">Pack x3</span><img src=\"https://dcdn-us.mitiendanube.com/stores/002/068/008/products/9876a0a5-c972-47f3-995e-0b23deae695c-42359a3938838d22ba17952124087021-640-0.webp\" srcset=\"https://dcdn-us.mitiendanube.com/stores/002/068/008/products/9876a0a5-c972-47f3-995e-0b23deae695c-42359a3938838d22ba17952124087021-480-0.webp 480w, https://dcdn-us.mitiendanube.com/stores/002/068/008/products/9876a0a5-c972-47f3-995e-0b23deae695c-42359a3938838d22ba17952124087021-640-0.webp 640w, https://dcdn-us.mitiendanube.com/stores/002/068/008/products/9876a0a5-c972-47f3-995e-0b23deae695c-42359a3938838d22ba17952124087021-1024-1024.webp 1024w\" sizes=\"(min-width:900px) 560px, 100vw\" width=\"1024\" height=\"1024\" alt=\"Pack x3 remeras Basic RIPSTYLE en gris, blanco y negro\" decoding=\"async\" fetchpriority=\"high\"></li>\n          <li style=\"aspect-ratio:1086/1448\"><img src=\"https://mgoyhenespe-tech.github.io/ripstyle-landing/media/modelo-negro.webp\" data-rsl-m=\"modelo-negro.webp\" width=\"1086\" height=\"1448\" alt=\"Remera Basic negra regular fit puesta, con jean baggy\" decoding=\"async\" loading=\"lazy\"></li>\n          <li style=\"aspect-ratio:1086/1448\"><img src=\"https://mgoyhenespe-tech.github.io/ripstyle-landing/media/modelo-gris.webp\" data-rsl-m=\"modelo-gris.webp\" width=\"1086\" height=\"1448\" alt=\"Remera Basic gris regular fit puesta, con jean baggy\" decoding=\"async\" loading=\"lazy\"></li>\n          <li style=\"aspect-ratio:1024/1024\"><img src=\"https://dcdn-us.mitiendanube.com/stores/002/068/008/products/1c4249d9-a0ad-40a7-8601-e779ccde92f5-67cade23efaaad30d617952124082775-640-0.webp\" srcset=\"https://dcdn-us.mitiendanube.com/stores/002/068/008/products/1c4249d9-a0ad-40a7-8601-e779ccde92f5-67cade23efaaad30d617952124082775-480-0.webp 480w, https://dcdn-us.mitiendanube.com/stores/002/068/008/products/1c4249d9-a0ad-40a7-8601-e779ccde92f5-67cade23efaaad30d617952124082775-640-0.webp 640w, https://dcdn-us.mitiendanube.com/stores/002/068/008/products/1c4249d9-a0ad-40a7-8601-e779ccde92f5-67cade23efaaad30d617952124082775-1024-1024.webp 1024w\" sizes=\"(min-width:900px) 560px, 100vw\" width=\"1024\" height=\"1024\" alt=\"Pack x3 remeras Basic RIPSTYLE en marr\u00f3n, gris y beige\" decoding=\"async\" loading=\"lazy\"></li>\n          <li style=\"aspect-ratio:1024/1024\"><img src=\"https://dcdn-us.mitiendanube.com/stores/002/068/008/products/a4f8b6f5-8b67-445b-80b7-d209a9d9074e-ebfc183af3bc6cf3cc17952124086140-640-0.webp\" srcset=\"https://dcdn-us.mitiendanube.com/stores/002/068/008/products/a4f8b6f5-8b67-445b-80b7-d209a9d9074e-ebfc183af3bc6cf3cc17952124086140-480-0.webp 480w, https://dcdn-us.mitiendanube.com/stores/002/068/008/products/a4f8b6f5-8b67-445b-80b7-d209a9d9074e-ebfc183af3bc6cf3cc17952124086140-640-0.webp 640w, https://dcdn-us.mitiendanube.com/stores/002/068/008/products/a4f8b6f5-8b67-445b-80b7-d209a9d9074e-ebfc183af3bc6cf3cc17952124086140-1024-1024.webp 1024w\" sizes=\"(min-width:900px) 560px, 100vw\" width=\"1024\" height=\"1024\" alt=\"Pack x3 remeras Basic RIPSTYLE en negro, marr\u00f3n y gris\" decoding=\"async\" loading=\"lazy\"></li>\n        </ul>\n        <button type=\"button\" class=\"rsl-car-nav\" data-rsl-prev aria-label=\"Foto anterior\"><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4 12h15M13 6l6 6-6 6\"/></svg></button>\n        <button type=\"button\" class=\"rsl-car-nav\" data-rsl-next aria-label=\"Foto siguiente\"><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4 12h15M13 6l6 6-6 6\"/></svg></button>\n        <div class=\"rsl-car-dots\"></div>\n      </div>\n      <div class=\"rsl-wrap rsl-hero-txt\">\n        <p class=\"rsl-eyebrow\">Remera Basic lisa \u00b7 100% algod\u00f3n</p>\n        <h2 class=\"rsl-h1\">3 remeras,<br><em><span data-rsl-p=\"unidad\">$19.450</span> c/u.</em></h2>\n        <p class=\"rsl-hero-sub\">Tres remeras lisas de algod\u00f3n 100%, con 160 g/m\u00b2 de gramaje y calce regular. Eleg\u00eds el color y el talle de cada una.</p>\n        <div class=\"rsl-price\">\n          <span class=\"rsl-price-now\" data-rsl-p=\"pack\">$58.350</span>\n          <s class=\"rsl-price-was\" data-rsl-p=\"full\">$87.525</s>\n          <span class=\"rsl-save\">Ahorr\u00e1s&nbsp;<span data-rsl-p=\"ahorro\">$29.175</span></span>\n        </div>\n        <p class=\"rsl-price-sub\">Las 3 remeras. Cada una te queda en <b><span data-rsl-p=\"cu\">$19.450</span></b>.</p>\n        <ul class=\"rsl-hl\">\n          <li><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"1.5\" y=\"4.5\" width=\"21\" height=\"15\" rx=\"2.5\"/><path d=\"M1.5 10h21M5.5 15h4\"/></svg><div><b>3 cuotas sin inter\u00e9s</b><span>de <span data-rsl-p=\"cuota\">$19.450</span> con tarjeta de cr\u00e9dito</span></div></li>\n          <li><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M1 4h14v12H1z\"/><path d=\"M15 8h4.5L23 11.5V16h-8z\"/><circle cx=\"5.5\" cy=\"18.5\" r=\"2.5\"/><circle cx=\"18.5\" cy=\"18.5\" r=\"2.5\"/></svg><div><b>Env\u00edo gratis</b><span>a todo el pa\u00eds, por Andreani</span></div></li>\n        </ul>\n        <a class=\"rsl-btn\" href=\"#rsl-armar\" data-rsl-go=\"rsl-armar\" data-rsl-cta-hero>Armar mi pack <svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4 12h15M13 6l6 6-6 6\"/></svg></a>\n        <p class=\"rsl-micro\"><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"3.5\" y=\"11\" width=\"17\" height=\"10.5\" rx=\"2.2\"/><path d=\"M7.5 11V7.5a4.5 4.5 0 0 1 9 0V11\"/></svg> Pago seguro: pag\u00e1s dentro de Mercado Pago</p>\n      </div>\n    </div>\n  </section>\n\n  <!-- 2 \u00b7 ARM\u00c1 TU PACK (compra, compacto) -->\n  <section class=\"rsl-build rsl-paper rsl-anchor\" id=\"rsl-armar\">\n    <div class=\"rsl-wrap\">\n      <div class=\"rsl-card rsl-builder\" data-rsl-builder>\n        <div class=\"rsl-b-head\"><b>Arm\u00e1 tu pack</b><button type=\"button\" class=\"rsl-link\" data-rsl-open=\"talles\"><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M3 17 17 3l4 4L7 21z\"/><path d=\"m7.5 12.5 2 2M10.5 9.5l2 2M13.5 6.5l2 2\"/></svg>Gu\u00eda de talles</button></div>\n        <div data-rsl-sizes-box>\n          <p class=\"rsl-b-lab\">Tu talle</p>\n          <div class=\"rsl-chips\" data-rsl-sizes></div>\n        </div>\n        <label class=\"rsl-multi\"><input type=\"checkbox\" data-rsl-multi><i></i><span>Talle distinto para cada remera</span></label>\n        <p class=\"rsl-b-lab\" data-rsl-lab-color>Color de cada remera</p>\n        <ol class=\"rsl-slots\" data-rsl-slots></ol>\n        <p class=\"rsl-msg\" data-rsl-msg role=\"status\" aria-live=\"polite\" hidden></p>\n        <div class=\"rsl-buy\">\n          <div class=\"rsl-buy-p\"><b data-rsl-p=\"pack\">$58.350</b><s data-rsl-p=\"full\">$87.525</s></div>\n          <button type=\"button\" class=\"rsl-btn\" data-rsl-add><span data-rsl-add-t>Eleg\u00ed tu talle</span></button>\n        </div>\n        <p class=\"rsl-b-perks\"><span><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"1.5\" y=\"4.5\" width=\"21\" height=\"15\" rx=\"2.5\"/><path d=\"M1.5 10h21M5.5 15h4\"/></svg><i>3 cuotas sin inter\u00e9s de <span data-rsl-p=\"cuota\">$19.450</span></i></span><span><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M1 4h14v12H1z\"/><path d=\"M15 8h4.5L23 11.5V16h-8z\"/><circle cx=\"5.5\" cy=\"18.5\" r=\"2.5\"/><circle cx=\"18.5\" cy=\"18.5\" r=\"2.5\"/></svg><i>Env\u00edo gratis</i></span></p>\n        <div class=\"rsl-b-safe\">\n          <p><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"3.5\" y=\"11\" width=\"17\" height=\"10.5\" rx=\"2.2\"/><path d=\"M7.5 11V7.5a4.5 4.5 0 0 1 9 0V11\"/></svg>Pago seguro: pag\u00e1s dentro de Mercado Pago</p>\n          <ul class=\"rsl-logos\"><li><img src=\"https://d26lpennugtm8s.cloudfront.net/assets/common/img/logos/payment/new_logos_payment/mercadopago@2x.png\" alt=\"Mercado Pago\" width=\"39\" height=\"24\" loading=\"lazy\" decoding=\"async\"></li><li><img src=\"https://d26lpennugtm8s.cloudfront.net/assets/common/img/logos/payment/new_logos_payment/visa@2x.png\" alt=\"Visa\" width=\"39\" height=\"24\" loading=\"lazy\" decoding=\"async\"></li><li><img src=\"https://d26lpennugtm8s.cloudfront.net/assets/common/img/logos/payment/new_logos_payment/mastercard@2x.png\" alt=\"Mastercard\" width=\"39\" height=\"24\" loading=\"lazy\" decoding=\"async\"></li><li class=\"rsl-logo-txt\"><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M1 4h14v12H1z\"/><path d=\"M15 8h4.5L23 11.5V16h-8z\"/><circle cx=\"5.5\" cy=\"18.5\" r=\"2.5\"/><circle cx=\"18.5\" cy=\"18.5\" r=\"2.5\"/></svg>Andreani</li></ul>\n          \n        </div>\n      </div>\n    </div>\n  </section>\n\n  <!-- 4 \u00b7 AS\u00cd SALE TU PEDIDO (video) -->\n  <section class=\"rsl-sec rsl-ship\">\n    <div class=\"rsl-wrap\">\n      <header class=\"rsl-head\">\n        <p class=\"rsl-eyebrow\">Env\u00edos a todo el pa\u00eds</p>\n        <h2 class=\"rsl-h2\">As\u00ed sale tu pedido</h2>\n        <p class=\"rsl-lead\">Lo armamos nosotros en el local y lo despachamos por Andreani. Segu\u00eds el env\u00edo desde el celular.</p>\n      </header>\n      <div class=\"rsl-ship-grid\">\n        <div class=\"rsl-vid\">\n            <video muted playsinline loop preload=\"none\" poster=\"https://mgoyhenespe-tech.github.io/ripstyle-landing/media/video-pedido.webp\" data-rsl-mp=\"video-pedido.webp\" data-src=\"https://mgoyhenespe-tech.github.io/ripstyle-landing/media/video-pedido.mp4\" data-rsl-m=\"video-pedido.mp4\" aria-label=\"Video: armando un pedido en el local de RIPSTYLE\"></video>\n            <span class=\"rsl-vid-tag\">Armando un pedido en el local</span>\n            <button type=\"button\" class=\"rsl-vid-play\" aria-label=\"Reproducir video\" hidden><span><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M7 4.5v15l12.5-7.5z\"/></svg></span></button>\n          </div>\n        <ol class=\"rsl-stepsl\">\n          <li><b>Compr\u00e1s online</b><span>Arm\u00e1s tu pack y pag\u00e1s con Mercado Pago, en 3 cuotas sin inter\u00e9s.</span></li>\n          <li><b>Lo preparamos</b><span>Embalamos tu pedido en el local y lo despachamos en unas 72 hs h\u00e1biles desde que se acredita el pago.</span></li>\n          <li><b>Andreani te lo lleva</b><span>A tu casa o a la sucursal que elijas. Te mandamos el c\u00f3digo de seguimiento por mail.</span></li>\n        </ol>\n      </div>\n    </div>\n  </section>\n\n  <!-- 5 \u00b7 CLIENTES (carrusel) -->\n  <section class=\"rsl-sec rsl-paper rsl-cli\">\n    <div class=\"rsl-wrap\">\n      <header class=\"rsl-head\">\n        <p class=\"rsl-eyebrow\">Clientes</p>\n        <h2 class=\"rsl-h2\">Clientes reales</h2>\n        <p class=\"rsl-lead\">Historias que suben los que ya compraron. Desliz\u00e1 para verlas.</p>\n      </header>\n    </div>\n    <div class=\"rsl-car\" data-rsl-car>\n      <ul class=\"rsl-car-track\">\n        <li><div class=\"rsl-cli-card\"><img src=\"https://mgoyhenespe-tech.github.io/ripstyle-landing/media/cliente-1.webp\" data-rsl-m=\"cliente-1.webp\" alt=\"Historia de un cliente con su bolsa de RIPSTYLE\" width=\"720\" height=\"1280\" loading=\"lazy\" decoding=\"async\"></div></li>\n        <li><div class=\"rsl-cli-card\"><img src=\"https://mgoyhenespe-tech.github.io/ripstyle-landing/media/cliente-2.webp\" data-rsl-m=\"cliente-2.webp\" alt=\"Historia de un cliente saliendo del local de RIPSTYLE\" width=\"720\" height=\"1280\" loading=\"lazy\" decoding=\"async\"></div></li>\n        <li><div class=\"rsl-cli-card\"><img src=\"https://mgoyhenespe-tech.github.io/ripstyle-landing/media/cliente-3.webp\" data-rsl-m=\"cliente-3.webp\" alt=\"Cliente con su bolsa de RIPSTYLE dentro del local\" width=\"720\" height=\"1280\" loading=\"lazy\" decoding=\"async\"></div></li>\n        <li><div class=\"rsl-cli-card\"><img src=\"https://mgoyhenespe-tech.github.io/ripstyle-landing/media/cliente-4.webp\" data-rsl-m=\"cliente-4.webp\" alt=\"Bolsa de RIPSTYLE sobre el mostrador del local\" width=\"720\" height=\"1280\" loading=\"lazy\" decoding=\"async\"></div></li>\n        <li><div class=\"rsl-cli-card\"><img src=\"https://mgoyhenespe-tech.github.io/ripstyle-landing/media/cliente-5.webp\" data-rsl-m=\"cliente-5.webp\" alt=\"Bolsa de RIPSTYLE en el local de noche\" width=\"720\" height=\"1280\" loading=\"lazy\" decoding=\"async\"></div></li>\n      </ul>\n      <div class=\"rsl-car-dots\"></div>\n    </div>\n    <div class=\"rsl-wrap\">\n      <div class=\"rsl-cli-foot\">\n        <p>\u00bfYa ten\u00e9s la tuya? Etiquetanos y te subimos.</p>\n        <a class=\"rsl-ig\" href=\"https://instagram.com/ripstyle\" target=\"_blank\" rel=\"noopener\"><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"2.5\" y=\"2.5\" width=\"19\" height=\"19\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M17.4 6.6h.01\"/></svg>@ripstyle</a>\n      </div>\n    </div>\n  </section>\n\n  <!-- 6 \u00b7 COMPR\u00c1 TRANQUILO (local) -->\n  <section class=\"rsl-sec rsl-loc\">\n    <div class=\"rsl-wrap\">\n      <header class=\"rsl-head\">\n        <p class=\"rsl-eyebrow\">Local a la calle \u00b7 Mar del Plata</p>\n        <h2 class=\"rsl-h2\">Compr\u00e1 tranquilo</h2>\n        <p class=\"rsl-lead\">Detr\u00e1s de esta web hay un local de verdad. Estamos en Castelli 1364, Mar del Plata: pod\u00e9s venir, probarte y conocernos.</p>\n      </header>\n    </div>\n    <ul class=\"rsl-loc-media\">\n      <li><div class=\"rsl-vid\">\n            <video muted playsinline loop preload=\"none\" poster=\"https://mgoyhenespe-tech.github.io/ripstyle-landing/media/video-local.webp\" data-rsl-mp=\"video-local.webp\" data-src=\"https://mgoyhenespe-tech.github.io/ripstyle-landing/media/video-local.mp4\" data-rsl-m=\"video-local.mp4\" aria-label=\"Video: recorrida por el local de RIPSTYLE\"></video>\n            <span class=\"rsl-vid-tag\">Recorrida por el local</span>\n            <button type=\"button\" class=\"rsl-vid-play\" aria-label=\"Reproducir video\" hidden><span><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M7 4.5v15l12.5-7.5z\"/></svg></span></button>\n          </div></li>\n      <li><div class=\"rsl-loc-ph\"><img src=\"https://mgoyhenespe-tech.github.io/ripstyle-landing/media/local-1.webp\" data-rsl-m=\"local-1.webp\" alt=\"Interior del local de RIPSTYLE con el logo de la marca\" width=\"780\" height=\"1040\" loading=\"lazy\" decoding=\"async\"></div></li>\n      <li><div class=\"rsl-loc-ph\"><img src=\"https://mgoyhenespe-tech.github.io/ripstyle-landing/media/local-2.webp\" data-rsl-m=\"local-2.webp\" alt=\"Percheros con buzos y mochilas en el local de RIPSTYLE\" width=\"780\" height=\"1040\" loading=\"lazy\" decoding=\"async\"></div></li>\n      <li><div class=\"rsl-loc-ph\"><img src=\"https://mgoyhenespe-tech.github.io/ripstyle-landing/media/local-3.webp\" data-rsl-m=\"local-3.webp\" alt=\"Sweaters, jeans y zapatillas en el local de RIPSTYLE\" width=\"780\" height=\"1040\" loading=\"lazy\" decoding=\"async\"></div></li>\n    </ul>\n    <div class=\"rsl-wrap\">\n      <div class=\"rsl-since\"><b>1996</b><span>Marca marplatense con local propio desde 1996. Hoy tambi\u00e9n te lo mandamos a tu casa.</span></div>\n      <ul class=\"rsl-loc-info\">\n        <li><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M20.5 10c0 6.5-8.5 12.5-8.5 12.5S3.5 16.5 3.5 10a8.5 8.5 0 0 1 17 0z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/></svg><div><a href=\"https://www.google.com/maps/search/?api=1&query=Ripstyle+Castelli+1364+Mar+del+Plata\" target=\"_blank\" rel=\"noopener\">Castelli 1364, Mar del Plata</a><small>C\u00f3mo llegar</small></div></li>\n        <li><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3.5 20.5l1.5-5A8.4 8.4 0 1 1 21 11.5z\"/></svg><div><a href=\"https://wa.me/542236979780\" target=\"_blank\" rel=\"noopener\">223 697-9780</a><small>Escribinos por WhatsApp</small></div></li>\n        <li><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M6 2.5 3.5 6v14a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V6L18 2.5z\"/><path d=\"M3.5 6h17M16 10a4 4 0 0 1-8 0\"/></svg><div>Retiro por el local<small>Si est\u00e1s en Mar del Plata, lo pas\u00e1s a buscar</small></div></li>\n      </ul>\n    </div>\n  </section>\n\n  <!-- 7 \u00b7 TABLA DE TALLES -->\n  <section class=\"rsl-sec rsl-paper rsl-anchor\" id=\"rsl-talles\">\n    <div class=\"rsl-wrap\">\n      <header class=\"rsl-head\">\n        <p class=\"rsl-eyebrow\">Gu\u00eda de talles</p>\n        <h2 class=\"rsl-h2\">Encontr\u00e1 tu talle</h2>\n        <p class=\"rsl-lead\">Medidas reales de la remera Basic lisa. Del S al XXXL.</p>\n      </header>\n      <div class=\"rsl-size-grid\">\n        <div class=\"rsl-card rsl-size-card\">\n          <div class=\"rsl-size-fig\">\n            <svg viewBox=\"0 0 120 112\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\">\n              <path d=\"M44 8 10 24l10 22 12-7v61a4 4 0 0 0 4 4h48a4 4 0 0 0 4-4V39l12 7 10-22L76 8c-4 8-10 12-16 12S48 16 44 8Z\" fill=\"#fff\" stroke=\"#0b0b0b\" stroke-width=\"1.6\"/>\n              <path d=\"M34 52h52\" stroke=\"#664d3a\" stroke-width=\"1.6\" stroke-dasharray=\"3 3.5\"/>\n              <path d=\"M60 23v79\" stroke=\"#664d3a\" stroke-width=\"1.6\" stroke-dasharray=\"3 3.5\"/>\n              <path d=\"M40 4.5 8 19.5\" stroke=\"#664d3a\" stroke-width=\"1.6\" stroke-dasharray=\"3 3.5\"/>\n              <g fill=\"#0b0b0b\" stroke=\"none\"><circle cx=\"46\" cy=\"52\" r=\"7\"/><circle cx=\"60\" cy=\"78\" r=\"7\"/><circle cx=\"19\" cy=\"9\" r=\"7\"/></g>\n              <g fill=\"#fff\" stroke=\"none\" font-family=\"Arial,sans-serif\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\"><text x=\"46\" y=\"55.2\">A</text><text x=\"60\" y=\"81.2\">B</text><text x=\"19\" y=\"12.2\">C</text></g>\n            </svg>\n            <ul>\n              <li><b>A</b>Ancho de pecho, de axila a axila</li>\n              <li><b>B</b>Largo, del hombro al ruedo</li>\n              <li><b>C</b>Manga, del hombro al pu\u00f1o</li>\n            </ul>\n          </div>\n          <div class=\"rsl-tbl-x\">\n            <table class=\"rsl-tbl\">\n              <thead><tr><th scope=\"col\">Talle</th><th scope=\"col\">Tu pecho<small>contorno</small></th><th scope=\"col\">A<small>ancho</small></th><th scope=\"col\">B<small>largo</small></th><th scope=\"col\">C<small>manga</small></th></tr></thead>\n              <tbody>\n                <tr><th scope=\"row\">S</th><td>93\u201396</td><td><b>54</b></td><td>73</td><td>24,5</td></tr>\n                <tr><th scope=\"row\">M</th><td>97\u2013100</td><td><b>56</b></td><td>75</td><td>25</td></tr>\n                <tr><th scope=\"row\">L</th><td>101\u2013104</td><td><b>58</b></td><td>77</td><td>25,5</td></tr>\n                <tr><th scope=\"row\">XL</th><td>105\u2013110</td><td><b>60</b></td><td>79</td><td>26</td></tr>\n                <tr><th scope=\"row\">XXL</th><td>111\u2013116</td><td><b>62</b></td><td>81</td><td>26,5</td></tr>\n                <tr><th scope=\"row\">XXXL</th><td>117\u2013122</td><td><b>64</b></td><td>83</td><td>27</td></tr>\n              </tbody>\n            </table>\n          </div>\n          <details class=\"rsl-more\">\n            <summary>Ver todas las medidas <svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"m6 9 6 6 6-6\"/></svg></summary>\n            <div class=\"rsl-tbl-x\">\n              <table class=\"rsl-tbl rsl-tbl-full\">\n                <thead><tr><th scope=\"col\"><span hidden>Medida</span></th><th scope=\"col\">S</th><th scope=\"col\">M</th><th scope=\"col\">L</th><th scope=\"col\">XL</th><th scope=\"col\">XXL</th><th scope=\"col\">XXXL</th></tr></thead>\n                <tbody>\n                  <tr><th scope=\"row\">Pecho</th><td>54</td><td>56</td><td>58</td><td>60</td><td>62</td><td>64</td></tr>\n                  <tr><th scope=\"row\">Ruedo</th><td>54</td><td>56</td><td>58</td><td>60</td><td>62</td><td>64</td></tr>\n                  <tr><th scope=\"row\">Largo delantero</th><td>73</td><td>75</td><td>77</td><td>79</td><td>81</td><td>83</td></tr>\n                  <tr><th scope=\"row\">Largo de manga</th><td>24,5</td><td>25</td><td>25,5</td><td>26</td><td>26,5</td><td>27</td></tr>\n                  <tr><th scope=\"row\">Sisa</th><td>25,5</td><td>26</td><td>26,5</td><td>27</td><td>27,5</td><td>28</td></tr>\n                  <tr><th scope=\"row\">Ancho de hombro</th><td>13,5</td><td>14</td><td>14,5</td><td>15</td><td>15,5</td><td>16</td></tr>\n                  <tr><th scope=\"row\">Ancho de cuello</th><td>20</td><td>20,5</td><td>21</td><td>21,5</td><td>22</td><td>22,5</td></tr>\n                  <tr><th scope=\"row\">Bajada de cuello</th><td>8</td><td>8,5</td><td>9</td><td>9,5</td><td>10</td><td>10,5</td></tr>\n                </tbody>\n              </table>\n            </div>\n          </details>\n          <p class=\"rsl-note\">Medidas en cent\u00edmetros, con la prenda apoyada plana. Son orientativas: tolerancia \u00b15%. \u201cTu pecho\u201d es el contorno de tu cuerpo.</p>\n        </div>\n        <div class=\"rsl-tip\"><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M3 17 17 3l4 4L7 21z\"/><path d=\"m7.5 12.5 2 2M10.5 9.5l2 2M13.5 6.5l2 2\"/></svg><p><b>\u00bfDud\u00e1s entre dos talles?</b> Agarr\u00e1 una remera que te quede bien, apoyala estirada y med\u00ed el ancho de pecho, de axila a axila. Comparalo con la columna A. Y si segu\u00eds con dudas, <a href=\"https://wa.me/542236979780\" target=\"_blank\" rel=\"noopener\">escribinos por WhatsApp</a>.</p></div>\n      </div>\n    </div>\n  </section>\n\n  <!-- 8 \u00b7 PAGO Y ENV\u00cdO -->\n  <section class=\"rsl-sec rsl-pay\">\n    <div class=\"rsl-wrap\">\n      <header class=\"rsl-head\">\n        <p class=\"rsl-eyebrow\">Pago y env\u00edo</p>\n        <h2 class=\"rsl-h2\">Pag\u00e1s seguro, recib\u00eds en tu casa</h2>\n      </header>\n      <ul class=\"rsl-pay-list\">\n        <li class=\"rsl-pay-item\"><div class=\"rsl-pay-ic\"><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"1.5\" y=\"4.5\" width=\"21\" height=\"15\" rx=\"2.5\"/><path d=\"M1.5 10h21M5.5 15h4\"/></svg></div><div><b>3 cuotas sin inter\u00e9s</b><span>3 pagos de <span data-rsl-p=\"cuota\">$19.450</span> con tarjeta de cr\u00e9dito. Tambi\u00e9n pod\u00e9s pagar con d\u00e9bito o dinero en cuenta.</span></div></li>\n        <li class=\"rsl-pay-item\"><div class=\"rsl-pay-ic\"><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M1 4h14v12H1z\"/><path d=\"M15 8h4.5L23 11.5V16h-8z\"/><circle cx=\"5.5\" cy=\"18.5\" r=\"2.5\"/><circle cx=\"18.5\" cy=\"18.5\" r=\"2.5\"/></svg></div><div><b>Env\u00edo gratis</b><span>Llega a todo el pa\u00eds por Andreani, a domicilio o a la sucursal que elijas.</span></div></li>\n        <li class=\"rsl-pay-item\"><div class=\"rsl-pay-ic\"><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"3.5\" y=\"11\" width=\"17\" height=\"10.5\" rx=\"2.2\"/><path d=\"M7.5 11V7.5a4.5 4.5 0 0 1 9 0V11\"/></svg></div><div><b>Pag\u00e1s en Mercado Pago</b><span>El pago se hace dentro de Mercado Pago. Tus datos viajan cifrados y nosotros nunca vemos tu tarjeta.</span></div></li>\n        <li class=\"rsl-pay-item\"><div class=\"rsl-pay-ic\"><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"m17 2.5 4 4-4 4\"/><path d=\"M3 11.5v-1a4 4 0 0 1 4-4h14M7 21.5l-4-4 4-4\"/><path d=\"M21 12.5v1a4 4 0 0 1-4 4H3\"/></svg></div><div><b>Cambio de talle</b><span>Si no te qued\u00f3, ten\u00e9s 7 d\u00edas desde que lo recib\u00eds para cambiarlo.</span></div></li>\n      </ul>\n      <div class=\"rsl-seal\">\n        <p class=\"rsl-seal-t\"><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 22s8-3.8 8-10V5.2L12 2 4 5.2V12c0 6.2 8 10 8 10z\"/><path d=\"m8.8 12 2.3 2.3 4.2-4.6\"/></svg>Pago 100% seguro</p>\n        <p class=\"rsl-seal-d\">Pag\u00e1s dentro de Mercado Pago \u00b7 Env\u00edo por Andreani con seguimiento</p>\n        <ul class=\"rsl-logos\"><li><img src=\"https://d26lpennugtm8s.cloudfront.net/assets/common/img/logos/payment/new_logos_payment/mercadopago@2x.png\" alt=\"Mercado Pago\" width=\"55\" height=\"34\" loading=\"lazy\" decoding=\"async\"></li><li><img src=\"https://d26lpennugtm8s.cloudfront.net/assets/common/img/logos/payment/new_logos_payment/visa@2x.png\" alt=\"Visa\" width=\"55\" height=\"34\" loading=\"lazy\" decoding=\"async\"></li><li><img src=\"https://d26lpennugtm8s.cloudfront.net/assets/common/img/logos/payment/new_logos_payment/mastercard@2x.png\" alt=\"Mastercard\" width=\"55\" height=\"34\" loading=\"lazy\" decoding=\"async\"></li><li><img src=\"https://d26lpennugtm8s.cloudfront.net/assets/common/img/logos/payment/new_logos_payment/amex@2x.png\" alt=\"American Express\" width=\"55\" height=\"34\" loading=\"lazy\" decoding=\"async\"></li><li><img src=\"https://d26lpennugtm8s.cloudfront.net/assets/common/img/logos/payment/new_logos_payment/ar/tarjeta-naranja@2x.png\" alt=\"Naranja X\" width=\"55\" height=\"34\" loading=\"lazy\" decoding=\"async\"></li><li class=\"rsl-logo-txt\"><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M1 4h14v12H1z\"/><path d=\"M15 8h4.5L23 11.5V16h-8z\"/><circle cx=\"5.5\" cy=\"18.5\" r=\"2.5\"/><circle cx=\"18.5\" cy=\"18.5\" r=\"2.5\"/></svg>Andreani</li></ul>\n        \n      </div>\n    </div>\n  </section>\n\n  <!-- 9 \u00b7 PREGUNTAS -->\n  <section class=\"rsl-sec rsl-paper\">\n    <div class=\"rsl-wrap rsl-narrow\">\n      <header class=\"rsl-head\">\n        <p class=\"rsl-eyebrow\">Antes de comprar</p>\n        <h2 class=\"rsl-h2\">Preguntas frecuentes</h2>\n      </header>\n      <div class=\"rsl-faq\">\n        <details><summary>\u00bfPuedo elegir colores y talles distintos? <svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"m6 9 6 6 6-6\"/></svg></summary><p>S\u00ed. Las 3 remeras pueden ser del mismo color o de colores distintos, y tambi\u00e9n pod\u00e9s elegir un talle diferente para cada una. Lo arm\u00e1s en el paso \u201cArm\u00e1 tu pack\u201d.</p></details>\n        <details><summary>\u00bfEl precio es por las 3 remeras? <svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"m6 9 6 6 6-6\"/></svg></summary><p>S\u00ed. Cada remera sale <span data-rsl-p=\"unidad\">$19.450</span>, as\u00ed que las 3 te quedan en <span data-rsl-p=\"pack\">$58.350</span> en vez de <span data-rsl-p=\"full\">$87.525</span>. Cuando las agreg\u00e1s, el carrito muestra ese total.</p></details>\n        <details><summary>\u00bfQu\u00e9 talle me conviene? <svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"m6 9 6 6 6-6\"/></svg></summary><p>El calce es regular: ni ajustado ni oversize. En la <a href=\"#rsl-talles\" data-rsl-go=\"rsl-talles\">gu\u00eda de talles</a> ten\u00e9s las medidas reales de la remera. Si dud\u00e1s entre dos, <a href=\"https://wa.me/542236979780\" target=\"_blank\" rel=\"noopener\">escribinos por WhatsApp</a> y te ayudamos.</p></details>\n        <details><summary>\u00bfCu\u00e1nto tarda en llegar? <svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"m6 9 6 6 6-6\"/></svg></summary><p>Despachamos en unas 72 hs h\u00e1biles desde que se acredita el pago. Despu\u00e9s depende de Andreani y de tu zona. Te mandamos el c\u00f3digo de seguimiento por mail.</p></details>\n        <details><summary>\u00bfC\u00f3mo pago? <svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"m6 9 6 6 6-6\"/></svg></summary><p>Dentro de Mercado Pago: con tarjeta de cr\u00e9dito en 3 cuotas sin inter\u00e9s, con d\u00e9bito o con dinero en cuenta.</p></details>\n        <details><summary>\u00bfPuedo retirar por el local? <svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"m6 9 6 6 6-6\"/></svg></summary><p>S\u00ed. Eleg\u00eds retiro en el local al finalizar la compra y te avisamos por mail cuando est\u00e1 listo. Estamos en Castelli 1364, Mar del Plata.</p></details>\n        <details><summary>\u00bfY si no me queda bien? <svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"m6 9 6 6 6-6\"/></svg></summary><p>Ten\u00e9s 7 d\u00edas desde que recib\u00eds el pedido para cambiarlo. La prenda tiene que estar sin uso y con su etiqueta. <a href=\"/politica-de-cambios/\">Ver pol\u00edtica de cambios</a>.</p></details>\n      </div>\n    </div>\n  </section>\n\n  <!-- 10 \u00b7 CIERRE -->\n  <section class=\"rsl-dark rsl-end\">\n    <div class=\"rsl-wrap rsl-narrow\">\n      <h2 class=\"rsl-h2\">3 remeras<br><em>por <span data-rsl-p=\"pack\">$58.350</span></em></h2>\n      <p class=\"rsl-end-p\">100% algod\u00f3n, 3 cuotas sin inter\u00e9s y env\u00edo gratis a todo el pa\u00eds.</p>\n      <a class=\"rsl-btn rsl-btn-inv\" href=\"#rsl-armar\" data-rsl-go=\"rsl-armar\">Armar mi pack <svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4 12h15M13 6l6 6-6 6\"/></svg></a>\n      <p class=\"rsl-legal\">Precio por remera: <span data-rsl-p=\"unidad\">$19.450</span>. El pack son 3 remeras. Cuotas sin inter\u00e9s sujetas a la tarjeta y al banco emisor. Stock sujeto a disponibilidad.</p>\n    </div>\n  </section>\n\n  <!-- BARRA FIJA DE COMPRA -->\n  <div class=\"rsl-sticky\" data-rsl-sticky hidden>\n    <div class=\"rsl-sticky-l\"><small>Pack x3 \u00b7 <span data-rsl-p=\"unidad\">$19.450</span> c/u</small><b data-rsl-p=\"pack\">$58.350</b><s data-rsl-p=\"full\">$87.525</s></div>\n    <a class=\"rsl-btn\" href=\"#rsl-armar\" data-rsl-go=\"rsl-armar\">Armar mi pack</a>\n  </div>\n\n  <!-- HOJA: GU\u00cdA DE TALLES -->\n  <div class=\"rsl-sheet\" data-rsl-sheet hidden role=\"dialog\" aria-modal=\"true\" aria-label=\"Gu\u00eda de talles\">\n    <div class=\"rsl-sheet-bd\" data-rsl-close></div>\n    <div class=\"rsl-sheet-box\">\n      <div class=\"rsl-sheet-h\"><b>Gu\u00eda de talles</b><button type=\"button\" class=\"rsl-x\" data-rsl-close aria-label=\"Cerrar\"><svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M18 6 6 18M6 6l12 12\"/></svg></button></div>\n      <div class=\"rsl-size-fig\">\n            <svg viewBox=\"0 0 120 112\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\">\n              <path d=\"M44 8 10 24l10 22 12-7v61a4 4 0 0 0 4 4h48a4 4 0 0 0 4-4V39l12 7 10-22L76 8c-4 8-10 12-16 12S48 16 44 8Z\" fill=\"#fff\" stroke=\"#0b0b0b\" stroke-width=\"1.6\"/>\n              <path d=\"M34 52h52\" stroke=\"#664d3a\" stroke-width=\"1.6\" stroke-dasharray=\"3 3.5\"/>\n              <path d=\"M60 23v79\" stroke=\"#664d3a\" stroke-width=\"1.6\" stroke-dasharray=\"3 3.5\"/>\n              <path d=\"M40 4.5 8 19.5\" stroke=\"#664d3a\" stroke-width=\"1.6\" stroke-dasharray=\"3 3.5\"/>\n              <g fill=\"#0b0b0b\" stroke=\"none\"><circle cx=\"46\" cy=\"52\" r=\"7\"/><circle cx=\"60\" cy=\"78\" r=\"7\"/><circle cx=\"19\" cy=\"9\" r=\"7\"/></g>\n              <g fill=\"#fff\" stroke=\"none\" font-family=\"Arial,sans-serif\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\"><text x=\"46\" y=\"55.2\">A</text><text x=\"60\" y=\"81.2\">B</text><text x=\"19\" y=\"12.2\">C</text></g>\n            </svg>\n            <ul>\n              <li><b>A</b>Ancho de pecho, de axila a axila</li>\n              <li><b>B</b>Largo, del hombro al ruedo</li>\n              <li><b>C</b>Manga, del hombro al pu\u00f1o</li>\n            </ul>\n          </div>\n          <div class=\"rsl-tbl-x\">\n            <table class=\"rsl-tbl\">\n              <thead><tr><th scope=\"col\">Talle</th><th scope=\"col\">Tu pecho<small>contorno</small></th><th scope=\"col\">A<small>ancho</small></th><th scope=\"col\">B<small>largo</small></th><th scope=\"col\">C<small>manga</small></th></tr></thead>\n              <tbody>\n                <tr><th scope=\"row\">S</th><td>93\u201396</td><td><b>54</b></td><td>73</td><td>24,5</td></tr>\n                <tr><th scope=\"row\">M</th><td>97\u2013100</td><td><b>56</b></td><td>75</td><td>25</td></tr>\n                <tr><th scope=\"row\">L</th><td>101\u2013104</td><td><b>58</b></td><td>77</td><td>25,5</td></tr>\n                <tr><th scope=\"row\">XL</th><td>105\u2013110</td><td><b>60</b></td><td>79</td><td>26</td></tr>\n                <tr><th scope=\"row\">XXL</th><td>111\u2013116</td><td><b>62</b></td><td>81</td><td>26,5</td></tr>\n                <tr><th scope=\"row\">XXXL</th><td>117\u2013122</td><td><b>64</b></td><td>83</td><td>27</td></tr>\n              </tbody>\n            </table>\n          </div>\n          <details class=\"rsl-more\">\n            <summary>Ver todas las medidas <svg class=\"rsl-i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"m6 9 6 6 6-6\"/></svg></summary>\n            <div class=\"rsl-tbl-x\">\n              <table class=\"rsl-tbl rsl-tbl-full\">\n                <thead><tr><th scope=\"col\"><span hidden>Medida</span></th><th scope=\"col\">S</th><th scope=\"col\">M</th><th scope=\"col\">L</th><th scope=\"col\">XL</th><th scope=\"col\">XXL</th><th scope=\"col\">XXXL</th></tr></thead>\n                <tbody>\n                  <tr><th scope=\"row\">Pecho</th><td>54</td><td>56</td><td>58</td><td>60</td><td>62</td><td>64</td></tr>\n                  <tr><th scope=\"row\">Ruedo</th><td>54</td><td>56</td><td>58</td><td>60</td><td>62</td><td>64</td></tr>\n                  <tr><th scope=\"row\">Largo delantero</th><td>73</td><td>75</td><td>77</td><td>79</td><td>81</td><td>83</td></tr>\n                  <tr><th scope=\"row\">Largo de manga</th><td>24,5</td><td>25</td><td>25,5</td><td>26</td><td>26,5</td><td>27</td></tr>\n                  <tr><th scope=\"row\">Sisa</th><td>25,5</td><td>26</td><td>26,5</td><td>27</td><td>27,5</td><td>28</td></tr>\n                  <tr><th scope=\"row\">Ancho de hombro</th><td>13,5</td><td>14</td><td>14,5</td><td>15</td><td>15,5</td><td>16</td></tr>\n                  <tr><th scope=\"row\">Ancho de cuello</th><td>20</td><td>20,5</td><td>21</td><td>21,5</td><td>22</td><td>22,5</td></tr>\n                  <tr><th scope=\"row\">Bajada de cuello</th><td>8</td><td>8,5</td><td>9</td><td>9,5</td><td>10</td><td>10,5</td></tr>\n                </tbody>\n              </table>\n            </div>\n          </details>\n          <p class=\"rsl-note\">Medidas en cent\u00edmetros, con la prenda apoyada plana. Son orientativas: tolerancia \u00b15%. \u201cTu pecho\u201d es el contorno de tu cuerpo.</p>\n    </div>\n  </div>\n\n</div>";
  var EXT = window.RSL_CONFIG || {};
  function esLaFicha() {
    try { if (window.LS && window.LS.product && String(window.LS.product.id) === '382519595') { return true; } } catch (e) {}
    if (document.querySelector('[data-store="product-form-382519595"]')) { return true; }
    return location.pathname.replace(/\/+$/, '') === "/productos/pack-x3-remeras-copia-111w0";
  }
  function start() {
    if (document.getElementById('rsl')) { return; }
    if (EXT.soloEnProducto !== false && !esLaFicha()) { return; }
    var st = document.createElement('style');
    st.id = 'rsl-css';
    st.appendChild(document.createTextNode(CSS));
    document.head.appendChild(st);
    var box = document.createElement('div');
    box.innerHTML = HTML;
    document.body.appendChild(box.firstElementChild);
/* RIPSTYLE \u00b7 LANDING PACK X3 \u2014 logica (ES5, sin dependencias) */
(function () {
  'use strict';

  /* ====================== CONFIGURACION ======================
     Todo lo que se puede tocar esta aca. Tambien se puede pisar desde afuera
     definiendo window.RSL_CONFIG = { ... } ANTES de este bloque.            */
  var CFG = {
    productoId: 382519595,              // ID del producto en Tiendanube
    productoUrl: "/productos/pack-x3-remeras-copia-111w0/",  // direccion de la ficha del producto
    carritoUrl: "/comprar/",            // direccion del carrito de la tienda
    modo: "reemplazar",                 // "reemplazar": la landing ocupa el lugar de la ficha | "debajo": se suma debajo | "aca": queda donde se pego el codigo
    soloEnProducto: true,               // true: solo se muestra en la pagina de este producto
    selectorFicha: '#single-product, [data-store="product-detail"], .js-product-container',
    precioUnidad: 19450,                // precio de UNA remera (si cambia en la tienda, se actualiza solo)
    precioLista: 29175,                 // precio tachado de UNA remera (se relee de la tienda)
    llevas: 3,
    pagas: 3,
    cuotas: 3,
    opcionTalle: 0,                     // posicion de la variante "Talle" en el producto (0 = primera)
    opcionColor: 1,                     // posicion de la variante "Color"
    talles: ["S","M","L","XL","XXL","XXXL"],
    colores: [{"n":"Negro","h":"#151515"},{"n":"Blanco","h":"#ffffff"},{"n":"Beige","h":"#e9e0cf"},{"n":"Gris","h":"#8f8f8f"},{"n":"Marr\u00f3n","h":"#b5814f"}],
    mediaBase: "https://mgoyhenespe-tech.github.io/ripstyle-landing/media/",  // carpeta publica con las fotos y videos
    media: {},                          // opcional: "archivo": "https://otra-direccion" para pisar uno solo
    fuentesUrl: "https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;700&family=Sofia+Sans+Extra+Condensed:wght@400;700&display=swap"
  };
  /* =========================================================== */

  var EXT = window.RSL_CONFIG || {};
  var k;
  for (k in EXT) { if (Object.prototype.hasOwnProperty.call(EXT, k)) { CFG[k] = EXT[k]; } }

  var root = document.getElementById('rsl');
  if (!root || root.getAttribute('data-rsl-listo')) { return; }
  root.setAttribute('data-rsl-listo', '1');

  var docEl = document.documentElement;
  var N = CFG.llevas;
  var VARIANTS = null;          /* variantes reales de la tienda (stock en vivo) */
  var SIZES = CFG.talles.slice();
  var COLORS = CFG.colores.slice();
  var S = { multi: false, size: null, slots: [], busy: false, done: false };
  var i;
  for (i = 0; i < N; i++) { S.slots.push({ color: null, size: null, picked: false, added: false }); }

  /* ---------- utilidades ---------- */
  function $(sel, ctx) { return (ctx || root).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || root).querySelectorAll(sel)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function norm(s) { return String(s == null ? '' : s).toLowerCase().replace(/[\u00e1\u00e0\u00e4]/g, 'a').replace(/[\u00e9\u00e8\u00eb]/g, 'e').replace(/[\u00ed\u00ec\u00ef]/g, 'i').replace(/[\u00f3\u00f2\u00f6]/g, 'o').replace(/[\u00fa\u00f9\u00fc]/g, 'u').replace(/\s+/g, ' ').replace(/^ | $/g, ''); }
  function money(n) { return '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function closest(el, sel) {
    while (el && el !== root && el.nodeType === 1) {
      if ((el.matches || el.msMatchesSelector || el.webkitMatchesSelector).call(el, sel)) { return el; }
      el = el.parentNode;
    }
    return null;
  }
  function ready(fn) {
    if (document.readyState !== 'loading') { fn(); } else { document.addEventListener('DOMContentLoaded', fn); }
  }
  function colorHex(name) {
    var n = norm(name), j;
    for (j = 0; j < CFG.colores.length; j++) { if (norm(CFG.colores[j].n) === n) { return CFG.colores[j].h; } }
    return '#bdbdbd';
  }

  /* ---------- precios (se actualizan solos si cambia el precio en la tienda) ---------- */
  function prices(unit) {
    var pack = unit * CFG.pagas, full = Math.max(+CFG.precioLista || 0, unit) * CFG.llevas;
    return { unidad: unit, pack: pack, full: full, ahorro: full - pack, cu: pack / CFG.llevas, cuota: pack / CFG.cuotas };
  }
  function paintPrices(unit) {
    var p = prices(unit);
    $all('[data-rsl-p]').forEach(function (el) {
      var key = el.getAttribute('data-rsl-p');
      if (p[key] != null) { el.textContent = money(p[key]); }
    });
  }

  /* ---------- montaje en la pagina de la tienda ---------- */
  function path(u) { return String(u || '').replace(/^https?:\/\/[^\/]+/, '').replace(/[?#].*$/, '').replace(/\/+$/, ''); }
  function onProductPage() {
    try {
      if (window.LS && window.LS.product && String(window.LS.product.id) === String(CFG.productoId)) { return true; }
    } catch (e) {}
    if (document.querySelector('[data-store="product-form-' + CFG.productoId + '"]')) { return true; }
    var want = path(CFG.productoUrl);
    return !!want && path(location.pathname) === want;
  }
  function mount() {
    var isProd = onProductPage();
    if (CFG.soloEnProducto && !isProd) {
      if (root.parentNode) { root.parentNode.removeChild(root); }
      return false;
    }
    var ficha = null;
    try { ficha = document.querySelector(CFG.selectorFicha); } catch (e) {}
    if (ficha && root.contains(ficha)) { ficha = null; }
    if (isProd && ficha && CFG.modo !== 'aca') {
      if (CFG.modo === 'debajo') {
        ficha.parentNode.insertBefore(root, ficha.nextSibling);
      } else {
        ficha.parentNode.insertBefore(root, ficha);
        ficha.setAttribute('data-rsl-oculto', '');
      }
    }
    root.removeAttribute('hidden');
    docEl.className += ' rsl-on';
    return true;
  }

  /* ---------- medios: permite cambiar la carpeta o cada archivo sin tocar el HTML ---------- */
  function mediaUrl(file) {
    if (CFG.media && CFG.media[file]) { return CFG.media[file]; }
    return (CFG.mediaBase || '') + file;
  }
  function applyMedia() {
    if (EXT.mediaBase == null && !EXT.media) { return; }
    $all('[data-rsl-m]').forEach(function (el) {
      var u = mediaUrl(el.getAttribute('data-rsl-m'));
      if (el.tagName === 'VIDEO') { el.setAttribute('data-src', u); } else { el.setAttribute('src', u); }
    });
    $all('[data-rsl-mp]').forEach(function (el) { el.setAttribute('poster', mediaUrl(el.getAttribute('data-rsl-mp'))); });
  }

  /* ---------- tipografia de la marca (si el tema no la trae) ---------- */
  function ensureFonts() {
    if (!CFG.fuentesUrl) { return; }
    if (document.querySelector('link[href*="Sofia+Sans+Extra+Condensed"],link[href*="Sofia%20Sans%20Extra%20Condensed"]')) { return; }
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = CFG.fuentesUrl;
    document.head.appendChild(l);
  }

  /* ---------- variantes y stock en vivo ---------- */
  function extractArray(text, marker) {
    var at = text.search(marker);
    if (at < 0) { return null; }
    var start = text.indexOf('[', at);
    if (start < 0) { return null; }
    var depth = 0, inStr = false, escp = false, c, p;
    for (p = start; p < text.length; p++) {
      c = text.charAt(p);
      if (inStr) {
        if (escp) { escp = false; } else if (c === '\\') { escp = true; } else if (c === '"') { inStr = false; }
      } else if (c === '"') { inStr = true; }
      else if (c === '[') { depth++; }
      else if (c === ']') { depth--; if (depth === 0) { try { return JSON.parse(text.slice(start, p + 1)); } catch (e) { return null; } } }
    }
    return null;
  }
  function loadVariants(cb) {
    try {
      var LS = window.LS;
      if (LS && LS.variants && LS.variants.length && LS.product && String(LS.product.id) === String(CFG.productoId)) { return cb(LS.variants); }
    } catch (e) {}
    if (!window.fetch) { return cb(null); }
    window.fetch(CFG.productoUrl, { credentials: 'same-origin' })
      .then(function (r) { return r.ok ? r.text() : ''; })
      .then(function (t) { cb(t ? extractArray(t, /LS\.variants\s*=/) : null); })
      ['catch'](function () { cb(null); });
  }
  function useVariants(list) {
    if (!list || !list.length) { return; }
    var mine = [], sz = [], co = [], seenS = {}, seenC = {}, j, v, a, b;
    for (j = 0; j < list.length; j++) {
      v = list[j];
      if (v.product_id != null && String(v.product_id) !== String(CFG.productoId)) { continue; }
      a = v['option' + CFG.opcionTalle]; b = v['option' + CFG.opcionColor];
      if (a == null || b == null) { continue; }
      mine.push(v);
      if (!seenS[norm(a)]) { seenS[norm(a)] = 1; sz.push(a); }
      if (!seenC[norm(b)]) { seenC[norm(b)] = 1; co.push(b); }
    }
    if (!mine.length) { return; }
    VARIANTS = mine;
    SIZES = sz;
    /* respeta el orden lindo de la config y suma colores nuevos al final */
    var ordered = [];
    CFG.colores.forEach(function (c) { if (seenC[norm(c.n)]) { ordered.push({ n: realName(co, c.n), h: c.h }); } });
    co.forEach(function (name) {
      var found = false;
      ordered.forEach(function (o) { if (norm(o.n) === norm(name)) { found = true; } });
      if (!found) { ordered.push({ n: name, h: colorHex(name) }); }
    });
    COLORS = ordered;
    /* precio y precio tachado reales de la tienda */
    var lista = +mine[0].compare_at_price_number || 0;
    if ((mine[0].price_number && +mine[0].price_number !== +CFG.precioUnidad) || lista !== +(CFG.precioLista || 0)) {
      if (mine[0].price_number) { CFG.precioUnidad = +mine[0].price_number; }
      CFG.precioLista = lista;
      paintPrices(CFG.precioUnidad);
    }
  }
  function realName(list, name) {
    var j;
    for (j = 0; j < list.length; j++) { if (norm(list[j]) === norm(name)) { return list[j]; } }
    return name;
  }
  function findVariant(size, color) {
    if (!VARIANTS) { return null; }
    var j, v;
    for (j = 0; j < VARIANTS.length; j++) {
      v = VARIANTS[j];
      if (norm(v['option' + CFG.opcionTalle]) === norm(size) && norm(v['option' + CFG.opcionColor]) === norm(color)) { return v; }
    }
    return null;
  }
  function stockOf(size, color) {
    if (!VARIANTS) { return 99; }                       /* sin datos: no bloqueamos, valida el carrito */
    var v = findVariant(size, color);
    if (!v || v.available === false) { return 0; }
    if (v.stock === null || v.stock === undefined || v.stock === '') { return 99; }
    return Math.max(0, +v.stock || 0);
  }

  /* ---------- estado del pack ---------- */
  function slotSize(idx) { return S.multi ? S.slots[idx].size : S.size; }
  function usedByOthers(idx, size, color) {
    var n = 0, j;
    for (j = 0; j < S.slots.length; j++) {
      if (j !== idx && S.slots[j].color && norm(S.slots[j].color) === norm(color) && slotSize(j) && norm(slotSize(j)) === norm(size)) { n++; }
    }
    return n;
  }
  function canPick(idx, size, color) {
    if (!size) {
      var j;
      for (j = 0; j < SIZES.length; j++) { if (stockOf(SIZES[j], color) > 0) { return true; } }
      return false;
    }
    return stockOf(size, color) - usedByOthers(idx, size, color) > 0;
  }
  function sizeTotal(size) {
    var t = 0, j;
    for (j = 0; j < COLORS.length; j++) { t += stockOf(size, COLORS[j].n); }
    return t;
  }
  function pending() { return S.slots.filter(function (s) { return !s.added; }).length; }
  function sizeOkGlobal(size) { return sizeTotal(size) >= pending(); }
  function sizeOkSlot(idx, size) {
    var j;
    for (j = 0; j < COLORS.length; j++) { if (stockOf(size, COLORS[j].n) - usedByOthers(idx, size, COLORS[j].n) > 0) { return true; } }
    return false;
  }
  function anyStock() {
    var j, t = 0;
    for (j = 0; j < SIZES.length; j++) { t += sizeTotal(SIZES[j]); }
    return t >= pending();
  }
  /* Revisa las elecciones contra el stock y completa los colores que falten. Devuelve los cambios. */
  function reconcile() {
    var taken = {}, changes = [], j, sl, size, key, c, pick, before = [];
    function tk(sz, col) { return norm(sz) + '|' + norm(col); }
    for (j = 0; j < S.slots.length; j++) {
      sl = S.slots[j]; size = slotSize(j); before[j] = sl.color;
      if (sl.added) {                                   /* ya esta en el carrito: cuenta como usada */
        if (sl.color && size) { key = tk(size, sl.color); taken[key] = (taken[key] || 0) + 1; }
        continue;
      }
      if (sl.color && size) {
        key = tk(size, sl.color);
        if (stockOf(size, sl.color) - (taken[key] || 0) > 0) { taken[key] = (taken[key] || 0) + 1; }
        else { sl.color = null; }
      }
    }
    for (j = 0; j < S.slots.length; j++) {
      sl = S.slots[j]; size = slotSize(j);
      if (sl.added || sl.color) { continue; }
      pick = null;
      if (size) {
        for (c = 0; c < COLORS.length && !pick; c++) {            /* primero un color que no se repita */
          key = tk(size, COLORS[c].n);
          if (!taken[key] && stockOf(size, COLORS[c].n) > 0) { pick = COLORS[c].n; }
        }
        for (c = 0; c < COLORS.length && !pick; c++) {
          key = tk(size, COLORS[c].n);
          if (stockOf(size, COLORS[c].n) - (taken[key] || 0) > 0) { pick = COLORS[c].n; }
        }
        if (pick) { key = tk(size, pick); taken[key] = (taken[key] || 0) + 1; }
      } else {
        for (c = 0; c < COLORS.length && !pick; c++) {
          var usedHere = false, q;
          for (q = 0; q < S.slots.length; q++) { if (q !== j && S.slots[q].color && norm(S.slots[q].color) === norm(COLORS[c].n)) { usedHere = true; } }
          if (!usedHere && canPick(j, null, COLORS[c].n)) { pick = COLORS[c].n; }
        }
      }
      sl.color = pick;
      if (before[j] && sl.picked && pick && norm(pick) !== norm(before[j])) { changes.push({ from: before[j], to: pick, size: size }); }
      if (before[j] && pick && norm(pick) !== norm(before[j])) { sl.picked = false; }
    }
    return changes;
  }
  function complete() {
    var j;
    for (j = 0; j < S.slots.length; j++) { if (!S.slots[j].added && (!S.slots[j].color || !slotSize(j))) { return false; } }
    return true;
  }

  /* ---------- pintado ---------- */
  var elSizes, elSizesBox, elSlots, elMsg, elAdd, elAddT, elMulti;
  var TEE = 'M44 8 10 24l10 22 12-7v61a4 4 0 0 0 4 4h48a4 4 0 0 0 4-4V39l12 7 10-22L76 8c-4 8-10 12-16 12S48 16 44 8Z';
  function setMsg(text, info) {
    if (!elMsg) { return; }
    if (!text) { elMsg.setAttribute('hidden', ''); elMsg.innerHTML = ''; return; }
    elMsg.className = 'rsl-msg' + (info ? ' is-info' : '');
    elMsg.innerHTML = text;
    elMsg.removeAttribute('hidden');
  }
  function chip(size, on, ok) {
    return '<button type="button" class="rsl-chip' + (on ? ' is-on' : '') + (ok ? '' : ' is-off') + '" data-size="' + esc(size) + '" aria-pressed="' + (on ? 'true' : 'false') + '"' + (ok ? '' : ' aria-disabled="true"') + '>' + esc(size) + '</button>';
  }
  function render() {
    var html = '', j, c, sl, size, on, ok;
    if (elSizes) {
      if (S.multi) { (elSizesBox || elSizes).setAttribute('hidden', ''); }
      else {
        for (j = 0; j < SIZES.length; j++) { html += chip(SIZES[j], S.size && norm(S.size) === norm(SIZES[j]), sizeOkGlobal(SIZES[j])); }
        elSizes.innerHTML = html;
        (elSizesBox || elSizes).removeAttribute('hidden');
      }
    }
    html = '';
    for (j = 0; j < S.slots.length; j++) {
      sl = S.slots[j]; size = slotSize(j);
      html += '<li class="rsl-slot' + (sl.added ? ' is-added' : '') + '" data-slot="' + j + '">' +
        '<svg class="rsl-slot-t" viewBox="0 0 120 112" aria-hidden="true" focusable="false" style="color:' + esc(sl.color ? colorHex(sl.color) : '#d9d4cc') + '"><path fill="currentColor" stroke="rgba(0,0,0,.3)" stroke-width="3.5" stroke-linejoin="round" d="' + TEE + '"/></svg>' +
        '<div class="rsl-sw" role="group" aria-label="Color de la remera ' + (j + 1) + '">';
      for (c = 0; c < COLORS.length; c++) {
        on = sl.color && norm(sl.color) === norm(COLORS[c].n);
        ok = on || canPick(j, size, COLORS[c].n);
        html += '<button type="button" class="rsl-swatch' + (on ? ' is-on' : '') + (ok ? '' : ' is-off') + '" style="--c:' + esc(COLORS[c].h) + '" data-color="' + esc(COLORS[c].n) + '" title="' + esc(COLORS[c].n) + (ok ? '' : ' (sin stock)') + '" aria-label="' + esc(COLORS[c].n) + (ok ? '' : ', sin stock') + '" aria-pressed="' + (on ? 'true' : 'false') + '"></button>';
      }
      html += '</div>';
      if (S.multi) {
        html += '<select class="rsl-sel" data-slot-size aria-label="Talle de la remera ' + (j + 1) + '"' + (sl.added ? ' disabled' : '') + '><option value="">Talle</option>';
        for (c = 0; c < SIZES.length; c++) {
          on = size && norm(size) === norm(SIZES[c]);
          ok = on || sizeOkSlot(j, SIZES[c]);
          html += '<option value="' + esc(SIZES[c]) + '"' + (on ? ' selected' : '') + (ok ? '' : ' disabled') + '>' + esc(SIZES[c]) + '</option>';
        }
        html += '</select>';
      } else {
        html += '<span class="rsl-slot-c">' + (sl.added ? '\u2713 ' : '') + (sl.color ? esc(sl.color) : '\u2014') + '</span>';
      }
      html += '</li>';
    }
    if (elSlots) { elSlots.innerHTML = html; }
    var lab = $('[data-rsl-lab-color]');
    if (lab) { lab.textContent = S.multi ? 'Color y talle de cada remera' : 'Color de cada remera'; }
    if (elAdd && !S.busy && !S.done) {
      if (!anyStock()) { elAddT.textContent = 'Sin stock por ahora'; elAdd.setAttribute('disabled', ''); }
      else {
        elAdd.removeAttribute('disabled');
        elAddT.textContent = complete() ? 'Agregar al carrito' : (S.multi ? 'Eleg\u00ed los talles' : 'Eleg\u00ed tu talle');
      }
    }
  }
  function shake(el) {
    if (!el) { return; }
    el.classList.remove('rsl-shake');
    void el.offsetWidth;
    el.classList.add('rsl-shake');
    if (el.scrollIntoView) { try { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { el.scrollIntoView(); } }
  }
  function announce(changes) {
    if (!changes.length) { return setMsg(''); }
    var c = changes[0];
    setMsg('No queda <b>' + esc(c.from) + '</b> en talle <b>' + esc(c.size) + '</b>. Te pusimos <b>' + esc(c.to) + '</b>: pod\u00e9s cambiarlo abajo.', true);
  }

  /* ---------- interaccion del armador ---------- */
  function onBuilderClick(ev) {
    var t = ev.target, b, slotEl, idx, val;
    if (S.busy || S.done) { return; }
    b = closest(t, '[data-size]');
    if (b) {
      val = b.getAttribute('data-size');
      slotEl = closest(b, '[data-slot]');
      if (b.className.indexOf('is-off') > -1) {
        setMsg(slotEl ? 'No queda stock en talle <b>' + esc(val) + '</b> para esa remera.' : 'En talle <b>' + esc(val) + '</b> no llegamos a ' + pending() + ' remeras. Prob\u00e1 otro talle o combin\u00e1 talles distintos.');
        return;
      }
      if (slotEl) { S.slots[+slotEl.getAttribute('data-slot')].size = val; }
      else { S.size = val; S.slots.forEach(function (s) { if (!s.added) { s.size = val; } }); }
      announce(reconcile());
      render();
      return;
    }
    b = closest(t, '[data-color]');
    if (b) {
      slotEl = closest(b, '[data-slot]');
      idx = +slotEl.getAttribute('data-slot');
      val = b.getAttribute('data-color');
      if (b.className.indexOf('is-off') > -1) {
        setMsg('No queda <b>' + esc(val) + '</b>' + (slotSize(idx) ? ' en talle <b>' + esc(slotSize(idx)) + '</b>' : '') + '. Eleg\u00ed otro color.');
        return;
      }
      S.slots[idx].color = val;
      S.slots[idx].picked = true;
      setMsg('');
      render();
      return;
    }
  }
  function onMulti() {
    S.multi = !!elMulti.checked;
    if (S.multi) { S.slots.forEach(function (s) { if (!s.added && !s.size) { s.size = S.size; } }); }
    else {
      S.size = S.slots[0].size || S.size;
      S.slots.forEach(function (s) { if (!s.added) { s.size = S.size; } });
    }
    announce(reconcile());
    render();
  }
  function onBuilderChange(ev) {
    var t = ev.target, slotEl;
    if (!t || !t.getAttribute || t.getAttribute('data-slot-size') === null || S.busy || S.done) { return; }
    slotEl = closest(t, '[data-slot]');
    if (!slotEl) { return; }
    S.slots[+slotEl.getAttribute('data-slot')].size = t.value || null;
    announce(reconcile());
    render();
  }

  /* ---------- agregar al carrito de Tiendanube ---------- */
  function groups() {
    var out = [], map = {}, j, sl, size, key;
    for (j = 0; j < S.slots.length; j++) {
      sl = S.slots[j]; size = slotSize(j);
      if (sl.added) { continue; }
      key = norm(size) + '|' + norm(sl.color);
      if (!map[key]) { map[key] = { size: size, color: sl.color, qty: 0, slots: [] }; out.push(map[key]); }
      map[key].qty++; map[key].slots.push(j);
    }
    return out;
  }
  function post(g, cb) {
    var enc = encodeURIComponent, v = findVariant(g.size, g.color);
    var body = 'add_to_cart=' + enc(CFG.productoId) + '&quantity=' + g.qty +
      '&' + enc('variation[' + CFG.opcionTalle + ']') + '=' + enc(v ? v['option' + CFG.opcionTalle] : g.size) +
      '&' + enc('variation[' + CFG.opcionColor + ']') + '=' + enc(v ? v['option' + CFG.opcionColor] : g.color);
    var x = new XMLHttpRequest(), finished = false;
    function end(ok, json) { if (!finished) { finished = true; cb(ok, json); } }
    x.open('POST', CFG.carritoUrl, true);
    x.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded; charset=UTF-8');
    x.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
    x.setRequestHeader('Accept', 'application/json, text/javascript, */*');
    x.timeout = 25000;
    x.onreadystatechange = function () {
      if (x.readyState !== 4) { return; }
      var json = null;
      try { json = JSON.parse(x.responseText); } catch (e) {}
      if (json) { return end(x.status >= 200 && x.status < 300 && json.success === true, json); }
      /* si la tienda contesto con la pagina del carrito, el producto entro igual */
      end(x.status >= 200 && x.status < 300 && /<html/i.test(x.responseText || ''), null);
    };
    x.onerror = function () { end(false, null); };
    x.ontimeout = function () { end(false, null); };
    x.send(body);
  }
  function track(g, json) {
    if (!json) { return; }
    try {
      /* mismo evento que dispara el tema: asi el pixel de Meta y demas integraciones registran el AddToCart */
      var name = (window.LS && window.LS.events && window.LS.events.productAddedToCart) || 'productAddedToCart';
      document.dispatchEvent(new CustomEvent(name, { bubbles: true, detail: { cart: json.cart, cart_item: json.item, quantity_added: json.quantity_added || g.qty, social_event_id_suffix: json.social_event_id_suffix } }));
    } catch (e) {}
  }
  function addAll() {
    if (S.busy || S.done) { return; }
    if (!complete()) {
      if (!S.multi && !S.size) { setMsg('Eleg\u00ed tu talle para armar el pack.', true); shake(elSizes); }
      else { setMsg('Te falta elegir talle o color en alguna remera.', true); shake(elSlots); }
      return;
    }
    var list = groups(), total = 0, doneN = 0;
    list.forEach(function (g) { total += g.qty; });
    S.busy = true;
    setMsg('');
    elAdd.classList.add('is-busy');
    function label() { elAddT.innerHTML = '<span class="rsl-spin" aria-hidden="true"></span> Agregando ' + Math.min(doneN + 1, total) + '/' + total; elAddT.style.display = 'inline-flex'; elAddT.style.alignItems = 'center'; elAddT.style.gap = '8px'; }
    function step(n) {
      if (n >= list.length) { return finish(); }
      var g = list[n];
      label();
      post(g, function (ok, json) {
        if (!ok) { return fail(g, json); }
        g.slots.forEach(function (idx) { S.slots[idx].added = true; });
        doneN += g.qty;
        track(g, json);
        step(n + 1);
      });
    }
    function fail(g, json) {
      S.busy = false;
      elAdd.classList.remove('is-busy');
      var left = json && json.errors && json.errors[0] && typeof json.errors[0].stock === 'number' ? json.errors[0].stock : null;
      var txt = 'No pudimos agregar <b>' + esc(g.color) + ' talle ' + esc(g.size) + '</b>';
      if (left !== null) { txt += left > 0 ? ' (quedan ' + left + ')' : ' (se qued\u00f3 sin stock)'; }
      txt += '. Eleg\u00ed otro color o talle para esa remera y volv\u00e9 a tocar el bot\u00f3n.';
      if (json === null) { txt = 'No pudimos conectar con el carrito. Revis\u00e1 tu conexi\u00f3n y prob\u00e1 de nuevo.'; }
      else {
        /* bajamos el stock que creiamos tener para que no se pueda volver a elegir */
        var v = findVariant(g.size, g.color);
        if (v) { v.stock = left !== null ? left : 0; if (!v.stock) { v.available = false; } }
        g.slots.forEach(function (idx) { S.slots[idx].color = null; S.slots[idx].picked = false; });
        reconcile();
      }
      setMsg(txt);
      render();
    }
    function finish() {
      S.busy = false; S.done = true;
      elAdd.classList.remove('is-busy');
      elAdd.classList.add('is-done');
      elAddT.textContent = '\u00a1Listo! Vamos al carrito';
      render();
      try { (window.dataLayer = window.dataLayer || []).push({ event: 'rsl_pack_agregado', value: prices(CFG.precioUnidad).pack, currency: 'ARS' }); } catch (e) {}
      setTimeout(function () { window.location.href = CFG.carritoUrl; }, 750);
    }
    step(0);
  }

  /* ---------- carruseles ---------- */
  function initCarousel(car) {
    var track = $('.rsl-car-track', car), dots = $('.rsl-car-dots', car);
    if (!track) { return; }
    var items = Array.prototype.slice.call(track.children), btns = [], raf = 0, auto = car.getAttribute('data-rsl-auto') !== null;
    function current() {
      var mid = track.scrollLeft + track.clientWidth / 2, best = 0, bd = 1e9;
      items.forEach(function (it, idx) {
        var d = Math.abs(it.offsetLeft + it.offsetWidth / 2 - mid);
        if (d < bd) { bd = d; best = idx; }
      });
      if (track.scrollLeft < 4) { best = 0; }
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) { best = items.length - 1; }
      return best;
    }
    function go(idx) {
      idx = Math.max(0, Math.min(items.length - 1, idx));
      var left = items[idx].offsetLeft - (track.clientWidth - items[idx].offsetWidth) / 2;
      if (items[idx].offsetWidth < track.clientWidth * 0.9) { left = items[idx].offsetLeft - parseFloat(getComputedStyle(track).paddingLeft || 0); }
      try { track.scrollTo({ left: left, behavior: 'smooth' }); } catch (e) { track.scrollLeft = left; }
    }
    function paint() {
      var c = current();
      btns.forEach(function (b, idx) { b.className = idx === c ? 'is-on' : ''; });
      if (auto && items[c] && items[c].offsetHeight) { track.style.height = items[c].offsetHeight + 'px'; }
    }
    if (dots && items.length > 1) {
      items.forEach(function (it, idx) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Ir a la imagen ' + (idx + 1));
        b.addEventListener('click', function () { go(idx); });
        dots.appendChild(b);
        btns.push(b);
      });
    }
    paint();
    if (auto) { window.addEventListener('resize', paint); }
    track.addEventListener('scroll', function () {
      if (raf) { return; }
      raf = requestAnimationFrame(function () { raf = 0; paint(); });
    }, { passive: true });
    var prev = $('[data-rsl-prev]', car), next = $('[data-rsl-next]', car);
    if (prev) { prev.addEventListener('click', function () { go(current() - 1); }); }
    if (next) { next.addEventListener('click', function () { go(current() + 1); }); }
  }

  /* ---------- videos: cargan recien cuando se ven, sin sonido y en loop ---------- */
  function initVideos() {
    var vids = $all('video[data-src]');
    if (!vids.length) { return; }
    var calm = false;
    try { calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData); } catch (e) {}
    function playBtn(v, show) {
      var b = $('.rsl-vid-play', v.parentNode);
      if (b) { if (show) { b.removeAttribute('hidden'); } else { b.setAttribute('hidden', ''); } }
    }
    function start(v, byUser) {
      if (v.getAttribute('data-rsl-roto')) { return; }
      if (!v.getAttribute('src')) { v.setAttribute('src', v.getAttribute('data-src')); try { v.load(); } catch (e) {} }
      v.muted = true;
      var p;
      try { p = v.play(); } catch (e) {}
      if (p && p.then) { p.then(function () { playBtn(v, false); })['catch'](function () { if (!byUser) { playBtn(v, true); } }); }
      else { playBtn(v, false); }
    }
    vids.forEach(function (v) {
      v.muted = true;
      v.setAttribute('muted', '');
      v.setAttribute('playsinline', '');
      v.setAttribute('webkit-playsinline', '');
      v.addEventListener('error', function () { v.setAttribute('data-rsl-roto', '1'); playBtn(v, false); });
      var b = $('.rsl-vid-play', v.parentNode);
      if (b) { b.addEventListener('click', function () { start(v, true); }); }
      if (calm) { playBtn(v, true); }
    });
    if (calm) { return; }
    if (!('IntersectionObserver' in window)) { vids.forEach(function (v) { start(v); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { start(en.target); } else { try { en.target.pause(); } catch (e) {} }
      });
    }, { threshold: 0.25 });
    vids.forEach(function (v) { io.observe(v); });
  }

  /* ---------- barra fija de compra ---------- */
  function initSticky() {
    var bar = $('[data-rsl-sticky]'), cta = $('[data-rsl-cta-hero]'), build = $('#rsl-armar');
    if (!bar) { return; }
    var seen = { cta: true, build: false };
    function paint() {
      var on = !seen.cta && !seen.build && !S.done;
      bar.className = 'rsl-sticky' + (on ? ' is-on' : '');
      if (on) { if (docEl.className.indexOf('rsl-sticky-on') < 0) { docEl.className += ' rsl-sticky-on'; } }
      else { docEl.className = docEl.className.replace(/\s*rsl-sticky-on/g, ''); }
    }
    bar.removeAttribute('hidden');
    if (!('IntersectionObserver' in window) || !cta || !build) {
      window.addEventListener('scroll', function () { seen.cta = window.pageYOffset < 700; paint(); }, { passive: true });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.target === cta) { seen.cta = en.isIntersecting || en.boundingClientRect.top > 0; }
        if (en.target === build) { seen.build = en.isIntersecting; }
      });
      paint();
    }, { threshold: 0 });
    io.observe(cta);
    io.observe(build);
  }

  /* ---------- hoja de guia de talles + scroll suave ---------- */
  function initSheet() {
    var sheet = $('[data-rsl-sheet]');
    function close() { if (sheet) { sheet.setAttribute('hidden', ''); docEl.className = docEl.className.replace(/\s*rsl-lock/g, ''); } }
    root.addEventListener('click', function (ev) {
      var t = closest(ev.target, '[data-rsl-open],[data-rsl-close],[data-rsl-go]');
      if (!t) { return; }
      if (t.hasAttribute('data-rsl-open') && sheet) { ev.preventDefault(); sheet.removeAttribute('hidden'); docEl.className += ' rsl-lock'; return; }
      if (t.hasAttribute('data-rsl-close')) { ev.preventDefault(); close(); return; }
      if (t.hasAttribute('data-rsl-go')) {
        var dest = $('#' + t.getAttribute('data-rsl-go'));
        if (dest) {
          ev.preventDefault();
          close();
          try { dest.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { dest.scrollIntoView(); }
        }
      }
    });
    document.addEventListener('keydown', function (ev) { if (ev.keyCode === 27) { close(); } });
  }

  /* ---------- arranque ---------- */
  ready(function () {
    if (!mount()) { return; }
    applyMedia();
    ensureFonts();
    elSizes = $('[data-rsl-sizes]'); elSizesBox = $('[data-rsl-sizes-box]'); elSlots = $('[data-rsl-slots]'); elMsg = $('[data-rsl-msg]');
    elAdd = $('[data-rsl-add]'); elAddT = $('[data-rsl-add-t]');
    elMulti = $('[data-rsl-multi]');
    paintPrices(CFG.precioUnidad);
    reconcile();
    render();
    var builder = $('[data-rsl-builder]');
    if (builder) { builder.addEventListener('click', onBuilderClick); builder.addEventListener('change', onBuilderChange); }
    if (elMulti) { elMulti.addEventListener('change', onMulti); }
    if (elAdd) { elAdd.addEventListener('click', addAll); }
    $all('[data-rsl-car]').forEach(initCarousel);
    initVideos();
    initSticky();
    initSheet();
    loadVariants(function (list) {
      useVariants(list);
      announce(reconcile());
      setMsg('');
      render();
    });
  });
})();
  }
  if (document.readyState !== 'loading') { start(); } else { document.addEventListener('DOMContentLoaded', start); }
})();
