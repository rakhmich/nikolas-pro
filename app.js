const SEASONS_ORDER = ["spring", "summer", "autumn", "winter"];

const SEASONS = {
  spring: {
    label: "Весна",
    acc: "весну",
    kicker: "Весна · СНТ «Лесное-1» и «Озёрное»",
    title: "Участок дышит после зимы — можно открывать сезон и пить чай на веранде",
    desc: "Убираю сухостой, старый кустарник и поваленные ветки, обрезаю сад до почек и безопасно пилю сухие деревья пока нет листвы.",
    particleType: "petals",
    buddyBadge: "Весна! Пора в сад!",
    buddyText: "Весна пришла — сначала выгоним сухостой и приведём сад в порядок, а после работы и чайку можно!",
    baBeforeTag: "ДО · После зимы",
    baAfterTag: "ПОСЛЕ · Чистый сад",
    baBefore: "После зимы: сухостой, поваленные ветки, старая листва и запущенный кустарник.",
    baAfter: "Чистый проветриваемый участок, подрезанные деревья — всё готово к посадкам.",
    services: [
      { id: "brush", tag: "Расчистка", name: "Уборка после зимы: сухостой, ветки, кустарник", desc: "Расчистка заброшенных углов, вырубка поросли, вывоз или сжигание/укладка веток.", priceLabel: "от 650 ₽ / сотка", unit: "соток", rate: 650 },
      { id: "prune", tag: "Сад", name: "Весенняя обрезка плодовых деревьев и кустов", desc: "Санитарная и формирующая обрезка до распускания почек — чтобы лучше плодоносили.", priceLabel: "от 1 500 ₽ / дерево", unit: "деревьев", rate: 1500 },
      { id: "arbor", tag: "Арбористика", name: "Спил аварийных деревьев (пока нет листвы)", desc: "Весной отличный обзор кроны: аккуратный спил по частям рядом с домом и проводами.", priceLabel: "от 3 500 ₽ / дерево", unit: "деревьев", rate: 3500 },
      { id: "stump", tag: "Пни", name: "Удаление старых кустов и корчёвка", desc: "Убираю мешающие пни и разросшуюся сирень/малину под новую планировку.", priceLabel: "от 1 200 ₽ / шт.", unit: "шт.", rate: 1200 },
    ],
  },
  summer: {
    label: "Лето",
    acc: "лето",
    kicker: "Лето · СНТ «Лесное-1» и «Озёрное»",
    title: "Запах свежескошенной травы, ровный газон и спокойные выходные",
    desc: "Кошу мощным профессиональным триммером и кусторезом — аккуратно вокруг грядок, кустов и заборов, без комков и проплешин.",
    particleType: "pollen",
    buddyBadge: "Лето! Заводи триммер!",
    buddyText: "Лето в разгаре, трава сама себя не скосит! Скидывай фото участка — наведу ровный газон за день.",
    baBeforeTag: "ДО · Бурьян по пояс",
    baAfterTag: "ПОСЛЕ · Ровный газон",
    baBefore: "Трава и бурьян по пояс, крапива у забора и заросшие тропинки.",
    baAfter: "Ровный свежий газон, аккуратные края вдоль грядок и забора — можно ставить самовар.",
    services: [
      { id: "mow", tag: "Хит лета", name: "Покос травы, бурьяна и борщевика", desc: "От 4 соток до больших запущенных участков, аккуратная обкоска заборов и грядок.", priceLabel: "от 550 ₽ / сотка", unit: "соток", rate: 550 },
      { id: "brush", tag: "Под ключ", name: "Расчистка заброшенного участка", desc: "Убираю мелколесье, поросль и плотный бурьян за 1–2 дня своим инструментом.", priceLabel: "от 900 ₽ / сотка", unit: "соток", rate: 900 },
      { id: "arbor", tag: "Арбористика", name: "Спил мешающих и затеняющих деревьев", desc: "Безопасное удаление по частям без вреда для крыши, теплицы и посадок.", priceLabel: "от 3 500 ₽ / дерево", unit: "деревьев", rate: 3500 },
      { id: "hedge", tag: "Уют", name: "Стрижка живой изгороди и обкоска канав", desc: "Ровные линии кустов вдоль забора и порядок перед фасадом участка.", priceLabel: "от 400 ₽ / пог.м", unit: "метров", rate: 400 },
    ],
  },
  autumn: {
    label: "Осень",
    acc: "осень",
    kicker: "Осень · Подготовка участка к зиме",
    title: "Листья убраны, дрова сложены в поленницу — можно заварить чайку",
    desc: "Готовлю участок к зиме без суеты: уборка листвы и веток, распил и колка дров, осенний покос и спил сухих деревьев до штормов.",
    particleType: "leaves",
    buddyBadge: "Осень! Дрова и чаёк!",
    buddyText: "Осенью главное — убрать листья, поколоть дрова и спокойно подготовиться к зиме. Кидай фото, помогу!",
    baBeforeTag: "ДО · Листья и брёвна",
    baAfterTag: "ПОСЛЕ · Поленница и порядок",
    baBefore: "Ковёр из мокрых листьев, сухие ветки и нераспиленные брёвна у забора.",
    baAfter: "Чистый газон под зиму, аккуратная поленница берёзовых дров — всё готово к холодам.",
    services: [
      { id: "leaves", tag: "Под зиму", name: "Уборка листьев, веток и осенний порядок", desc: "Выгребаю листву, собираю сухие ветки, привожу двор в порядок перед снегом.", priceLabel: "от 550 ₽ / сотка", unit: "соток", rate: 550 },
      { id: "firewood", tag: "К печке", name: "Попилить и поколоть дрова в поленницу", desc: "Аккуратный распил стволов в нужный размер, колка и укладка дров под навес.", priceLabel: "от 1 200 ₽ / м³", unit: "кубов", rate: 1200 },
      { id: "mow_fall", tag: "Безопасность", name: "Осенний покос сухой травы под зиму", desc: "Убираю сухостой — весной участок сразу чистый и нет пожарного риска.", priceLabel: "от 550 ₽ / сотка", unit: "соток", rate: 550 },
      { id: "arbor", tag: "Арбористика", name: "Спил сухих деревьев до зимних ветров", desc: "Удаление опасных берёз и сосен, чтобы не упали на крышу от снега и ветра.", priceLabel: "от 3 500 ₽ / дерево", unit: "деревьев", rate: 3500 },
    ],
  },
  winter: {
    label: "Зима",
    acc: "зиму",
    kicker: "Зима · СНТ «Лесное-1» и «Озёрное»",
    title: "Чистая дорожка, снег с крыши убран — а потом и чайку",
    desc: "Чищу въезд, парковку и дорожки, бережно сбрасываю тяжёлый снег с крыш и теплиц, колю и подношу дрова к дому и бане.",
    particleType: "snow",
    buddyBadge: "Сто лет, сто зим!",
    buddyText: "Сто лет, сто зим! Замело въезд или снег давит на теплицу и крышу? Кидай фото — расчищу, а потом и чайку!",
    baBeforeTag: "ДО · Сугробы и снег на теплице",
    baAfterTag: "ПОСЛЕ · Чистый въезд и крыша",
    baBefore: "Заметённый въезд по колено, сугробы на крыльце и тяжёлая шапка снега на теплице.",
    baAfter: "Свободная парковка, ровная чистая дорожка до двери и спасённая крыша/теплица.",
    services: [
      { id: "snow", tag: "Зимний хит", name: "Чистка снега: въезд, парковка и дорожки", desc: "Расчищаю проезд для машины, тропинки к дому, бане и калитке.", priceLabel: "от 2 500 ₽ / выезд", unit: "соток", rate: 450 },
      { id: "roof", tag: "Спасение кровли", name: "Сброс снега и наледи с крыш и теплиц", desc: "Бережно снимаю тяжёлый снег, чтобы не продавило поликарбонат и металлочерепицу.", priceLabel: "от 3 000 ₽ / объект", unit: "объектов", rate: 3000 },
      { id: "winter_wood", tag: "Уют", name: "Колка дров и помощь по двору зимой", desc: "Поколоть и перенести дрова к печке/бане, убрать сломанные снегом ветки.", priceLabel: "от 1 500 ₽ / выезд", unit: "кубов", rate: 1200 },
    ],
  },
};

