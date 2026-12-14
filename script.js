document.addEventListener("DOMContentLoaded", () => {
  const bootOverlay = document.getElementById("bootOverlay");
  const breachBox = document.getElementById("hudBreachBox");
  const skipBootBtn = document.getElementById("skipBootBtn");
  const replayBootBtn = document.getElementById("replayBootBtn");
  const langToggleBtn = document.getElementById("langToggleBtn");
  const tickBar = document.getElementById("tickBar");
  const hudPercent = document.getElementById("hudPercent");
  const hudMainTitle = document.getElementById("hudMainTitle");
  const hudSubCode = document.getElementById("hudSubCode");
  const hudMeterText = document.getElementById("hudMeterText");
  const bootTopStatus = document.getElementById("bootTopStatus");
  const hexLogItems = document.querySelectorAll("#hexLogList li");
  const flickerElements = document.querySelectorAll(".flicker-text");
  const heroHeadline = document.getElementById("heroHeadline");

  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
  const lightboxPrevBtn = document.getElementById("lightboxPrevBtn");
  const lightboxNextBtn = document.getElementById("lightboxNextBtn");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxFallback = document.getElementById("lightboxFallback");
  const lightboxFallbackTitle = document.getElementById("lightboxFallbackTitle");
  const lightboxFallbackSub = document.getElementById("lightboxFallbackSub");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxDesc = document.getElementById("lightboxDesc");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const TOTAL_TICKS = 25;
  const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*";
  const INTRO_SEEN_KEY = "yujin_portfolio_intro_seen_v3";
  let uplinkTimer = null;
  let bootAutoCloseTimer = null;
  let sparkleDelayTimer = null;

  let currentLang = "ko";
  try {
    if (localStorage.getItem("portfolio_lang") === "en") currentLang = "en";
  } catch (_) {}

  const I18N = {
    ko: {
      doc_title: "강유진 | 보안 엔지니어 포트폴리오",
      nav_domain: "관심분야",
      nav_hobby: "취미",
      nav_practice: "보안관련 실습",
      nav_strengths: "장점 및 강점",
      nav_purpose: "페이지의 대상과 목적",
      btn_replay: "↻ 인트로 다시보기",
      lang_btn: "🌐 EN",
      attack_word: "공격",
      vuln_word: "취약점",
      headline_html:
        '더 큰 <span class="glitch-word" id="heroAttackWord" data-text="공격">공격</span>엔 더 큰 <span class="neon-sparkle-word" id="heroDefenseWord">방어</span>를,<br />' +
        '<span class="glitch-word" id="heroVulnWord" data-text="취약점">취약점</span>을 가장 강력한 강점으로 바꿀 <strong class="neon-sparkle-word hero-name" id="heroNameWord">강유진</strong>입니다',
      hero_lead:
        "보안 기초 역량을 바탕으로 보안 엔지니어를 준비하고 있으며, 정보통신보안과 함께 우주방산 분야에도 관심을 넓혀가며 실습과 검증 기록을 쌓고 있습니다.",
      cert_1: "네트워크관리사 2급",
      cert_2: "리눅스 마스터 2급",
      cert_3: "SQLD",
      cert_4: "운전면허",
      strip1_code: "소개 · 관심분야",
      strip1_text: "보안 솔루션 엔지니어 · 모의해킹 및 취약점 분석·진단 · 우주방산",
      strip2_code: "활동 · 보안관련 실습",
      strip2_text: "랜섬웨어 암호화 원리 분석 및 격리 환경 복구 실습 · Cisco Packet Tracer 실습",
      strip3_code: "장점 및 강점",
      strip3_text: "집요함 · 침착함 · 협동심",
      domain_title: "관심분야",
      f1_title: "보안 솔루션 엔지니어",
      f1_desc: "보안 체계 구축 및 운영 대응",
      f2_title: "모의해킹 및 취약점 분석 및 진단",
      f2_desc: "취약점 재현·원인 분석·진단",
      f3_title: "우주방산",
      f3_desc: "위성·항공·국방 보안 관심",
      hobby_title: "취미",
      h1_title: "퍼즐 맞추기 · 루미큐브",
      h1_desc:
        "조각을 하나하나 맞추며 완성되어가는 퍼즐에 성취감을 느끼고, 숫자 패턴의 규칙을 찾아 공략법을 찾아낸 것에 뿌듯함을 느낍니다. (사진은 지난 1년동안 사용한 루미큐브 게임 계정입니다)",
      h2_title: "별 관측",
      h2_desc:
        "고등학교 시절부터 항공우주 분야에 깊은 관심을 가지고 별관측 동아리를 직접 만들어 맑은 밤마다 별자리를 관측했습니다. 현재도 당시 동아리 친구들과 꾸준히 만나 천문대를 방문하는 등 밤하늘 관측을 이어가며 분야에 대한 탐구심을 넓히고 있습니다. (사진은 동아리 별관측 중 찍은 사진입니다)",
      practice_title: "보안관련 실습",
      toggle_all_open: "전체 로그 접기",
      toggle_all_closed: "전체 로그 펼치기",
      log_btn_open: "상세 로그 접기",
      log_btn_closed: "상세 검증 로그 보기",
      p1_title: "랜섬웨어 암호화 원리 분석 및 격리 환경 복구 실습",
      p1_summary:
        "C·OpenSSL(-lcrypto, -lssl)·POSIX 스레드(-pthread) 기반의 dkuware 암호·복호화 실습 코드를 구현하고, 멀티스레드 동기화(mutex)와 AES-128 블록 암호화 로직을 격리된 VM 환경에서 검증한 뒤 스냅샷으로 원복했습니다.",
      p1_proof: "VM 스냅샷 검증 및 원복 완료",
      p1_log:
        "격리된 가상머신 환경에서 암호화 및 복호화 동작을 확인한 뒤 스냅샷으로 복구해 외부 유출이나 잔여 변경 없이 실습을 마무리했습니다.",
      p2_title: "Cisco Packet Tracer 기반 계층 통신·라우팅·접근제어 검증 실습",
      p2_summary:
        "PC 간 다양한 조건의 토폴로지와 VLAN 분리, RIP·EIGRP·OSPF 라우팅 및 Access-Lists(deny/permit)를 구성해 통신 흐름과 제로트러스트 기초를 파악해서 검증 완료 했습니다.",
      p2_proof: "VLAN·라우팅·ACL 통신 검증 완료",
      p2_log:
        "7계층 장비 작동 과정과 동적 라우팅 경로를 추적하고, Access-Lists(deny/permit) 정책에 따른 세그먼트 간 패킷 차단·허용 결과를 검증했습니다.",
      strength_title: "장점 및 강점",
      s1_keyword: "집요함",
      s1_desc:
        "유럽 여행 중 당일 열차가 고장으로 취소되는 돌발 상황이 발생했습니다. 처음에는 주변 사람들로부터 재예매 외에는 방법이 없다는 답변을 들었지만, 이에 쉽게 포기하지 않고 여러 사람에게 거듭 문의하고 관련 정보를 직접 검색하는 한편, 안내 데스크까지 찾아가 해결 방법을 확인했습니다. 그 결과, 열차 취소 증명서를 발급받아 추가 비용 없이 가장 빠른 다음 열차에 탑승할 수 있었습니다.",
      s1_proof: "티켓 변경 확인 서류",
      s1_log: "단편적 추측보다 집요한 직접 확인과 근거 확보로 돌파한 사례입니다.",
      s2_keyword: "침착함",
      s2_desc:
        "예상치 못하게 귀가하는 마지막 기차를 놓치는 상황에서 가장 먼저 당황한 일행을 진정시키고, 안내 데스크에서 환불 절차를 확인한 뒤 대체 교통편을 신속하게 확보해 무사히 귀가했습니다.",
      s2_proof: "우선순위 설정 및 우회 귀가",
      s2_log: "긴급 상황에서도 침착하게 상황 공유·일부 환불·대체 노선 확보 순으로 문제를 해결했습니다.",
      s3_keyword: "협동심",
      s3_desc:
        "정보통신 관련 문제를 조사하고 해결 방안을 논의해 발표 영상을 제작하는 팀 과제에서 영상 편집을 담당했습니다. 단순히 발표 영상을 이어 붙이는 역할에 그치지 않고, 추가 참고 영상을 삽입하고 자막을 제작하는 한편 발표 자료의 오류까지 검토·수정했습니다. 그 결과 완성도 높은 결과물을 제출해 팀원 모두 좋은 평가를 받을 수 있었습니다.",
      s3_link: "▶ 팀플 영상 링크 ↗",
      s3_thumb_badge: "▶ YouTube 영상 바로보기 ↗",
      s3_log:
        "주어진 역할과 업무 범위에 안주하지 않고, 결과물의 완성도를 높이기 위해 스스로 개선점을 찾아 추가적인 노력을 기울였습니다.",
      purpose_label: "페이지의 대상과 목적",
      purpose_body:
        "<strong>대상과 목적:</strong> 문제를 분석하고 해결하는 과정을 즐기는 끈기있는 사람이라는 것을 보여 줍니다. &nbsp;·&nbsp; " +
        "<strong>공개정보:</strong> 관심분야 · 취미 · 보안관련 실습 · 장점 및 관점 &nbsp;·&nbsp; " +
        "<strong>비공개 정보:</strong> 전화번호 · 집 주소 · 개인계정 정보",
      photo_desc_rummikub: "지난 1년 동안 숫자 패턴과 조합 공략법을 연구하며 사용한 루미큐브 게임 계정 화면입니다.",
      photo_desc_stargazing: "직접 창설한 별관측 동아리 활동 중 맑은 밤하늘의 별자리를 관측하며 촬영한 사진입니다.",
      photo_desc_ransom1: "격리된 VM 환경에서 C·OpenSSL·pthread 기반 암호화 동작을 검증한 실습 화면 1입니다.",
      photo_desc_ransom2: "복호화 검증 및 VM 스냅샷 원복을 통해 잔여 변경 없이 마무리한 실습 화면 2입니다.",
      photo_desc_cisco1: "VLAN 분리와 RIP·EIGRP·OSPF 동적 라우팅 토폴로지를 구성해 검증한 Cisco Packet Tracer 실습 화면 1입니다.",
      photo_desc_cisco2: "Access-Lists(deny/permit) 정책에 따른 세그먼트 간 패킷 차단·허용 결과를 확인한 실습 화면 2입니다.",
      photo_desc_ticket: "유럽 여행 중 열차 고장 취소 당시 안내 데스크에 직접 문의해 발급받은 열차 취소 및 대체 탑승 확인 서류입니다.",
    },
    en: {
      doc_title: "Yujin Kang | Security Engineer Portfolio",
      nav_domain: "Interests",
      nav_hobby: "Hobbies",
      nav_practice: "Practice",
      nav_strengths: "Strengths",
      nav_purpose: "Purpose",
      btn_replay: "↻ Replay Intro",
      lang_btn: "🌐 KR",
      attack_word: "Attacks",
      vuln_word: "Vulnerabilities",
      headline_html:
        'Bigger <span class="neon-sparkle-word" id="heroDefenseWord">Defense</span> for Bigger <span class="glitch-word" id="heroAttackWord" data-text="Attacks">Attacks</span>,<br />' +
        '<strong class="neon-sparkle-word hero-name" id="heroNameWord">Yujin Kang</strong> Turning <span class="glitch-word" id="heroVulnWord" data-text="Vulnerabilities">Vulnerabilities</span> into Strength',
      hero_lead:
        "Preparing for a Security Engineer role built on core defensive fundamentals, expanding verification records across telecom and aerospace/defense security.",
      cert_1: "Network Admin Lv.2",
      cert_2: "Linux Master Lv.2",
      cert_3: "SQLD",
      cert_4: "Driver's License",
      strip1_code: "INTRO · INTERESTS",
      strip1_text: "Security Solutions Engineer · Pentest & Vulnerability Analysis · Aerospace",
      strip2_code: "ACTIVITY · LABS",
      strip2_text: "Ransomware Crypto/Recovery VM Lab · Cisco Packet Tracer Lab",
      strip3_code: "STRENGTHS",
      strip3_text: "Persistence · Composure · Teamwork",
      domain_title: "Interest Fields",
      f1_title: "Security Solutions Engineer",
      f1_desc: "Defense setup & incident response",
      f2_title: "Penetration Testing & Vulnerability Analysis",
      f2_desc: "Vulnerability reproduction & audit",
      f3_title: "Aerospace & Defense",
      f3_desc: "Satellite, aviation & defense security",
      hobby_title: "Hobbies",
      h1_title: "Puzzles · Rummikub",
      h1_desc: "Building focus and pattern logic through pieces and tile sets. (Rummikub account used over the past year)",
      h2_title: "Stargazing",
      h2_desc: "Founded an astronomy club in high school and continue stargazing at observatories to expand curiosity in aerospace.",
      practice_title: "Security Practice",
      toggle_all_open: "Collapse All Logs",
      toggle_all_closed: "Expand All Logs",
      log_btn_open: "Hide Log",
      log_btn_closed: "View Verification Log",
      p1_title: "Ransomware Encryption Analysis & Isolated VM Recovery Lab",
      p1_summary:
        "Implemented C + OpenSSL (-lcrypto, -lssl) + pthread dkuware encryption/decryption code with mutex and AES-128 logic, and verified VM snapshot rollback.",
      p1_proof: "VM Snapshot Verified",
      p1_log:
        "Verified encryption and decryption behavior inside an isolated VM and restored the snapshot with zero residual changes.",
      p2_title: "Cisco Packet Tracer Layered Routing & Access-Control Lab",
      p2_summary:
        "Configured multi-PC topologies, VLANs, RIP/EIGRP/OSPF routing, and Access-Lists (deny/permit) to verify Zero Trust traffic control.",
      p2_proof: "VLAN, Routing & ACL Verified",
      p2_log:
        "Traced device operations and dynamic routing paths while verifying inter-segment packet filtering under Access-Lists.",
      strength_title: "Core Strengths",
      s1_keyword: "Persistence",
      s1_desc:
        "When a canceled European train was told to require re-booking, I checked further, obtained a cancellation certificate, and boarded the next train at no extra cost.",
      s1_proof: "Ticket Change Certificate",
      s1_log: "Resolved the issue by verifying facts and securing proof rather than relying on assumptions.",
      s2_keyword: "Composure",
      s2_desc:
        "After missing the last train home, I calmed my companion, checked refund procedures at the desk, and quickly secured alternative transport to return safely.",
      s2_proof: "Prioritized Reroute",
      s2_log: "Stayed calm under urgency and executed status sharing, partial refund, and fallback routing.",
      s3_keyword: "Teamwork",
      s3_desc:
        "In an ICT team video project, I added reference clips, subtitles, and slide/material error fixes beyond basic editing so the whole team earned top marks.",
      s3_link: "▶ Team Video Link ↗",
      s3_thumb_badge: "▶ Watch on YouTube ↗",
      s3_log: "Went beyond assigned scope to fix errors and elevate team quality.",
      purpose_label: "Purpose & Audience",
      purpose_body:
        "<strong>Purpose:</strong> Demonstrates a persistent problem solver who enjoys analyzing and resolving challenges. &nbsp;·&nbsp; " +
        "<strong>Public Info:</strong> Interests · Hobbies · Security Practice · Strengths &amp; Perspective &nbsp;·&nbsp; " +
        "<strong>Private Info:</strong> Phone number · Home address · Personal account credentials",
      photo_desc_rummikub: "My Rummikub game account used over the past year while practicing number pattern strategies.",
      photo_desc_stargazing: "Photo taken during a clear-night constellation observation session with the astronomy club I founded.",
      photo_desc_ransom1: "Isolated VM lab screenshot 1 verifying C, OpenSSL, and pthread encryption behavior.",
      photo_desc_ransom2: "Isolated VM lab screenshot 2 verifying decryption and clean VM snapshot restoration.",
      photo_desc_cisco1: "Cisco Packet Tracer lab screenshot 1 verifying VLAN segmentation and RIP/EIGRP/OSPF routing.",
      photo_desc_cisco2: "Cisco Packet Tracer lab screenshot 2 verifying inter-segment packet filtering via Access-Lists.",
      photo_desc_ticket: "Official train cancellation and re-boarding certificate obtained at the station desk in Europe.",
    },
  };

  function runTypeFlicker(element, finalText, duration = 760) {
    if (!element || prefersReducedMotion.matches) {
      if (element) {
        element.textContent = finalText;
        element.setAttribute("data-text", finalText);
      }
      return;
    }

    const startTime = performance.now();
    function update(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const lockedCount = Math.floor(progress * finalText.length);
      let output = "";

      for (let i = 0; i < finalText.length; i++) {
        const ch = finalText[i];
        if (ch === " " || ch === "/" || ch === ":" || i < lockedCount) {
          output += ch;
        } else {
          output += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }

      element.textContent = output;
      element.setAttribute("data-text", output);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = finalText;
        element.setAttribute("data-text", finalText);
      }
    }
    requestAnimationFrame(update);
  }

  function triggerHeroHighlight() {
    if (sparkleDelayTimer) {
      clearTimeout(sparkleDelayTimer);
      sparkleDelayTimer = null;
    }

    const dict = I18N[currentLang];
    const heroAttackWord = document.getElementById("heroAttackWord");
    const heroVulnWord = document.getElementById("heroVulnWord");
    const heroDefenseWord = document.getElementById("heroDefenseWord");
    const heroNameWord = document.getElementById("heroNameWord");

    [heroDefenseWord, heroNameWord].forEach((el) => {
      if (el) el.classList.remove("is-sparkling");
    });

    [
      { el: heroAttackWord, text: dict.attack_word },
      { el: heroVulnWord, text: dict.vuln_word },
    ].forEach(({ el, text }) => {
      if (!el) return;
      el.classList.remove("is-glitching");
      void el.offsetWidth;
      el.classList.add("is-glitching");
      runTypeFlicker(el, text, 680);
    });

    sparkleDelayTimer = setTimeout(() => {
      [heroDefenseWord, heroNameWord].forEach((el) => {
        if (!el) return;
        el.classList.remove("is-sparkling");
        void el.offsetWidth;
        el.classList.add("is-sparkling");
      });
      sparkleDelayTimer = null;
    }, 740);
  }

  function applyLanguage(lang, runAnimation = false) {
    currentLang = lang === "en" ? "en" : "ko";
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang;
    document.title = dict.doc_title;

    try {
      localStorage.setItem("portfolio_lang", currentLang);
    } catch (_) {}

    if (langToggleBtn) {
      langToggleBtn.textContent = dict.lang_btn;
      langToggleBtn.setAttribute("aria-pressed", String(currentLang === "en"));
    }

    if (heroHeadline) {
      heroHeadline.innerHTML = dict.headline_html;
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll(".btn-log").forEach((btn) => {
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      btn.textContent = isOpen ? dict.log_btn_open : dict.log_btn_closed;
    });

    const masterBtn = document.getElementById("toggleAllBtn");
    if (masterBtn) {
      const allOpen = masterBtn.getAttribute("aria-expanded") === "true";
      masterBtn.textContent = allOpen ? dict.toggle_all_open : dict.toggle_all_closed;
    }

    if (lightboxModal && !lightboxModal.classList.contains("is-closed")) {
      renderLightboxItem();
    }

    if (runAnimation) {
      triggerHeroHighlight();
    } else {
      const heroDefenseWord = document.getElementById("heroDefenseWord");
      const heroNameWord = document.getElementById("heroNameWord");
      if (heroDefenseWord) heroDefenseWord.classList.add("is-sparkling");
      if (heroNameWord) heroNameWord.classList.add("is-sparkling");
    }
  }

  if (tickBar) {
    for (let i = 0; i < TOTAL_TICKS; i++) {
      const tick = document.createElement("span");
      tick.className = "tick";
      tickBar.appendChild(tick);
    }
  }
  const ticks = tickBar ? tickBar.querySelectorAll(".tick") : [];

  function markIntroSeen() {
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch (_) {}
  }

  function hasSeenIntro() {
    try {
      return sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function closeBootOverlay() {
    if (uplinkTimer) {
      clearInterval(uplinkTimer);
      uplinkTimer = null;
    }
    if (bootAutoCloseTimer) {
      clearTimeout(bootAutoCloseTimer);
      bootAutoCloseTimer = null;
    }
    markIntroSeen();
    if (bootOverlay) {
      bootOverlay.classList.add("is-hidden");
      bootOverlay.setAttribute("aria-hidden", "true");
    }
    triggerHeroHighlight();
  }

  function runSatcomSequence() {
    if (!bootOverlay) return;

    if (prefersReducedMotion.matches) {
      closeBootOverlay();
      return;
    }

    if (uplinkTimer) clearInterval(uplinkTimer);
    if (bootAutoCloseTimer) clearTimeout(bootAutoCloseTimer);

    bootOverlay.classList.remove("is-hidden", "is-granted");
    bootOverlay.removeAttribute("aria-hidden");
    if (breachBox) breachBox.classList.remove("is-granted");

    if (hudMainTitle) {
      hudMainTitle.classList.remove("is-granted");
      runTypeFlicker(hudMainTitle, "OVERRIDING...", 720);
    }
    if (hudMeterText) hudMeterText.textContent = "INJECTING PAYLOAD >";
    if (bootTopStatus) bootTopStatus.textContent = "STATUS: [ BREACHING LINK... ]";

    flickerElements.forEach((el) => {
      const targetText = el.getAttribute("data-final") || el.textContent;
      runTypeFlicker(el, targetText, 850);
    });

    ticks.forEach((t) => t.classList.remove("filled"));
    hexLogItems.forEach((li) => li.classList.remove("active"));

    let step = 0;

    uplinkTimer = setInterval(() => {
      step += 1;
      const pct = Math.min(100, Math.round((step / TOTAL_TICKS) * 100));

      if (ticks[step - 1]) ticks[step - 1].classList.add("filled");
      if (hudPercent) hudPercent.textContent = `${pct}%`;

      const logIdx = Math.floor(((step - 1) / TOTAL_TICKS) * hexLogItems.length);
      if (hexLogItems[logIdx]) hexLogItems[logIdx].classList.add("active");

      if (step >= TOTAL_TICKS) {
        clearInterval(uplinkTimer);
        uplinkTimer = null;

        bootOverlay.classList.add("is-granted");
        if (breachBox) breachBox.classList.add("is-granted");
        if (hudMainTitle) {
          hudMainTitle.classList.add("is-granted");
          runTypeFlicker(hudMainTitle, "ACCESS GRANTED", 360);
        }
        if (hudSubCode) {
          runTypeFlicker(hudSubCode, "SATELLITE ROOT SHELL SPAWNED // LEO-SAT-01 SECURED", 360);
        }
        if (hudMeterText) hudMeterText.textContent = "AEROSPACE PORTAL UNLOCKED >";
        if (bootTopStatus) bootTopStatus.textContent = "STATUS: [ ACCESS GRANTED ] 0 PII LEAKS";

        bootAutoCloseTimer = setTimeout(closeBootOverlay, 680);
      }
    }, 58);
  }

  applyLanguage(currentLang, false);

  if (!hasSeenIntro()) {
    runSatcomSequence();
  } else {
    closeBootOverlay();
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "ko" ? "en" : "ko", true);
    });
  }

  if (skipBootBtn) skipBootBtn.addEventListener("click", closeBootOverlay);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (bootOverlay && !bootOverlay.classList.contains("is-hidden")) {
        closeBootOverlay();
      } else if (lightboxModal && !lightboxModal.classList.contains("is-closed")) {
        closeLightbox();
      }
    } else if (lightboxModal && !lightboxModal.classList.contains("is-closed")) {
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    }
  });

  if (replayBootBtn) replayBootBtn.addEventListener("click", runSatcomSequence);

  /* ================= 사진 풀스크린급 팝업 & 마지막 장 이후 자동 복귀 ================= */
  let activeGalleryItems = [];
  let activeGalleryIdx = 0;

  function renderLightboxItem() {
    const item = activeGalleryItems[activeGalleryIdx];
    if (!item) return;

    const dict = I18N[currentLang];
    lightboxImg.style.display = "block";
    lightboxFallback.style.display = "none";
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.alt;

    if (lightboxDesc) {
      const descText = (item.descKey && dict[item.descKey]) || item.alt;
      lightboxDesc.textContent = descText;
    }

    const total = activeGalleryItems.length;
    const isMulti = total > 1;
    const isLast = activeGalleryIdx >= total - 1;

    lightboxPrevBtn.hidden = !isMulti || activeGalleryIdx === 0;
    lightboxNextBtn.hidden = !isMulti;

    if (isMulti && isLast) {
      lightboxNextBtn.classList.add("is-finish");
      lightboxNextBtn.setAttribute("aria-label", "마지막 사진 · 닫고 돌아가기");
      lightboxNextBtn.title = "클릭하면 닫고 웹사이트로 돌아갑니다";
    } else {
      lightboxNextBtn.classList.remove("is-finish");
      lightboxNextBtn.setAttribute("aria-label", "다음 사진");
      lightboxNextBtn.title = "다음 사진";
    }

    lightboxCounter.textContent = `${activeGalleryIdx + 1} / ${total}`;
  }

  lightboxImg.addEventListener("error", () => {
    const item = activeGalleryItems[activeGalleryIdx];
    lightboxImg.style.display = "none";
    lightboxFallback.style.display = "flex";
    lightboxFallbackTitle.textContent = item ? item.alt : "[ 사진 준비 중 ]";
    lightboxFallbackSub.textContent = item ? item.src : "";
  });

  function openLightbox(groupName, startIndex = 0) {
    const triggers = Array.from(
      document.querySelectorAll(`.photo-zoom-trigger[data-photo-group="${groupName}"]`)
    );
    activeGalleryItems = triggers.map((btn) => {
      const img = btn.querySelector("img");
      return {
        src: img ? img.getAttribute("src") : "",
        alt: img ? img.getAttribute("alt") : "",
        descKey: btn.getAttribute("data-photo-desc-key") || "",
      };
    });
    if (!activeGalleryItems.length) return;

    activeGalleryIdx = Math.max(0, Math.min(startIndex, activeGalleryItems.length - 1));
    renderLightboxItem();
    lightboxModal.classList.remove("is-closed");
    lightboxModal.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.add("is-closed");
    lightboxModal.setAttribute("aria-hidden", "true");
  }

  function stepLightbox(delta) {
    if (activeGalleryItems.length <= 1) return;
    const nextIdx = activeGalleryIdx + delta;

    if (nextIdx < 0) {
      return;
    }
    if (nextIdx >= activeGalleryItems.length) {
      closeLightbox();
      return;
    }

    activeGalleryIdx = nextIdx;
    renderLightboxItem();
  }

  document.querySelectorAll(".photo-zoom-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.getAttribute("data-photo-group");
      const idx = parseInt(btn.getAttribute("data-photo-index") || "0", 10);
      openLightbox(group, Number.isNaN(idx) ? 0 : idx);
    });
  });

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
  if (lightboxPrevBtn) lightboxPrevBtn.addEventListener("click", () => stepLightbox(-1));
  if (lightboxNextBtn) lightboxNextBtn.addEventListener("click", () => stepLightbox(1));

  /* ================= 상세 검증 로그 토글 + 지지직 닫기 효과 ================= */
  const logButtons = document.querySelectorAll(".btn-log");
  const toggleAllBtn = document.getElementById("toggleAllBtn");

  function setLogState(button, expand) {
    const targetId = button.getAttribute("aria-controls");
    const logPanel = document.getElementById(targetId);
    if (!logPanel) return;

    const dict = I18N[currentLang];
    button.setAttribute("aria-expanded", String(expand));
    button.textContent = expand ? dict.log_btn_open : dict.log_btn_closed;

    if (expand) {
      if (logPanel.collapseTimer) {
        clearTimeout(logPanel.collapseTimer);
        logPanel.collapseTimer = null;
      }
      logPanel.classList.remove("is-collapsing");
      logPanel.hidden = false;
    } else {
      if (logPanel.hidden) return;

      if (prefersReducedMotion.matches) {
        logPanel.classList.remove("is-collapsing");
        logPanel.hidden = true;
      } else {
        logPanel.classList.remove("is-collapsing");
        void logPanel.offsetWidth;
        logPanel.classList.add("is-collapsing");

        if (logPanel.collapseTimer) clearTimeout(logPanel.collapseTimer);
        logPanel.collapseTimer = setTimeout(() => {
          logPanel.hidden = true;
          logPanel.classList.remove("is-collapsing");
          logPanel.collapseTimer = null;
        }, 280);
      }
    }
  }

  function syncMasterBtn() {
    if (!toggleAllBtn) return;
    const dict = I18N[currentLang];
    const allOpen = Array.from(logButtons).every(
      (btn) => btn.getAttribute("aria-expanded") === "true"
    );
    toggleAllBtn.setAttribute("aria-expanded", String(allOpen));
    toggleAllBtn.textContent = allOpen ? dict.toggle_all_open : dict.toggle_all_closed;
  }

  logButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      setLogState(btn, !isOpen);
      syncMasterBtn();
    });
  });

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener("click", () => {
      const shouldExpand = toggleAllBtn.getAttribute("aria-expanded") !== "true";
      logButtons.forEach((btn) => setLogState(btn, shouldExpand));
      syncMasterBtn();
    });
  }

  const sectionLinks = document.querySelectorAll(".section-link");
  const jumpAnchors = document.querySelectorAll('a[href^="#"]');

  function clearSectionHighlight() {
    sectionLinks.forEach((link) => link.classList.remove("is-active"));
    document.querySelectorAll(".is-targeted").forEach((el) => el.classList.remove("is-targeted"));
  }

  function highlightSection(targetEl, hashId) {
    if (!targetEl) return;
    clearSectionHighlight();
    sectionLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === hashId);
    });
    void targetEl.offsetWidth;
    targetEl.classList.add("is-targeted");
  }

  jumpAnchors.forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const targetEl = document.querySelector(hash);
      if (!targetEl) return;

      e.preventDefault();
      targetEl.scrollIntoView({
        behavior: prefersReducedMotion.matches ? "auto" : "smooth",
        block: "nearest",
      });

      if (hash === "#hero") {
        clearSectionHighlight();
      } else {
        highlightSection(targetEl, hash);
      }
    });
  });
});
