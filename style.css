document.addEventListener("DOMContentLoaded", () => {
  const bootOverlay = document.getElementById("bootOverlay");
  const breachBox = document.getElementById("hudBreachBox");
  const skipBootBtn = document.getElementById("skipBootBtn");
  const replayBootBtn = document.getElementById("replayBootBtn");
  const themeToggleBtn = document.getElementById("themeToggleBtn");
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

  const siteShell = document.getElementById("siteShell");
  const heroBgImg = document.getElementById("heroBgImg");
  const heroGlitchFlash = document.getElementById("heroGlitchFlash");

  const HERO_IMAGES = {
    dark: "https://github.com/yujinkkkkkkk/security/blob/main/hero-night.jpg?raw=true",
    light: "https://github.com/yujinkkkkkkk/security/blob/main/hero-day.jpg?raw=true",
  };

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const TOTAL_TICKS = 25;
  const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*";
  let uplinkTimer = null;
  let sparkleDelayTimer = null;
  let themeGlitchTimer = null;

  let currentLang = "ko";
  let currentTheme = "dark";

  try {
    if (localStorage.getItem("portfolio_lang") === "en") currentLang = "en";
    if (localStorage.getItem("portfolio_theme") === "light") currentTheme = "light";
  } catch (_) {}

  const I18N = {
    ko: {
      doc_title: "강유진 | 보안 엔지니어 포트폴리오",
      nav_domain: "관심 영역",
      nav_metrics: "검증 근거",
      nav_cases: "실습 사례",
      nav_opsec: "공개 원칙",
      btn_replay: "↻ 인트로 다시보기",
      theme_to_light: "☀ 낮모드",
      theme_to_dark: "🌙 야간모드",
      lang_btn: "🌐 EN",
      attack_word: "공격",
      vuln_word: "취약점",
      headline_html:
        '더 큰 <span class="glitch-word" id="heroAttackWord" data-text="공격">공격</span>엔 더 큰 <span class="neon-sparkle-word" id="heroDefenseWord">방어</span>를,<br />' +
        '<span class="glitch-word" id="heroVulnWord" data-text="취약점">취약점</span>을 가장 강력한 강점으로 바꿀 <strong class="neon-sparkle-word hero-name" id="heroNameWord">강유진</strong>입니다',
      hero_lead:
        "보안 기초 역량을 바탕으로 보안 엔지니어를 준비하고 있으며, 정보통신보안과 함께 항공우주·방산 분야에도 관심을 넓혀가며 실습과 검증 기록을 쌓고 있습니다.",
      strip1_code: "활동 01 // 패킷 무결성 검증",
      strip1_text: "재전송·변조 패킷 테스트 · 차단율 100% (6건 → 0건)",
      strip2_code: "활동 02 // 로그 탐지 정리",
      strip2_text: "수신 로그 분류 규칙화 · 점검 시간 60분 → 5분",
      strip3_code: "활동 03 // 권한·절차 체계화",
      strip3_text: "최소 권한(PoLP) 분리 실습 · 운영 문의 14건 → 2건",
      domain_title: "기초를 다지며 넓혀가는 통신·시스템 보안 관심 영역",
      infra1_title: "네트워크·통신 패킷 무결성 검증",
      infra1_desc: "시퀀스 검증과 HMAC 확인으로 재전송·변조 트래픽을 걸러내는 기초 실습",
      infra2_title: "로그 분석 체계화 및 최소 권한 설계",
      infra2_desc: "반복 로그에서 이상 징후를 추려내고 권한·절차를 단계별로 나누는 연습",
      metric1_label: "모의 재전송·변조 패킷 차단 (6건 → 0건)",
      metric2_label: "수신 로그 점검 시간 단축 (60분 → 5분 이내)",
      metric3_label: "권한·절차 문의 감소 (주간 14건 → 2건)",
      metric4_label: "상황·행동·결과 및 검증 로그 기록 보유",
      cases_title: "장점과 기초 역량을 검증한 실습 사례",
      toggle_all_open: "전체 검증 로그 접기",
      toggle_all_closed: "전체 검증 로그 펼치기",
      log_btn_open: "상세 검증 로그 접기",
      log_btn_closed: "상세 검증 로그 보기",
      proof_tag: "근거",
      sar_s: "상황 (Situation)",
      sar_a: "행동 (Action)",
      sar_r: "결과 (Result)",
      c1_num: "CASE 01 // 집요함 · 문제해결력",
      c1_badge: "변조·재전송 통과 0건",
      c1_title: "패킷 시퀀스·무결성 검증 로직 구현 및 재전송 차단 테스트",
      c1_s: "모의 제어 프로토콜 실습 환경에서 시퀀스 번호 검증이 빠져 재전송 위험 6건이 재현되었습니다.",
      c1_a: "증가 카운터와 메시지 인증 코드(HMAC)를 적용해 중복·변조 패킷을 즉시 폐기하도록 코드를 수정했습니다.",
      c1_r: "<strong>재전송·변조 테스트 20회 중 비정상 패킷 6종을 전량 차단</strong>하고 정상 처리 흐름을 유지했습니다.",
      c1_proof: "비인가 명령 패킷 6건 → 0건 (차단율 100%)",
      c1_log: "동일 시퀀스 재전송 및 페이로드 1비트 변조 테스트 20회 수행 결과, 무결성 검증 단계에서 전량 DROP 처리됨을 확인했습니다.",
      c2_num: "CASE 02 // 체계화 · 침착함",
      c2_badge: "점검 시간 92% 단축",
      c2_title: "대량 수신 로그 분류 규칙화로 이상 징후 점검 시간 단축",
      c2_s: "실습마다 500여 줄씩 쌓이는 로그를 눈으로 일일이 훑느라 이상 징후 파악에 시간이 오래 걸렸습니다.",
      c2_a: "체크섬 오류, 비인가 발신지, 반복 실패 기준을 분류 규칙과 표로 정리해 핵심 이벤트만 먼저 보게 했습니다.",
      c2_r: "<strong>한 회차 로그 점검 시간을 60분에서 5분 이내로 줄이고</strong> 탐지 누락 없이 기록을 남겼습니다.",
      c2_proof: "로그 점검 시간 60분 → 5분 이내 단축",
      c2_log: "비정상 헤더 및 반복 인증 실패 5회 이상 항목을 우선 추출하도록 규칙을 적용해 6주간 점검 기준을 일정하게 유지했습니다.",
      c3_num: "CASE 03 // 소통 · 유연함+뚝심",
      c3_badge: "문의 85% 감소",
      c3_title: "최소 권한(PoLP) 3단계 분리 및 절차 안내 정리",
      c3_s: "모의 환경에서 조회·실행·설정 권한이 섞여 있어 실수나 절차 문의가 반복되었습니다.",
      c3_a: "역할을 3단계로 나누고 팀원 피드백을 반영해 단계별 확인 기준과 키 갱신 순서를 문서화했습니다.",
      c3_r: "<strong>주간 권한·절차 문의가 14건에서 2건으로 줄고</strong> 작업 순서 혼선을 크게 낮췄습니다.",
      c3_proof: "주간 권한·절차 문의 14건 → 2건 감소",
      c3_log: "권한 단계 분리와 키보드 초점 이동·명도 대비 기준을 함께 적용해 화면 조작과 절차 확인을 단순화했습니다.",
      opsec_label: "03 // 대상·목적 및 공개 원칙 (OPSEC)",
      opsec_body:
        "<strong>대상 및 목적:</strong> 보안 엔지니어 채용 담당자 및 평가자에게 기초 역량과 문제 해결 검증 과정을 투명하게 전달하기 위해 제작했습니다. &nbsp;·&nbsp; " +
        "<strong>공개:</strong> 성명(강유진), 보안 엔지니어 준비 방향 및 관심 영역, 실습 사례 3건, 정량 검증 근거 &nbsp;·&nbsp; " +
        "<strong>비공개:</strong> 개인 연락처, 소속 기관명, 내부 계정·비밀키·실운영 좌표",
    },
    en: {
      doc_title: "Yujin Kang | Security Engineer Portfolio",
      nav_domain: "Focus Areas",
      nav_metrics: "Metrics",
      nav_cases: "Case Studies",
      nav_opsec: "OPSEC Policy",
      btn_replay: "↻ Replay Intro",
      theme_to_light: "☀ Day Mode",
      theme_to_dark: "🌙 Night Mode",
      lang_btn: "🌐 KR",
      attack_word: "Attacks",
      vuln_word: "Vulnerabilities",
      headline_html:
        'Bigger <span class="neon-sparkle-word" id="heroDefenseWord">Defense</span> for Bigger <span class="glitch-word" id="heroAttackWord" data-text="Attacks">Attacks</span>,<br />' +
        '<strong class="neon-sparkle-word hero-name" id="heroNameWord">Yujin Kang</strong> Turning <span class="glitch-word" id="heroVulnWord" data-text="Vulnerabilities">Vulnerabilities</span> into Strength',
      hero_lead:
        "Preparing for a Security Engineer role built on core defensive fundamentals, expanding hands-on verification records across telecommunications and aerospace/defense security.",
      strip1_code: "ACTIVITY 01 // PACKET INTEGRITY",
      strip1_text: "Replay & tampering packet test · 100% blocked (6 → 0 cases)",
      strip2_code: "ACTIVITY 02 // LOG TRIAGE",
      strip2_text: "Structured ingress log rules · Review time 60m → 5m",
      strip3_code: "ACTIVITY 03 // ACCESS & SOP",
      strip3_text: "3-tier PoLP separation lab · Weekly inquiries 14 → 2",
      domain_title: "Expanding Communications & System Security Focus Areas",
      infra1_title: "Network & Telemetry Packet Integrity Verification",
      infra1_desc: "Hands-on lab filtering replay and tampered traffic via sequence checks and HMAC validation",
      infra2_title: "Structured Log Analysis & Least Privilege Design",
      infra2_desc: "Isolating anomaly signals from high-volume logs and separating operational roles by tier",
      metric1_label: "Simulated replay & tampered packets blocked (6 → 0)",
      metric2_label: "Ingress log review time reduced (60m → under 5m)",
      metric3_label: "Access & SOP inquiries reduced (14 → 2 / week)",
      metric4_label: "Documented SAR cases with verification logs",
      cases_title: "Hands-On Practice & Verification Case Studies",
      toggle_all_open: "Collapse All Verification Logs",
      toggle_all_closed: "Expand All Verification Logs",
      log_btn_open: "Hide Verification Log",
      log_btn_closed: "View Verification Log",
      proof_tag: "PROOF",
      sar_s: "Situation",
      sar_a: "Action",
      sar_r: "Result",
      c1_num: "CASE 01 // PERSISTENCE · PROBLEM SOLVING",
      c1_badge: "0 Tampered Packets Passed",
      c1_title: "Packet Sequence & Integrity Validation Against Replay Attacks",
      c1_s: "In a simulated control protocol lab, missing sequence validation exposed 6 replay vulnerability scenarios.",
      c1_a: "Implemented monotonic sequence counters and HMAC verification to immediately drop duplicate or altered frames.",
      c1_r: "<strong>Blocked 100% of 6 abnormal packet types across 20 replay/tampering trials</strong> while maintaining valid traffic flow.",
      c1_proof: "Unauthorized command packets 6 → 0 (100% blocked)",
      c1_log: "Verified across 20 trials of duplicate sequence replay and 1-bit payload tampering; all invalid frames were dropped at integrity check.",
      c2_num: "CASE 02 // SYSTEMATIZATION · COMPOSURE",
      c2_badge: "92% Review Time Saved",
      c2_title: "Ingress Log Classification Rules to Accelerate Anomaly Triage",
      c2_s: "Manually inspecting 500+ log lines per lab session caused delays in identifying critical security anomalies.",
      c2_a: "Defined classification rules and priority tables for checksum errors, unauthorized sources, and repeated auth failures.",
      c2_r: "<strong>Cut per-session log review time from 60 minutes to under 5 minutes</strong> with zero missed anomaly detections.",
      c2_proof: "Log review time cut from 60m → under 5m",
      c2_log: "Prioritized malformed headers and 5+ repeated auth failures, maintaining consistent triage baselines over 6 weeks.",
      c3_num: "CASE 03 // COMMUNICATION · ADAPTABILITY",
      c3_badge: "85% Fewer Inquiries",
      c3_title: "3-Tier Least Privilege (PoLP) Separation & SOP Documentation",
      c3_s: "Overlapping read, execute, and configuration permissions in the lab caused frequent operational confusion and questions.",
      c3_a: "Separated roles into 3 privilege tiers and documented verification checklists and key rotation steps with team feedback.",
      c3_r: "<strong>Reduced weekly access and SOP inquiries from 14 to 2</strong> and minimized workflow ordering errors.",
      c3_proof: "Weekly access & SOP inquiries 14 → 2",
      c3_log: "Combined role tiering with clear keyboard focus order and high-contrast visual cues to streamline operational verification.",
      opsec_label: "03 // PURPOSE & DISCLOSURE POLICY (OPSEC)",
      opsec_body:
        "<strong>Purpose:</strong> Built for Security Engineer recruiters and evaluators to transparently review defensive fundamentals and verification logs. &nbsp;·&nbsp; " +
        "<strong>Public:</strong> Name (Yujin Kang), security focus areas, 3 SAR lab cases, quantitative proof &nbsp;·&nbsp; " +
        "<strong>Redacted:</strong> Personal contact info, affiliation names, internal credentials, secret keys, live coordinates",
    },
  };

  function updateThemeButtonLabel() {
    if (!themeToggleBtn) return;
    const dict = I18N[currentLang];
    const isLight = currentTheme === "light";
    themeToggleBtn.textContent = isLight ? dict.theme_to_dark : dict.theme_to_light;
    themeToggleBtn.setAttribute("aria-pressed", String(isLight));
  }

  function triggerThemeGlitch() {
    if (prefersReducedMotion.matches) return;

    if (themeGlitchTimer) {
      clearTimeout(themeGlitchTimer);
      themeGlitchTimer = null;
    }

    if (siteShell) {
      siteShell.classList.remove("is-theme-glitching");
      void siteShell.offsetWidth;
      siteShell.classList.add("is-theme-glitching");
    }

    if (heroBgImg) {
      heroBgImg.classList.remove("is-img-glitching");
      void heroBgImg.offsetWidth;
      heroBgImg.classList.add("is-img-glitching");
    }

    if (heroGlitchFlash) {
      heroGlitchFlash.classList.remove("is-flashing");
      void heroGlitchFlash.offsetWidth;
      heroGlitchFlash.classList.add("is-flashing");
    }

    themeGlitchTimer = setTimeout(() => {
      if (siteShell) siteShell.classList.remove("is-theme-glitching");
      if (heroBgImg) heroBgImg.classList.remove("is-img-glitching");
      if (heroGlitchFlash) heroGlitchFlash.classList.remove("is-flashing");
      themeGlitchTimer = null;
    }, 240);
  }

  function applyTheme(theme, withGlitch = false) {
    currentTheme = theme === "light" ? "light" : "dark";

    if (currentTheme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }

    if (heroBgImg) {
      const nextSrc = HERO_IMAGES[currentTheme];
      if (heroBgImg.getAttribute("src") !== nextSrc) {
        heroBgImg.setAttribute("src", nextSrc);
      }
    }

    if (withGlitch) {
      triggerThemeGlitch();
    }

    try {
      localStorage.setItem("portfolio_theme", currentTheme);
    } catch (_) {}

    updateThemeButtonLabel();
  }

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

    updateThemeButtonLabel();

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

  applyTheme(currentTheme, false);
  applyLanguage(currentLang, false);
  closeBootOverlay();

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      applyTheme(currentTheme === "light" ? "dark" : "light", true);
    });
  }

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
        }, 270);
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

  document.querySelectorAll(".reveal").forEach((el) => {
    el.classList.add("is-revealed");
  });
});