function detectCurrentSeason() {
  const m = new Date().getMonth() + 1;
  if (m >= 3 && m <= 5) return "spring";
  if (m >= 6 && m <= 8) return "summer";
  if (m >= 9 && m <= 11) return "autumn";
  return "winter";
}

let currentSeason = detectCurrentSeason();
let selectedService = SEASONS[currentSeason].services[0];
let complexityMult = 1.0;
let selectedSnt = "СНТ «Лесное-1»";
let travelFee = 0;
let selectedUrgency = "На этой неделе";
let uploadedFiles = [];
let allowVideo = true;
let activeVideoSlot = "a";

// 1. Adaptive Network Check
function detectConnectionMode() {
  const badge = document.getElementById("net-badge");
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (!conn) {
    allowVideo = true;
    badge.textContent = "Живой фон";
    return;
  }
  const slow = conn.saveData || ["slow-2g", "2g", "3g"].includes(conn.effectiveType);
  allowVideo = !slow;
  badge.textContent = slow ? "Эконом-режим (3G)" : `${(conn.effectiveType || "4G").toUpperCase()} · видео`;
}

// 2. Dual-Buffer Panoramic Crossfade + Auto-Advance to Next Season When Video Ends
function swapSeasonVideo(seasonKey) {
  const isNarrow = window.innerWidth <= 900 || window.innerHeight > window.innerWidth;
  const posterUrl = isNarrow ? `assets/poster_wide_${seasonKey}.jpg` : `assets/poster_${seasonKey}.jpg`;
  const vidA = document.getElementById("vid-a");
  const vidB = document.getElementById("vid-b");
  const stage = vidA?.parentElement;
  document.body.classList.remove("has-live-video");
  if (stage) {
    stage.style.backgroundImage = `url("${posterUrl}")`;
    stage.classList.toggle("is-wide-pan", isNarrow);
  }
  if (vidA) vidA.poster = posterUrl;
  if (vidB) vidB.poster = posterUrl;
  if (!allowVideo) return;
  const isMobile = window.innerWidth < 768 || window.innerHeight > window.innerWidth;
  const base = `assets/web/${seasonKey}`;
  const rawBase = `assets/${seasonKey}`;
  const candidates = isMobile
    ? [`${base}_mobile.mp4`, `${base}_desktop.mp4`, `${rawBase}_mobile.mp4`]
    : [`${base}_desktop.mp4`, `${base}_mobile.mp4`, `${rawBase}_desktop.mp4`];

  const nextSlot = activeVideoSlot === "a" ? "b" : "a";
  const nextVid = document.getElementById(`vid-${nextSlot}`);
  const prevVid = document.getElementById(`vid-${activeVideoSlot}`);
  if (prevVid) { prevVid.onended = null; prevVid.ontimeupdate = null; }

  let idx = 0;
  const tryLoad = () => {
    if (idx >= candidates.length) return;
    const src = candidates[idx++];
    nextVid.onplaying = () => { document.body.classList.add("has-live-video"); };
    nextVid.onloadeddata = () => {
      const isA11y = document.body.classList.contains("is-a11y");
      nextVid.playbackRate = 1.0;
      if (isA11y) {
        nextVid.pause();
      } else {
        nextVid.play().catch(() => {});
      }
      // Keep old video solid underneath (opacity:1) while new fades smoothly on top -> ZERO black flash!
      prevVid.classList.remove("is-active");
      prevVid.classList.add("is-under");
      nextVid.classList.remove("is-under");
      requestAnimationFrame(() => nextVid.classList.add("is-active"));
      setTimeout(() => { prevVid.classList.remove("is-under"); }, 1250);
      activeVideoSlot = nextSlot;
    };
    nextVid.loop = false;
    nextVid.ontimeupdate = null;
    nextVid.onended = () => {
      if (typeof window.__advanceSeasonIfTop === "function") window.__advanceSeasonIfTop();
    };
    nextVid.onerror = tryLoad;
    nextVid.src = src;
    nextVid.load();
  };
  tryLoad();
}

