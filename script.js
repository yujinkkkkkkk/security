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

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const TOTAL_TICKS = 25;
  const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*";
  let uplinkTimer = null;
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
      nav_practice: "보안 실습",
      nav_strengths: "장점·강점",
      nav_opsec: "공개 원칙",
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
      strip1_code: "관심분야 // 3 CORE DOMAINS",
      strip1_text: "보안 솔루션 엔지니어 · 모의해킹 및 취약점 분석·진단 · 우주방산",
      strip2_code: "보안 실습 // LAB & VERIFICATION",
      strip2_text: "C·OpenSSL 암호/복구 VM 검증 · Packet Tracer VLAN·ACL 실습",
      strip3_code: "강점 · 취미 // PERSISTENCE & LOGIC",
      strip3_text: "집요함·침착함·협동심 · 퍼즐 · 루미큐브 · 별관측 동아리",
      domain_title: "관심분야: 보안 솔루션 · 모의해킹 및 취약점 분석 · 우주방산",
      f1_title: "보안 솔루션 엔지니어",
      f1_desc: "네트워크·시스템 보호 체계 구축, 탐지 정책 운영 및 장애·보안 이슈 해결",
      f2_title: "모의해킹 및 취약점 분석 및 진단",
      f2_desc: "공격 시나리오 기반 취약점 재현, 원인 분석 및 보완 대책 검증",
      f3_title: "우주방산",
      f3_desc: "위성·항공 통신 링크 보호 및 국방·우주 기반시설 보안 아키텍처",
      hobby_title: "취미: 퍼즐 맞추기 · 루미큐브 · 별관측(동아리)",
      h1_title: "퍼즐 맞추기",
      h1_desc: "수많은 조각 속에서 색상·윤곽 단서를 분류해 전체 그림을 완성하며 집중력과 끈기를 기릅니다.",
      h2_title: "루미큐브",
      h2_desc: "숫자·색상 조합을 빠르게 재배열해 최적의 수를 찾아내는 논리적 패턴 사고를 즐깁니다.",
      h3_title: "별관측 (동아리)",
      h3_desc: "밤하늘의 천체와 궤도를 직접 관측하며 우주방산 분야에 대한 관심과 탐구심을 넓히고 있습니다.",
      practice_title: "보안 관련 실습 및 검증 기록",
      toggle_all_open: "전체 검증 로그 접기",
      toggle_all_closed: "전체 검증 로그 펼치기",
      log_btn_open: "상세 검증 로그 접기",
      log_btn_closed: "상세 검증 로그 보기",
      proof_tag: "검증",
      sar_a: "행동 (Action)",
      sar_r: "결과 (Result)",
      p1_title: "랜섬웨어 암호화 원리 분석 및 격리 환경 복구 실습",
      p1_desc:
        "대학 가상환경에서 C와 OpenSSL(-lcrypto, -lssl), 스레드(-pthread) 기반으로 dkuware 암호화·복호화 실습 코드를 직접 구현하고 동작을 검증하며 암호화·파일 처리 메커니즘 이해, 안전한 격리 환경(VM) 검증, 방어 관점의 탐지·복구 흐름을 파악했습니다.",
      p1_proof: "VM 스냅샷 암호·복호화 및 원복 검증 완료",
      p1_log: "격리된 가상머신 환경에서 암호화 및 복호화 동작을 확인한 뒤 스냅샷으로 복구해 외부 유출이나 잔여 변경 없이 실습을 마무리했습니다.",
      p2_title: "Cisco Packet Tracer 기반 계층 통신·라우팅·접근제어 검증 실습",
      p2_a: "Cisco Packet Tracer에서 PC 간 다양한 조건으로 토폴로지를 설계하고, VLAN 분리와 RIP·EIGRP·OSPF 라우팅 구성 후 Access-Lists(deny/permit) 규칙을 적용해 통신 흐름을 테스트했습니다.",
      p2_r: "<strong>조건별 패킷 전달 및 차단 동작을 직접 확인</strong>하며, 망 분리와 명시적 허용 규칙이 결합된 제로트러스트 운영 기초를 확립했습니다.",
      p2_proof: "망 분리·라우팅·ACL 조건별 패킷 허용/차단 확인",
      p2_log: "7계층 장비 작동 과정과 동적 라우팅 경로를 추적하고, Access-Lists(deny/permit) 정책에 따른 세그먼트 간 패킷 차단·허용 결과를 검증했습니다.",
      strength_title: "장점 및 강점: 집요함 · 침착함 · 협동심",
      s1_title: "단편적 추측보다 직접 확인과 근거 확보로 돌파하는 태도",
      s1_desc:
        "유럽에서 당일 열차 고장으로 예매한 기차가 취소되었을 때 행인으로부터 다시 예매하는 방법밖에 없다는 말을 들었지만, 끝까지 여러 사람에게 묻고 검색하며 안내 데스크까지 찾아가 기차 취소 증명서를 발급받아 추가 요금 없이 가장 빠른 기차에 다시 탑승했습니다.",
      s2_title: "긴급 상황에서 우선순위를 잡고 우회 경로를 빠르게 만드는 실행력",
      s2_desc:
        "창원에서 서울까지 당일치기 일정 후 다음 날 등교해야 하는 상황에서 창원행 마지막 기차를 놓쳤을 때, 당황해 절망하려던 친구를 먼저 진정시키고 각자 부모님께 상황을 공유한 뒤 안내 데스크에서 일부 환불을 받고 부산행 버스를 연계해 창원에 무사히 도착했습니다.",
      s2_core: "위기 인지 → 상황 공유 → 부분 환불·우회 노선 확보 → 목표 달성",
      s3_title: "역할 경계를 넘어 산출물의 빈틈과 오류까지 보완하는 협업",
      s3_desc:
        "정보통신 문제를 조사하고 해결 방법을 논의해 발표 영상을 편집하는 팀 과제에서, 단순히 영상을 이어 붙이는 기본 역할을 넘어 추가 참고 영상을 찾아 삽입하고 자막을 제작했으며 PPT와 자료의 오류까지 직접 찾아 수정해 팀원 모두 높은 성적을 거두었습니다.",
      s3_proof: "팀플 발표 편집 결과물",
      s3_link: "▶ 팀플 영상 보기 ↗",
      opsec_label: "05 // 대상·목적 및 공개 원칙 (OPSEC)",
      opsec_body:
        "<strong>대상과 목적:</strong> 문제를 분석하고 해결하는 과정을 즐기는 끈기있는 사람이라는 것을 보여 줍니다. &nbsp;·&nbsp; " +
        "<strong>공개 정보:</strong> 관심분야(보안 솔루션 엔지니어 · 모의해킹 및 취약점 분석·진단 · 우주방산), 취미(퍼즐 · 루미큐브 · 별관측 동아리), 보안관련 실습(암호/복구 VM 실습 · Packet Tracer 실습), 장점 및 강점(집요함 · 침착함 · 협동심) &nbsp;·&nbsp; " +
        "<strong>비공개 정보 (공개 X):</strong> 전화번호, 집 주소, 개인계정 정보",
    },
    en: {
      doc_title: "Yujin Kang | Security Engineer Portfolio",
      nav_domain: "Interests",
      nav_hobby: "Hobbies",
      nav_practice: "Security Labs",
      nav_strengths: "Strengths",
      nav_opsec: "OPSEC Policy",
      btn_replay: "↻ Replay Intro",
      lang_btn: "🌐 KR",
      attack_word: "Attacks",
      vuln_word: "Vulnerabilities",
      headline_html:
        'Bigger <span class="neon-sparkle-word" id="heroDefenseWord">Defense</span> for Bigger <span class="glitch-word" id="heroAttackWord" data-text="Attacks">Attacks</span>,<br />' +
        '<strong class="neon-sparkle-word hero-name" id="heroNameWord">Yujin Kang</strong> Turning <span class="glitch-word" id="heroVulnWord" data-text="Vulnerabilities">Vulnerabilities</span> into Strength',
      hero_lead:
        "Preparing for a Security Engineer role built on core defensive fundamentals, expanding hands-on verification records across telecommunications and aerospace/defense security.",
      cert_1: "Network Administrator Lv.2",
      cert_2: "Linux Master Lv.2",
      cert_3: "SQLD",
      cert_4: "Driver's License",
      strip1_code: "INTERESTS // 3 CORE DOMAINS",
      strip1_text: "Security Solutions Engineer · Penetration Testing & Vulnerability Analysis · Aerospace",
      strip2_code: "SECURITY LABS // VM & NETWORK",
      strip2_text: "C·OpenSSL Crypto/Recovery VM Lab · Packet Tracer VLAN & ACL Verification",
      strip3_code: "STRENGTHS & HOBBIES // LOGIC",
      strip3_text: "Persistence · Composure · Teamwork · Puzzles · Rummikub · Astronomy Club",
      domain_title: "Interest Fields: Security Solutions · Pentest & Vulnerability Analysis · Aerospace",
      f1_title: "Security Solutions Engineer",
      f1_desc: "Building network/system defense architectures, managing detection policies, and resolving incidents",
      f2_title: "Penetration Testing & Vulnerability Analysis",
      f2_desc: "Reproducing attack scenarios, analyzing root causes, and verifying remediation controls",
      f3_title: "Aerospace & Defense Security",
      f3_desc: "Protecting satellite/aviation communication links and defense-aerospace infrastructure",
      hobby_title: "Hobbies: Jigsaw Puzzles · Rummikub · Astronomy Club",
      h1_title: "Jigsaw Puzzles",
      h1_desc: "Building focus and persistence by classifying color and edge clues across complex pieces.",
      h2_title: "Rummikub",
      h2_desc: "Enjoying logical pattern recognition by rearranging number and color tiles into optimal sets.",
      h3_title: "Stargazing (Astronomy Club)",
      h3_desc: "Observing celestial objects and orbits, expanding curiosity toward aerospace and defense.",
      practice_title: "Security Lab & Verification Records",
      toggle_all_open: "Collapse All Verification Logs",
      toggle_all_closed: "Expand All Verification Logs",
      log_btn_open: "Hide Verification Log",
      log_btn_closed: "View Verification Log",
      proof_tag: "PROOF",
      sar_a: "Action",
      sar_r: "Result",
      p1_title: "Ransomware Encryption Analysis & Isolated VM Recovery Lab",
      p1_desc:
        "Implemented and verified C + OpenSSL (-lcrypto, -lssl) + pthread encryption/decryption lab code (dkuware) in a university virtual machine to understand file encryption mechanics, isolated VM testing, and defensive detection/recovery workflows.",
      p1_proof: "Verified encryption/decryption & VM snapshot rollback",
      p1_log: "Verified encryption and decryption behavior inside an isolated VM and restored the snapshot with zero external leaks or residual changes.",
      p2_title: "Cisco Packet Tracer Layered Routing & Access-Control Lab",
      p2_a: "Designed multi-PC network topologies in Cisco Packet Tracer with VLAN segmentation, RIP/EIGRP/OSPF routing, and Access-Lists (deny/permit) rules to test traffic flows.",
      p2_r: "<strong>Directly verified conditional packet forwarding and blocking</strong>, establishing Zero Trust operational fundamentals combining segmentation and explicit allow rules.",
      p2_proof: "Verified VLAN segmentation, routing & ACL permit/deny rules",
      p2_log: "Traced Layer-7 device operations and dynamic routing paths while verifying inter-segment packet filtering under Access-Lists.",
      strength_title: "Core Strengths: Persistence · Composure · Teamwork",
      s1_title: "Breaking Through with Direct Verification & Evidence",
      s1_desc:
        "When a train breakdown canceled my booked European train and bystanders claimed re-buying was the only option, I kept asking, researching, and visiting the service desk until obtaining an official cancellation certificate to board the next train at no extra cost.",
      s2_title: "Setting Priorities & Building Fallback Routes Under Pressure",
      s2_desc:
        "After missing the last train back to Changwon before a school morning, I calmed my panicking friend, updated our parents, secured a partial refund at the desk, and connected via a bus to Busan to return safely on time.",
      s2_core: "Risk Detection → Status Sharing → Partial Refund & Reroute → Goal Met",
      s3_title: "Going Beyond Assigned Scope to Fix Errors & Elevate Quality",
      s3_desc:
        "In an ICT team video project, rather than simply concatenating clips, I sourced reference footage, added custom subtitles, and corrected errors across the slides and materials, helping the entire team earn top grades.",
      s3_proof: "Team Presentation Video Deliverable",
      s3_link: "▶ Watch Team Video ↗",
      opsec_label: "05 // PURPOSE & DISCLOSURE POLICY (OPSEC)",
      opsec_body:
        "<strong>Purpose:</strong> Demonstrates a persistent problem solver who enjoys analyzing and resolving complex challenges. &nbsp;·&nbsp; " +
        "<strong>Public Info:</strong> Interests (Security Solutions · Pentest & Vulnerability Analysis · Aerospace), Hobbies (Puzzles · Rummikub · Astronomy Club), Security Labs (Crypto VM Lab · Packet Tracer Lab), Strengths (Persistence · Composure · Teamwork) &nbsp;·&nbsp; " +
        "<strong>Redacted (Private):</strong> Phone number, home address, personal account credentials",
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

    const glitchTargets = [
      { el: heroAttackWord, text: dict.attack_word },
      { el: heroVulnWord, text: dict.vuln_word },
    ];
    const sparkleTargets = [heroDefenseWord, heroNameWord];

    sparkleTargets.forEach((el) => {
      if (el) el.classList.remove("is-sparkling");
    });

    glitchTargets.forEach(({ el, text }) => {
      if (!el) return;
      el.classList.remove("is-glitching");
      void el.offsetWidth;
      el.classList.add("is-glitching");
      runTypeFlicker(el, text, 680);
    });

    sparkleDelayTimer = setTimeout(() => {
      sparkleTargets.forEach((el) => {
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

  function closeBootOverlay() {
    if (uplinkTimer) {
      clearInterval(uplinkTimer);
      uplinkTimer = null;
    }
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

    bootOverlay.classList.remove("is-hidden", "is-granted");
    bootOverlay.removeAttribute("aria-hidden");
    if (breachBox) breachBox.classList.remove("is-granted");

    if (hudMainTitle) {
      hudMainTitle.classList.remove("is-granted");
      runTypeFlicker(hudMainTitle, "OVERRIDING...", 720);
    }
    if (hudMeterText) {
      hudMeterText.textContent = "INJECTING PAYLOAD >";
    }
    if (bootTopStatus) {
      bootTopStatus.textContent = "STATUS: [ BREACHING LINK... ]";
    }

    flickerElements.forEach((el) => {
      const targetText = el.getAttribute("data-final") || el.textContent;
      runTypeFlicker(el, targetText, 850);
    });

    ticks.forEach((t) => t.classList.remove("filled"));
    hexLogItems.forEach((li) => li.classList.remove("active"));

    let step = 0;
    if (uplinkTimer) clearInterval(uplinkTimer);

    uplinkTimer = setInterval(() => {
      step += 1;
      const pct = Math.min(100, Math.round((step / TOTAL_TICKS) * 100));

      if (ticks[step - 1]) {
        ticks[step - 1].classList.add("filled");
      }
      if (hudPercent) {
        hudPercent.textContent = `${pct}%`;
      }

      const logIdx = Math.floor(((step - 1) / TOTAL_TICKS) * hexLogItems.length);
      if (hexLogItems[logIdx]) {
        hexLogItems[logIdx].classList.add("active");
      }

      if (step >= TOTAL_TICKS) {
        clearInterval(uplinkTimer);
        uplinkTimer = null;

        bootOverlay.classList.add("is-granted");
        if (breachBox) breachBox.classList.add("is-granted");
        if (hudMainTitle) {
          hudMainTitle.classList.add("is-granted");
          runTypeFlicker(hudMainTitle, "ACCESS GRANTED", 380);
        }
        if (hudSubCode) {
          runTypeFlicker(hudSubCode, "SATELLITE ROOT SHELL SPAWNED // LEO-SAT-01 SECURED", 380);
        }
        if (hudMeterText) {
          hudMeterText.textContent = "AEROSPACE PORTAL UNLOCKED >";
        }
        if (bootTopStatus) {
          bootTopStatus.textContent = "STATUS: [ ACCESS GRANTED ] 0 PII LEAKS";
        }

        setTimeout(closeBootOverlay, 720);
      }
    }, 62);
  }

  applyLanguage(currentLang, false);
  closeBootOverlay();

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "ko" ? "en" : "ko", true);
    });
  }

  if (skipBootBtn) {
    skipBootBtn.addEventListener("click", closeBootOverlay);
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && bootOverlay && !bootOverlay.classList.contains("is-hidden")) {
      closeBootOverlay();
    }
  });

  if (replayBootBtn) {
    replayBootBtn.addEventListener("click", runSatcomSequence);
  }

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

        if (logPanel.collapseTimer) {
          clearTimeout(logPanel.collapseTimer);
        }
        logPanel.collapseTimer = setTimeout(() => {
          logPanel.hidden = true;
          logPanel.classList.remove("is-collapsing");
          logPanel.collapseTimer = null;
        }, 260);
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
    document.querySelectorAll(".is-targeted").forEach((el) => {
      el.classList.remove("is-targeted");
    });
  }

  function highlightSection(targetEl, hashId) {
    if (!targetEl) return;

    clearSectionHighlight();

    sectionLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === hashId;
      link.classList.toggle("is-active", isMatch);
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