// Independent scroll-aware season ticker: works even if mobile video hasn't buffered yet, pauses when scrolled down, resumes immediately when scrolled back up!
(function initAutoSeasonClock() {
  let paused = false;
  window.__advanceSeasonIfTop = () => {
    if (document.body.classList.contains("is-a11y") || window.__blackoutBusy) return;
    if (window.scrollY > window.innerHeight * 0.45) { paused = true; return; }
    paused = false;
    const nextKey = SEASONS_ORDER[(SEASONS_ORDER.indexOf(currentSeason) + 1) % 4];
    setSeason(nextKey);
  };
  window.__scheduleAutoSeason = () => {
    clearTimeout(window.__seasonTimer);
    window.__seasonTimer = setTimeout(() => {
      window.__advanceSeasonIfTop();
    }, 9500);
  };
  window.addEventListener("scroll", () => {
    const atTop = window.scrollY <= window.innerHeight * 0.45;
    if (!atTop) {
      paused = true;
      clearTimeout(window.__seasonTimer);
    } else if (paused) {
      paused = false;
      window.__scheduleAutoSeason();
    }
  }, { passive: true });
})();

// 3. Subtle Living Atmosphere Particles
const canvas = document.getElementById("particles-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = canvas.offsetWidth || window.innerWidth;
  canvas.height = canvas.offsetHeight || window.innerHeight;
}
function initParticles(type) {
  const count = type === "snow" ? 48 : 24;
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: type === "leaves" ? 5 + Math.random() * 5 : 1.8 + Math.random() * 2.5,
    vx: (Math.random() - 0.35) * (type === "leaves" ? 1.1 : 0.45),
    vy: type === "pollen" ? -0.18 - Math.random() * 0.3 : 0.4 + Math.random() * 0.9,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.03,
    alpha: 0.25 + Math.random() * 0.4,
  }));
}
function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const pType = SEASONS[currentSeason].particleType;
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vrot;
    if (p.y > canvas.height + 12) { p.y = -10; p.x = Math.random() * canvas.width; }
    if (p.y < -12) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
    if (p.x > canvas.width + 12) p.x = -10;
    if (p.x < -12) p.x = canvas.width + 10;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.alpha;
    if (pType === "snow") {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI * 2); ctx.fill();
    } else if (pType === "leaves") {
      ctx.fillStyle = p.r > 7.5 ? "#d4792a" : "#ad4d21";
      ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.52, 0, 0, Math.PI * 2); ctx.fill();
    } else if (pType === "petals") {
      ctx.fillStyle = "#fff6f8";
      ctx.beginPath(); ctx.ellipse(0, 0, p.r * 1.1, p.r * 0.6, 0, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = "#fff4bd";
      ctx.beginPath(); ctx.arc(0, 0, p.r * 0.8, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  requestAnimationFrame(animateParticles);
}

// 4. Switch Season Calmly (no epileptic auto-strobe!)
function setSeason(seasonKey) {
  if (!SEASONS[seasonKey]) return;
  currentSeason = seasonKey;
  const s = SEASONS[seasonKey];
  document.body.setAttribute("data-season", seasonKey);

  document.getElementById("season-kicker").textContent = s.kicker;
  document.getElementById("hero-title").textContent = s.title;
  document.getElementById("hero-desc").textContent = s.desc;
  document.getElementById("services-season-label").textContent = s.label;
  document.getElementById("calc-season-name").textContent = s.label;
  const baB = document.getElementById("ba-before-desc");
  const baA = document.getElementById("ba-after-desc");
  const baBT = document.getElementById("ba-before-tag");
  const baAT = document.getElementById("ba-after-tag");
  if (baB && s.baBefore) baB.textContent = s.baBefore;
  if (baA && s.baAfter) baA.textContent = s.baAfter;
  if (baBT && s.baBeforeTag) baBT.textContent = s.baBeforeTag;
  if (baAT && s.baAfterTag) baAT.textContent = s.baAfterTag;
  const gImg = document.getElementById("guide-img");
  if (gImg) {
    gImg.onerror = () => { gImg.onerror = null; gImg.src = "assets/nikolas_guide.png"; };
    gImg.src = `assets/nikolas_${seasonKey}.png`;
  }
  const visB = document.querySelector(".ba-visual--before");
  const visA = document.querySelector(".ba-visual--after");
  if (visB) visB.style.backgroundImage = `linear-gradient(180deg, rgba(16,20,16,0.28), rgba(16,20,16,0.18)), url("assets/ba_${seasonKey}_before.jpg")`;
  if (visA) visA.style.backgroundImage = `linear-gradient(180deg, rgba(16,20,16,0.25), rgba(16,20,16,0.12)), url("assets/ba_${seasonKey}_after.jpg")`;

  document.querySelectorAll(".season-btn").forEach((b) => {
    b.classList.toggle("is-active", b.dataset.season === seasonKey);
  });

  swapSeasonVideo(seasonKey);
  if (typeof window.__scheduleAutoSeason === "function") window.__scheduleAutoSeason();
  initParticles(s.particleType);
  renderEditorialList(s);
  selectedService = s.services[0];
  renderCalcChips(s);
  updateEstimate();
}

function renderEditorialList(s) {
  const el = document.getElementById("services-list");
  el.innerHTML = s.services.map((srv) => `
    <div class="work-row">
      <span class="work-row__tag">${srv.tag}</span>
      <h3 class="work-row__name">${srv.name}</h3>
      <p class="work-row__desc">${srv.desc}</p>
      <div class="work-row__right">
        <span class="work-row__price">${srv.priceLabel}</span>
        <a href="#calculator" class="work-row__pick" data-pick="${srv.id}">Рассчитать</a>
      </div>
    </div>
  `).join("");
  el.querySelectorAll("[data-pick]").forEach((a) => {
    a.addEventListener("click", () => {
      const f = s.services.find((x) => x.id === a.dataset.pick);
      if (f) { selectedService = f; renderCalcChips(s); updateEstimate(); }
    });
  });
}

function renderCalcChips(s) {
  const wrap = document.getElementById("calc-service-chips");
  wrap.innerHTML = s.services.map((srv) => `
    <button type="button" class="chip ${srv.id === selectedService.id ? "is-active" : ""}" data-srv="${srv.id}">
      ${srv.name}
    </button>
  `).join("");
  wrap.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedService = s.services.find((x) => x.id === btn.dataset.srv) || s.services[0];
      renderCalcChips(s);
      updateEstimate();
    });
  });
}

function updateEstimate() {
  const vol = Number(document.getElementById("volume-range").value);
  const disc = document.getElementById("discount-check").checked;
  const unit = selectedService.unit || "соток";
  document.getElementById("volume-label").textContent = unit === "соток" ? "2. Площадь участка" : "2. Объём работ";
  document.getElementById("volume-value").textContent = `${vol} ${unit}`;

  let price = Math.round(vol * selectedService.rate * complexityMult * (disc ? 0.9 : 1) / 100) * 100 + travelFee;
  if (price < 2000) price = 2000;
  document.getElementById("estimate-price").textContent = `от ${price.toLocaleString("ru-RU")} ₽`;

  const name = document.getElementById("client-name").value.trim() || "Клиент";
  const contact = document.getElementById("client-contact").value.trim() || "(не указан)";
  const comment = document.getElementById("client-comment").value.trim() || "Без комментария";
  const customSnt = document.getElementById("snt-custom").value.trim();
  const plotNum = document.getElementById("plot-number").value.trim();
  const travelNote = travelFee === 0 ? " (своё СНТ · выезд 0 ₽)" : " (+500 ₽ дорога)";
  const loc = (selectedSnt === "Другое СНТ" && customSnt ? customSnt : selectedSnt) + (plotNum ? `, ${plotNum}` : "") + travelNote;
  const photosText = uploadedFiles.length ? `📎 Прикреплено фото: ${uploadedFiles.length} шт.` : "📎 Фото: не прикреплены";

  const targetDate = document.getElementById("target-date").value;
  const urgText = selectedUrgency === "К конкретной дате" && targetDate ? `К дате ${targetDate}` : selectedUrgency;

  const msg = [
    `🌿 ЗАЯВКА НИКОЛАЮ (${SEASONS[currentSeason].label})`,
    `📍 ${loc}`,
    `⏰ Срок: ${urgText}`,
    `Услуга: ${selectedService.name}`,
    `Объём: ${vol} ${unit}${disc ? " (скидка −10%)" : ""}`,
    `Ориентир: от ${price.toLocaleString("ru-RU")} ₽`,
    photosText,
    `Клиент: ${name} · ${contact}`,
    `Комментарий: ${comment}`,
  ].join("\n");

  document.getElementById("tg-preview").textContent = msg;
  const enc = encodeURIComponent(msg);
  document.getElementById("direct-tg-btn").href = `https://t.me/nikolasss17?text=${enc}`;
  document.getElementById("direct-wa-btn").href = `https://api.whatsapp.com/send?phone=79661316998&text=${enc}`;
}

// 5. Cutout Guide Nikolay with Elastic "Сильнее!!" Pull Physics
function initBuddyWidget() {
  const trigger = document.getElementById("buddy-trigger");
  const bubble = document.getElementById("buddy-bubble");
  const badge = document.getElementById("guide-badge");
  let startX = null, maxPull = 0, switched = false;
  let pullCount = 0, lastWasBlackout = false, blackoutBusy = false;

  trigger.addEventListener("pointerdown", (e) => {
    if (blackoutBusy) return;
    startX = e.clientX; maxPull = 0; switched = false;
    trigger.classList.add("is-pulling");
    trigger.style.transition = "none";
    trigger.setPointerCapture(e.pointerId);
  });
  trigger.addEventListener("pointermove", (e) => {
    if (startX === null || blackoutBusy) return;
    const dx = e.clientX - startX;
    const absDx = Math.abs(dx);
    if (absDx > maxPull) maxPull = absDx;

    const pull = Math.sign(dx) * Math.min(Math.pow(absDx, 0.78) * 1.15, 58);
    trigger.style.transform = `translateX(${pull}px) rotate(${pull * 0.14}deg)`;

    if (absDx >= 20 && absDx < 130 && !switched) {
      badge.textContent = absDx > 90 ? "Во, пошла!!" : "Поднажми посильнее!!";
      badge.classList.add("is-stronger");
    } else if (absDx >= 130 && !switched) {
      switched = true;
      pullCount += 1;
      const hint = document.getElementById("guide-swipe-hint");
      if (hint) hint.classList.add("is-done");

      // Pick a RANDOM different season!
      const others = SEASONS_ORDER.filter((k) => k !== currentSeason);
      const nextKey = others[Math.floor(Math.random() * others.length)];

      // Easter egg: sometimes on 2nd+ pull the lights go out -> "Щас починю!"
      const triggerBlackout = !document.body.classList.contains("is-a11y")
        && !lastWasBlackout
        && (pullCount === 2 || (pullCount > 2 && Math.random() < 0.35));

      if (triggerBlackout) {
        lastWasBlackout = true;
        blackoutBusy = true;
        window.__blackoutBusy = true;
        const overlay = document.getElementById("blackout-overlay");
        const line1 = document.getElementById("blackout-line-1");
        const line2 = document.getElementById("blackout-line-2");
        line1.classList.remove("is-show");
        line2.classList.remove("is-show");
        line1.textContent = "";
        line2.textContent = "";
        overlay.classList.remove("is-flicker");
        overlay.classList.add("is-dark");
        bubble.classList.add("is-hidden");

        // 1.6s of pure pitch-black shock -> centered line 1
        setTimeout(() => {
          line1.textContent = "Опа… перетянул. В СНТ свет вырубило.";
          line1.classList.add("is-show");
        }, 1600);

        // 3.3s -> Nikolay calms them down
        setTimeout(() => {
          line2.textContent = "Николай: — Спокойно, щас автомат щёлкну…";
          line2.classList.add("is-show");
        }, 3300);

        // 5.2s -> bulb flickers back ON with the new random season!
        setTimeout(() => {
          line1.classList.remove("is-show");
          line2.classList.remove("is-show");
          setSeason(nextKey);
          overlay.classList.remove("is-dark");
          overlay.classList.add("is-flicker");
          document.getElementById("buddy-text").textContent = `Готово, всё наладил! Я ж говорю — свой мастер. Заодно и ${SEASONS[nextKey].acc} включил!`;
          badge.textContent = "Всё починил!";
          badge.classList.remove("is-stronger");
          bubble.classList.remove("is-hidden");
          clearTimeout(window.__bubbleHideT);
          window.__bubbleHideT = setTimeout(() => bubble.classList.add("is-hidden"), 5500);
          setTimeout(() => {
            overlay.classList.remove("is-flicker");
            blackoutBusy = false;
            window.__blackoutBusy = false;
            badge.textContent = "← Потяни за меня!";
          }, 1600);
        }, 5200);
      } else {
        lastWasBlackout = false;
        setSeason(nextKey);
        badge.textContent = SEASONS[nextKey].buddyBadge;
        badge.classList.remove("is-stronger");
        document.getElementById("buddy-text").textContent = SEASONS[nextKey].buddyText;
        bubble.classList.remove("is-hidden");
        clearTimeout(window.__bubbleHideT);
        window.__bubbleHideT = setTimeout(() => bubble.classList.add("is-hidden"), 5500);
      }
    }
  });
  trigger.addEventListener("pointerup", () => {
    trigger.classList.remove("is-pulling");
    trigger.style.transition = "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)";
    trigger.style.transform = "translateX(0) rotate(0deg)";
    if (maxPull < 12) {
      bubble.classList.toggle("is-hidden");
      clearTimeout(window.__bubbleHideT);
      if (!bubble.classList.contains("is-hidden")) {
        window.__bubbleHideT = setTimeout(() => bubble.classList.add("is-hidden"), 5500);
      }
    } else if (!switched) {
      badge.textContent = "Слабо! Сильнее!!";
      badge.classList.add("is-stronger");
      setTimeout(() => { badge.textContent = "Потяни за меня!"; badge.classList.remove("is-stronger"); }, 1400);
    } else {
      setTimeout(() => { badge.textContent = "Потяни за меня!"; }, 1600);
    }
    startX = null;
  });

  document.getElementById("buddy-close").addEventListener("click", () => {
    clearTimeout(window.__bubbleHideT);
    bubble.classList.add("is-hidden");
  });
  document.getElementById("buddy-spin-btn").addEventListener("click", () => {
    const next = SEASONS_ORDER[(SEASONS_ORDER.indexOf(currentSeason) + 1) % 4];
    setSeason(next);
    document.getElementById("buddy-text").textContent = SEASONS[next].buddyText;
    clearTimeout(window.__bubbleHideT);
    window.__bubbleHideT = setTimeout(() => bubble.classList.add("is-hidden"), 5500);
  });
}

// Seasonal spark trail + visible offset floating working-tool icon on mobile touch!
(function initCursorTrail() {
  const COLORS = { spring: "#9BE09E", summer: "#F2C14E", autumn: "#E09B4A", winter: "#CBE8FF" };
  const TOOL_SVG = {
    autumn: `<svg viewBox="0 0 32 32"><g transform="rotate(-30 16 16)"><rect x="2" y="12" width="16" height="6" rx="3" fill="#FFF" stroke="#111813" stroke-width="1.8"/><rect x="15" y="8.5" width="11" height="11" rx="2.5" fill="#FF6A2B" stroke="#111813" stroke-width="1.8"/></g></svg>`,
    winter: `<svg viewBox="0 0 32 32"><g transform="rotate(-30 16 16)"><rect x="2" y="9" width="11" height="13" rx="2" fill="#2563EB" stroke="#111813" stroke-width="1.8"/><circle cx="6.5" cy="15" r="3.2" fill="#FFF"/><rect x="13" y="14" width="13" height="3.5" rx="1.5" fill="#C88A4B" stroke="#111813" stroke-width="1.6"/></g></svg>`,
    spring: `<svg viewBox="0 0 32 32"><g transform="rotate(-30 16 16)"><path d="M8 7v17" stroke="#111813" stroke-width="3.4" stroke-linecap="round"/><path d="M2 9h6M2 13h6M2 17h6M2 21h6" stroke="#111813" stroke-width="2" stroke-linecap="round"/><rect x="8" y="14" width="20" height="3.5" rx="1.5" fill="#C88A4B" stroke="#111813" stroke-width="1.6"/></g></svg>`,
    summer: `<svg viewBox="0 0 32 32"><g transform="rotate(-20 16 16)"><path d="M2 12C6 6 14 5 18 10L14 13C11 10 6 10 2 12Z" fill="#FFF" stroke="#111813" stroke-width="1.8"/><path d="M16 11L28 27" stroke="#C88A4B" stroke-width="3.2" stroke-linecap="round"/></g></svg>`,
  };
  const ghost = document.createElement("div");
  ghost.className = "touch-tool-ghost";
  document.body.appendChild(ghost);
  let ghostTimer = null;
  let swing = false;

  const showTouchTool = (x, y) => {
    if (document.body.classList.contains("is-a11y")) return;
    swing = !swing;
    ghost.innerHTML = TOOL_SVG[currentSeason] || TOOL_SVG.autumn;
    ghost.style.left = x + "px";
    ghost.style.top = (y - 10) + "px";
    ghost.style.transform = `translate(-50%, -140%) rotate(${swing ? -52 : -22}deg) scale(1.06)`;
    ghost.classList.add("is-show");
    clearTimeout(ghostTimer);
    ghostTimer = setTimeout(() => ghost.classList.remove("is-show"), 420);
  };

  let last = 0;
  let pressed = false;
  const spawn = (x, y, hot, isTouch = false) => {
    const dot = document.createElement("span");
    dot.className = "cursor-spark" + (hot ? " cursor-spark--hot" : "") + (isTouch ? " cursor-spark--touch" : "");
    // Offset touch sparks ~38px above finger so thumb never hides them!
    dot.style.left = (x + (isTouch ? (Math.random() - 0.5) * 26 : 0)) + "px";
    dot.style.top = (y - (isTouch ? 38 : 0)) + "px";
    dot.style.background = COLORS[currentSeason] || "#E09B4A";
    document.body.appendChild(dot);
    const spread = isTouch ? 52 : (hot ? 38 : 20);
    requestAnimationFrame(() => {
      dot.style.transform = `translate(${(Math.random() - 0.5) * spread}px, ${(isTouch ? -24 : (hot ? 18 : 10)) + (Math.random() - 0.5) * 24}px) scale(0.18)`;
      dot.style.opacity = "0";
    });
    setTimeout(() => dot.remove(), 650);
  };
  window.addEventListener("pointerdown", (e) => {
    if (document.body.classList.contains("is-a11y")) return;
    const isTouch = e.pointerType === "touch";
    pressed = true;
    document.body.classList.add("is-pressing");
    if (isTouch) showTouchTool(e.clientX, e.clientY);
    for (let i = 0; i < (isTouch ? 7 : 8); i++) spawn(e.clientX, e.clientY, true, isTouch);
  }, { passive: true, capture: true });
  const endPress = () => { pressed = false; document.body.classList.remove("is-pressing"); };
  window.addEventListener("pointerup", endPress, { passive: true, capture: true });
  window.addEventListener("pointercancel", endPress, { passive: true, capture: true });
  window.addEventListener("pointermove", (e) => {
    if (document.body.classList.contains("is-a11y")) return;
    const isTouch = e.pointerType === "touch";
    const hot = pressed || isTouch;
    const now = performance.now();
    if (now - last < (hot ? 16 : 42)) return;
    last = now;
    if (isTouch) showTouchTool(e.clientX, e.clientY);
    spawn(e.clientX, e.clientY, hot, isTouch);
    if (hot) spawn(e.clientX + (Math.random() - 0.5) * 18, e.clientY + (Math.random() - 0.5) * 14, true, isTouch);
  }, { passive: true, capture: true });
  window.addEventListener("touchmove", (e) => {
    if (document.body.classList.contains("is-a11y") || !e.touches.length) return;
    const now = performance.now();
    if (now - last < 22) return;
    last = now;
    const t = e.touches[0];
    showTouchTool(t.clientX, t.clientY);
    spawn(t.clientX, t.clientY, true, true);
    spawn(t.clientX + (Math.random() - 0.5) * 20, t.clientY, true, true);
  }, { passive: true, capture: true });
})();

window.addEventListener("DOMContentLoaded", () => {
  // Preload all 4 seasonal Nikolay cutouts so outfit swaps are 100% instant & synced!
  SEASONS_ORDER.forEach((k) => { const im = new Image(); im.src = `assets/nikolas_${k}.png`; });
  detectConnectionMode();
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  animateParticles();
  setSeason(currentSeason);
  initBuddyWidget();

  document.querySelectorAll(".season-btn").forEach((b) => {
    b.addEventListener("click", () => setSeason(b.dataset.season));
  });

  // Accessible / Low-Vision Mode toggle (larger text + pause background motion)
  const applyA11y = (on) => {
    document.body.classList.toggle("is-a11y", on);
    const btn = document.getElementById("a11y-toggle");
    if (btn) btn.textContent = on ? "Аа · Обычный вид" : "Аа · Крупнее";
    ["vid-a", "vid-b"].forEach((id) => {
      const v = document.getElementById(id);
      if (!v) return;
      if (on) v.pause();
      else if (v.classList.contains("is-active")) v.play().catch(() => {});
    });
    localStorage.setItem("nikolas_a11y", on ? "1" : "0");
  };
  if (localStorage.getItem("nikolas_a11y") === "1") applyA11y(true);
  const a11yBtn = document.getElementById("a11y-toggle");
  if (a11yBtn) a11yBtn.addEventListener("click", () => applyA11y(!document.body.classList.contains("is-a11y")));

  const baRange = document.getElementById("ba-range");
  baRange.addEventListener("input", () => {
    const v = Number(baRange.value);
    document.getElementById("ba-before").style.clipPath = `inset(0 ${100 - v}% 0 0)`;
    document.getElementById("ba-divider").style.left = `${v}%`;
  });

  document.querySelectorAll("#urgency-chips .chip").forEach((ch) => {
    ch.addEventListener("click", () => {
      document.querySelectorAll("#urgency-chips .chip").forEach((x) => x.classList.remove("is-active"));
      ch.classList.add("is-active");
      selectedUrgency = ch.dataset.urg;
      document.getElementById("target-date").hidden = (selectedUrgency !== "К конкретной дате");
      updateEstimate();
    });
  });

  document.querySelectorAll("#complexity-chips .chip").forEach((ch) => {
    ch.addEventListener("click", () => {
      document.querySelectorAll("#complexity-chips .chip").forEach((x) => x.classList.remove("is-active"));
      ch.classList.add("is-active");
      complexityMult = Number(ch.dataset.mult);
      updateEstimate();
    });
  });

  document.querySelectorAll("#snt-chips .chip").forEach((ch) => {
    ch.addEventListener("click", () => {
      document.querySelectorAll("#snt-chips .chip").forEach((x) => x.classList.remove("is-active"));
      ch.classList.add("is-active");
      selectedSnt = ch.dataset.snt;
      travelFee = Number(ch.dataset.travel || 0);
      document.getElementById("snt-custom").hidden = (selectedSnt !== "Другое СНТ");
      updateEstimate();
    });
  });

  ["volume-range", "discount-check", "client-name", "client-contact", "client-comment", "snt-custom", "plot-number", "target-date"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateEstimate);
  });

  document.getElementById("photo-input").addEventListener("change", (e) => {
    uploadedFiles = Array.from(e.target.files || []).slice(0, 3);
    const prev = document.getElementById("photo-previews");
    prev.innerHTML = "";
    uploadedFiles.forEach((f) => {
      const div = document.createElement("div");
      div.className = "photo-thumb";
      div.innerHTML = `<img src="${URL.createObjectURL(f)}" alt="Фото" />`;
      prev.appendChild(div);
    });
    updateEstimate();
  });

  const formLoadedAt = Date.now();
  let lastSubmitAt = 0;

  document.getElementById("lead-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const st = document.getElementById("lead-status");
    st.hidden = false;

    // Anti-spam 1: Honeypot check
    if (document.getElementById("hp-website").value.trim() !== "") return;
    // Anti-spam 2: Too-fast bot submit (< 2.5s)
    if (Date.now() - formLoadedAt < 2500) {
      st.className = "lead-status is-dup";
      st.textContent = "Подождите пару секунд перед отправкой заявки.";
      return;
    }
    // Anti-spam 3: 60s cooldown against accidental double-click / spam
    if (Date.now() - lastSubmitAt < 60000) {
      st.className = "lead-status is-dup";
      st.textContent = "Заявка уже отправлена. Повторно можно отправить через минуту.";
      return;
    }
    // Anti-spam 4: Hourly cap (max 3 leads/hour per browser)
    const hourLog = JSON.parse(localStorage.getItem("nikolas_hour_log") || "[]").filter((ts) => Date.now() - ts < 3600000);
    if (hourLog.length >= 3) {
      st.className = "lead-status is-dup";
      st.textContent = "Лимит 3 заявки в час. Если срочно — позвоните Николаю напрямую: +7 (966) 131-69-98.";
      return;
    }

    const contact = document.getElementById("client-contact").value.trim().toLowerCase();
    const recent = JSON.parse(localStorage.getItem("nikolas_recent_leads") || "{}");
    lastSubmitAt = Date.now();
    hourLog.push(lastSubmitAt);
    localStorage.setItem("nikolas_hour_log", JSON.stringify(hourLog));

    // Trigger Red Lancer X "Выдвинулся!" animation!
    const lancer = document.getElementById("lancer-stage");
    const buddy = document.getElementById("nikolas-buddy");
    if (lancer && !document.body.classList.contains("is-a11y")) {
      buddy.style.opacity = "0";
      lancer.classList.remove("is-driving");
      void lancer.offsetWidth;
      lancer.classList.add("is-driving");
      setTimeout(() => {
        lancer.classList.remove("is-driving");
        buddy.style.opacity = "1";
      }, 2600);
    }

    if (recent[contact]) {
      st.className = "lead-status is-dup";
      st.textContent = `⚠️ Повторная заявка с контакта ${contact} (уже была в ${recent[contact]}). В CRM Николая пометится как повторная.`;
    } else {
      recent[contact] = new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
      localStorage.setItem("nikolas_recent_leads", JSON.stringify(recent));
      st.className = "lead-status";
      st.textContent = `✅ Принял! Считайте, уже выдвинулся (${uploadedFiles.length} фото). После подключения VPS заявка сразу улетит в Telegram Николаю и в Google Таблицу.`;
    }
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) en.target.classList.add("is-visible"); });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
});

// Community Growing Guest Canvas ("Полотно соседей · Участки и коллабы")
(function initGuestWall() {
  const cv = document.getElementById("guest-canvas");
  if (!cv) return;
  const c = cv.getContext("2d");
  const cntEl = document.getElementById("wall-guests-cnt");
  const saveBtn = document.getElementById("wall-save-btn");
  const undoBtn = document.getElementById("wall-undo-btn");
  const eraserBtn = document.getElementById("wall-eraser-btn");
  const vertTrack = document.getElementById("mag-vert-track");
  const vertKnob = document.getElementById("mag-vert-knob");
  const wiperBar = document.getElementById("mag-wiper-bar");
  const pointsEl = document.getElementById("wall-points-val");
  const stampTreeBtn = document.getElementById("wall-stamp-tree");
  const stampTeaBtn = document.getElementById("wall-stamp-tea");
  const statusEl = document.getElementById("wall-status");
  const gridEl = document.getElementById("wall-plots-grid");
  const modeBadge = document.getElementById("wall-mode-badge");
  const authorIn = document.getElementById("wall-author");
  const contactIn = document.getElementById("wall-contact");
  const sizeIn = document.getElementById("wall-size");

  let color = "#18261E";
  let isEraser = false;
  let drawing = false;
  let lastPt = null;
  let collabId = null;
  let baseImg = "";
  let lastWipeY = 0;
  let undoStack = [];
  let neighborPts = Number(localStorage.getItem("nikolas_neighbor_pts") || "3");
  let plots = [];
  try { plots = JSON.parse(localStorage.getItem("nikolas_wall_plots_v2") || "[]"); } catch {}
  if (pointsEl) pointsEl.textContent = String(neighborPts);
  const pushUndo = () => {
    try {
      undoStack.push(cv.toDataURL("image/png"));
      if (undoStack.length > 15) undoStack.shift();
    } catch {}
  };

  const restoreBase = () => {
    c.clearRect(0, 0, cv.width, cv.height);
    if (baseImg) {
      const im = new Image();
      im.onload = () => c.drawImage(im, 0, 0, cv.width, cv.height);
      im.src = baseImg;
    }
  };

  const renderPlots = () => {
    if (cntEl) cntEl.textContent = String(plots.length);
    if (!gridEl) return;
    gridEl.innerHTML = plots.map((p, idx) => `
      <article class="wall-plot-card" style="animation-delay:${Math.min(idx * 0.05, 0.35)}s">
        <img src="${p.img}" alt="${p.author}" loading="lazy" />
        <div class="wall-plot-card__foot">
          <div>
            <strong>${p.author}</strong>
            ${p.collabs > 0 ? `<span style="color:#D95B2B;font-weight:600;"> · 🤝 +${p.collabs}</span>` : ""}
          </div>
          <button type="button" class="wall-collab-btn" data-collab="${p.id}">🤝 Коллаб</button>
        </div>
      </article>
    `).join("");
    gridEl.querySelectorAll("[data-collab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = plots.find((x) => x.id === btn.dataset.collab);
        if (!target) return;
        collabId = target.id;
        baseImg = target.img;
        if (modeBadge) modeBadge.textContent = `🤝 Коллаб: ${target.author}`;
        if (saveBtn) saveBtn.textContent = "Сохранить коллаб ✓";
        restoreBase();
        cv.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  };
  renderPlots();

  document.querySelectorAll("#wall-colors .wall-swatch").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll("#wall-colors .wall-swatch").forEach((x) => x.classList.remove("is-active"));
      b.classList.add("is-active");
      isEraser = false;
      eraserBtn?.classList.remove("is-active");
      color = b.dataset.col || "#18261E";
    });
  });

  eraserBtn?.addEventListener("click", () => {
    isEraser = !isEraser;
    eraserBtn.classList.toggle("is-active", isEraser);
  });

  undoBtn?.addEventListener("click", () => {
    const prev = undoStack.pop();
    c.clearRect(0, 0, cv.width, cv.height);
    if (prev) {
      const im = new Image();
      im.onload = () => c.drawImage(im, 0, 0, cv.width, cv.height);
      im.src = prev;
    }
  });

  // Stamp bonuses using Neighbor Points
  const placeStamp = (emoji) => {
    if (neighborPts <= 0) {
      if (statusEl) statusEl.textContent = "⭐ Поинты закончились — позовите соседа или оставьте заказ у Николая!";
      return;
    }
    pushUndo();
    neighborPts -= 1;
    localStorage.setItem("nikolas_neighbor_pts", String(neighborPts));
    if (pointsEl) pointsEl.textContent = String(neighborPts);
    c.save();
    c.font = "40px serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(emoji, 80 + Math.random() * (cv.width - 160), 60 + Math.random() * (cv.height - 120));
    c.restore();
  };
  stampTreeBtn?.addEventListener("click", () => placeStamp("🌲"));
  stampTeaBtn?.addEventListener("click", () => placeStamp("☕"));

  // Vertical Up & Down magnetic eraser rail (works identically on desktop mouse & mobile touch!)
  let wiping = false;
  const applyWipeAtY = (clientY) => {
    if (!vertTrack) return;
    const rect = vertTrack.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    const curY = (pct / 100) * cv.height;
    const y1 = Math.min(lastWipeY, curY) - 7;
    const h = Math.abs(curY - lastWipeY) + 15;
    c.clearRect(0, Math.max(0, y1), cv.width, h);
    if (vertKnob) vertKnob.style.top = `${Math.max(8, Math.min(92, pct))}%`;
    if (wiperBar) {
      wiperBar.style.top = pct + "%";
      wiperBar.classList.add("is-wiping");
    }
    lastWipeY = curY;
  };
  vertTrack?.addEventListener("pointerdown", (e) => {
    pushUndo();
    wiping = true;
    vertTrack.setPointerCapture(e.pointerId);
    const rect = vertTrack.getBoundingClientRect();
    lastWipeY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)) * cv.height;
    applyWipeAtY(e.clientY);
  });
  vertTrack?.addEventListener("pointermove", (e) => { if (wiping) applyWipeAtY(e.clientY); });
  const endWipe = () => { wiping = false; if (wiperBar) setTimeout(() => wiperBar.classList.remove("is-wiping"), 260); };
  vertTrack?.addEventListener("pointerup", endWipe);
  vertTrack?.addEventListener("pointercancel", endWipe);

  const getPt = (e) => {
    const r = cv.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * cv.width, y: ((e.clientY - r.top) / r.height) * cv.height };
  };

  cv.addEventListener("pointerdown", (e) => {
    pushUndo();
    drawing = true;
    cv.setPointerCapture(e.pointerId);
    lastPt = getPt(e);
  });
  cv.addEventListener("pointermove", (e) => {
    if (!drawing || !lastPt) return;
    const p = getPt(e);
    c.save();
    if (isEraser) {
      c.globalCompositeOperation = "destination-out";
      c.lineWidth = Math.max(14, Number(sizeIn?.value || 4) * 2.5);
    } else {
      c.strokeStyle = color;
      c.lineWidth = Number(sizeIn?.value || 4);
    }
    c.lineCap = "round";
    c.lineJoin = "round";
    c.beginPath();
    c.moveTo(lastPt.x, lastPt.y);
    c.lineTo(p.x, p.y);
    c.stroke();
    c.restore();
    lastPt = p;
  });
  cv.addEventListener("pointerup", () => { drawing = false; lastPt = null; });
  cv.addEventListener("pointercancel", () => { drawing = false; lastPt = null; });

  saveBtn?.addEventListener("click", () => {
    const img = cv.toDataURL("image/png");
    const author = (authorIn?.value || "").trim() || `Участок #${plots.length + 1}`;
    const contact = (contactIn?.value || "").trim();
    if (collabId) {
      const target = plots.find((x) => x.id === collabId);
      if (target) {
        target.img = img;
        target.collabs = (target.collabs || 0) + 1;
      }
    } else {
      plots.unshift({ id: "p_" + Date.now(), author, contact, img, collabs: 0 });
      plots = plots.slice(0, 24);
    }
    localStorage.setItem("nikolas_wall_plots_v2", JSON.stringify(plots));
    if (statusEl) statusEl.textContent = `✓ «${author}» сохранён на доске${contact ? " · контакт записан на модерацию" : ""}!`;
    collabId = null;
    baseImg = "";
    if (modeBadge) modeBadge.textContent = "✨ Новый участок";
    if (saveBtn) saveBtn.textContent = "Отправить на стену ✓";
    if (authorIn) authorIn.value = "";
    if (contactIn) contactIn.value = "";
    c.clearRect(0, 0, cv.width, cv.height);
    renderPlots();
  });
})();
