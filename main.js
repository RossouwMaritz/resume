(function () {
  "use strict";

  function esc(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  var MAILTO_BASE = "mailto:rossouwmaritz@gmail.com";
  var MAILTO_SUBJECT = "?subject=" + encodeURIComponent("Hello Rossouw — opportunity");

  var RESUME = {
    brand: { mark: "R◆MARITZ//", sub: "ENGINEER" },
    nav: [
      { href: "#about", label: "01 ABOUT" },
      { href: "#highlights", label: "02 IMPACT" },
      { href: "#experience", label: "03 EXPERIENCE" },
      { href: "#skills", label: "04 SKILLS" },
      { href: "#education", label: "05 EDUCATION" },
      { href: "#contact", label: "06 CONTACT" },
    ],
    headerCta: { href: MAILTO_BASE + MAILTO_SUBJECT, label: "GET IN TOUCH" },
    hero: {
      kicker: "AVAILABLE FOR OPPORTUNITIES",
      label: "[ HELLO, I'M ]",
      name: "ROSSOUW MARITZ",
      roleLine: "Senior Software Engineer",
      leadHtml:
        "<strong>10+ years</strong> building backend systems in <strong>fintech</strong>, <strong>crypto</strong>, and <strong>telecom</strong> — payments, exchanges, fraud detection, and high-availability USSD at scale.",
      actions: [
        { href: MAILTO_BASE + MAILTO_SUBJECT, label: "GET IN TOUCH", variant: "primary" },
        { href: "#highlights", label: "VIEW IMPACT", variant: "ghost" },
      ],
      stats: [
        { value: "10+", label: "YEARS EXP" },
        { value: "Go", label: "PRIMARY STACK" },
        { value: "Scale", label: "PAYMENTS, FRAUD & USSD" },
        { value: "ZA", label: "CAPE TOWN" },
      ],
    },
    quickFacts: [
      { key: "RM", val: "Rossouw Maritz" },
      { key: "LOCATION", val: "Cape Town, South Africa 🇿🇦" },
      { key: "FOCUS", val: "Backend · Payments · Reliability" },
      { key: "AVAILABILITY", val: "Open to the right roles" },
    ],
    highlights: {
      items: [
        {
          title: "Payments & crypto rails",
          context: "CrissCross (acquired by Stitch)",
          details: [
            "Built a double-entry ledger tracking every transaction to the cent — source of truth for reconciliation and audit.",
            "Architected end-to-end payout functionality, unlocking an additional revenue stream.",
            "Integrated with Binance, VALR, Kraken, and Luno to expand asset coverage.",
            "Shipped production features end-to-end using AI-assisted workflows, focusing on architecture, scoping, and review.",
          ],
        },
        {
          title: "Early-stage technical lead",
          context: "Fanblock — contract",
          details: [
            "Built an MVP letting football fans buy and trade virtual segments of a real pitch.",
            "Came away with a conviction that shapes how I work: companies survive or fail on whether they build what clients actually want.",
          ],
        },
        {
          title: "Remittance & FX",
          context: "Nala",
          details: [
            "Built the rate engine for getting and setting exchange rates — directly influencing margin per transaction.",
            "Contributed to Nala for Business, adding an additional revenue stream.",
            "Enabled corridors from the US, UK, and EU to Kenya, Ghana, Tanzania, Nigeria, and Rwanda.",
          ],
        },
        {
          title: "Fraud tooling & data pipelines",
          context: "Luno — technical lead",
          details: [
            "Built real-time fraud detection tooling, keeping fraud below 0.1% of transaction volume.",
            "Built a tool that made setting up data pipelines trivial, unlocking large volumes of data for analysis.",
            "Led a dynamic rules engine letting business analysts update fraud rules in real time.",
          ],
        },
        {
          title: "USSD at operator scale",
          context: "Pharos Avantgard, Pattern Matched Technologies, Mira Networks",
          details: [
            "Served millions of MTN and Standard Bank users on high-availability USSD apps.",
            "Delivered under tight latency constraints on operator-grade infrastructure.",
          ],
        },
      ],
    },
    about: {
      paragraphs: [
        "I've built payment backends — cross-border remittance, OTC crypto brokerage, FX, fraud detection, and high-availability USSD — from early-stage MVPs through to operator-scale systems.",
        "I architect and own solutions end-to-end, using AI-assisted workflows to move fast without sacrificing quality.",
      ],
      quote:
        "“Great software scales, stays understandable, and helps teams move faster — not slower.”",
      pillars: [
        { icon: "⚙️", title: "Backend & APIs", text: "Go, gRPC, PostgreSQL, high-throughput services." },
        { icon: "🏦", title: "Fintech & Crypto", text: "Remittance, exchanges, risk, and payment rails." },
        { icon: "📡", title: "Telecom & USSD", text: "Erlang-era scale; latency-sensitive subscriber systems." },
        { icon: "📈", title: "Leadership", text: "Technical lead roles from design through production." },
      ],
      links: [
        { href: MAILTO_BASE + MAILTO_SUBJECT, label: "CONTACT ME", external: false },
        {
          href: "https://www.linkedin.com/in/rossouw-maritz-938a4391/",
          label: "LINKEDIN",
          external: true,
          relMe: true,
        },
      ],
    },
    jobs: [
      {
        dates: "Jul 2024 — Present · Cape Town",
        title: "Senior Software Engineer",
        company: "CrissCross",
        note: "(acquired by Stitch)",
        bullets: [
          "Built a double-entry ledger tracking every transaction to the cent across all client accounts — source of truth for reconciliation and financial audit.",
          "Architected and built end-to-end payout functionality, unlocking an additional revenue stream.",
          "Integrated with Binance, VALR, Kraken, and Luno to expand asset coverage and unlock new corridors.",
          "Built internal tools that streamlined currency trades, cutting execution time to near-instant for the trading desk.",
          "Shipped production features end-to-end using AI-assisted workflows, focusing on architecture, scoping, and review.",
        ],
        tags: ["Go", "Claude Code", "Temporal", "gRPC", "Next.js", "TypeScript", "PostgreSQL", "Docker", "AWS"],
      },
      {
        dates: "Jan 2024 — Jul 2024 · Contract",
        title: "Senior Software Engineer — Technical Lead",
        company: "Fanblock",
        bullets: [
          "Built and iterated on an MVP letting football fans buy and trade virtual segments of a real pitch, architected for match-day load spikes from day one.",
          "Led architecture decisions in a small team — companies survive or fail on whether they build what clients actually want, not on how elegant the code is.",
          "Owned the stack end-to-end — infrastructure on AWS through to a ScyllaDB-backed multi-service backend.",
        ],
        tags: ["Go", "AWS", "GraphQL", "ScyllaDB", "Docker"],
      },
      {
        dates: "Oct 2022 — Jan 2024",
        title: "Senior Software Engineer",
        company: "Nala",
        bullets: [
          "Built and maintained the rate engine for getting and setting exchange rates — directly influencing margin and profit per transaction.",
          "Contributed to the Nala for Business offering, adding an additional revenue stream.",
          "Built features enabling payment corridors from the US, UK, and EU to Kenya, Ghana, Tanzania, Nigeria, and Rwanda.",
        ],
        tags: ["Go", "gRPC", "MySQL", "Redis", "Docker"],
      },
      {
        dates: "Oct 2018 — Oct 2022",
        title: "Senior Software Engineer — Technical Lead",
        company: "Luno",
        bullets: [
          "Built a tool that made setting up data pipelines trivial — saving developer time and unlocking large volumes of data for analysis across the business.",
          "Created real-time fraud detection and mitigation tooling, keeping fraud below 0.1% of transaction volume.",
          "Led high-impact projects including a dynamic rules engine for business analysts and Travel Rule compliance implementation.",
        ],
        tags: ["Go", "gRPC", "MySQL", "Redshift", "Redis", "Kubernetes", "Grafana"],
      },
      {
        dates: "2012 — 2018",
        title: "Software Engineer",
        company: "Mira Networks · Pharos Avantgard · Pattern Matched Technologies",
        bullets: [
          "Built and maintained high-traffic USSD applications for MTN and Standard Bank, serving millions of users at operator scale under tight latency and availability constraints.",
        ],
        tags: ["Erlang", "PostgreSQL", "Linux", "Grafana"],
      },
    ],
    skills: {
      intro:
        "Languages, data stores, and platforms I’ve used in production — from telecom scale to modern payments.",
      tags: [
        { label: "Go", large: true },
        { label: "Erlang", large: true },
        { label: "Claude Code" },
        { label: "Temporal" },
        { label: "Kafka" },
        { label: "gRPC" },
        { label: "GraphQL" },
        { label: "TypeScript" },
        { label: "React" },
        { label: "PostgreSQL" },
        { label: "ScyllaDB" },
        { label: "Redis" },
        { label: "Kubernetes" },
        { label: "Docker" },
        { label: "AWS" },
      ],
    },
    education: [
      { school: "Heriot-Watt University", year: "2011", detail: "Bachelor of Science (BSc), Computer Science" },
      { school: "CTI", year: "2010", detail: "Bachelor of Technology (BTEC)" },
      { school: "CTI", year: "2009", detail: "Diploma in Information Technology" },
    ],
    contact: {
      titleLines: ["Let’s build", "something solid"],
      lead:
        "Open to senior backend, payments, and platform roles — especially where reliability and clear architecture matter.",
      items: [
        {
          href: MAILTO_BASE + MAILTO_SUBJECT,
          icon: "✉️",
          text: "rossouwmaritz@gmail.com",
        },
        { href: "tel:+27726390229", icon: "📞", text: "+27 72 639 0229" },
        {
          href: "https://www.linkedin.com/in/rossouw-maritz-938a4391/",
          icon: "💼",
          text: "LinkedIn — Rossouw Maritz",
          external: true,
          relMe: true,
        },
      ],
    },
    footer: {
      line: "Rossouw Maritz · Senior Software Engineer · Cape Town 🇿🇦",
    },
  };

  function renderNavItems() {
    return RESUME.nav
      .map(function (item) {
        return "<li><a href=\"" + esc(item.href) + "\">" + esc(item.label) + "</a></li>";
      })
      .join("");
  }

  function renderHeader() {
    var b = RESUME.brand;
    var cta = RESUME.headerCta;
    return (
      "<header class=\"site-header\">" +
      "<a class=\"brand\" href=\"#top\" id=\"top\">" +
      "<span class=\"brand-mark\">" +
      esc(b.mark) +
      "</span>" +
      "<span class=\"brand-sub\">" +
      esc(b.sub) +
      "</span>" +
      "</a>" +
      "<button type=\"button\" class=\"nav-toggle\" aria-expanded=\"false\" aria-controls=\"site-nav\">" +
      "<span class=\"sr-only\">Menu</span><span></span><span></span><span></span>" +
      "</button>" +
      "<nav class=\"site-nav\" id=\"site-nav\" aria-label=\"Primary\"><ul>" +
      renderNavItems() +
      "</ul></nav>" +
      "<a class=\"header-cta\" href=\"" +
      esc(cta.href) +
      "\">" +
      esc(cta.label) +
      "</a>" +
      "</header>"
    );
  }

  function renderHero() {
    var h = RESUME.hero;
    var statsHtml = h.stats
      .map(function (s, i) {
        return (
          "<div class=\"stat hero-stat\" role=\"listitem\" style=\"--stagger:" +
          String(i) +
          "\">" +
          "<span class=\"stat-value\">" +
          esc(s.value) +
          "</span>" +
          "<span class=\"stat-label\">" +
          esc(s.label) +
          "</span>" +
          "</div>"
        );
      })
      .join("");
    var actionsHtml = h.actions
      .map(function (a) {
        return (
          "<a class=\"btn btn-" +
          esc(a.variant) +
          "\" href=\"" +
          esc(a.href) +
          "\">" +
          esc(a.label) +
          "</a>"
        );
      })
      .join("");
    return (
      "<section class=\"hero\" aria-labelledby=\"hero-title\">" +
      "<p class=\"hero-kicker hero-enter\" style=\"--enter:0\">" +
      esc(h.kicker) +
      "</p>" +
      "<p class=\"hero-label hero-enter\" style=\"--enter:1\">" +
      esc(h.label) +
      "</p>" +
      "<h1 id=\"hero-title\" class=\"hero-name hero-enter\" style=\"--enter:2\">" +
      esc(h.name) +
      "</h1>" +
      "<p class=\"hero-role-line hero-enter\" style=\"--enter:3\">" +
      esc(h.roleLine) +
      "</p>" +
      "<p class=\"hero-slash hero-enter\" style=\"--enter:4\">//</p>" +
      "<p class=\"hero-lead hero-enter\" style=\"--enter:5\">" +
      h.leadHtml +
      "</p>" +
      "<div class=\"hero-actions hero-enter\" style=\"--enter:6\">" +
      actionsHtml +
      "</div>" +
      "<div class=\"hero-stats\" role=\"list\">" +
      statsHtml +
      "</div>" +
      "<p class=\"scroll-hint scroll-hint-anim\">SCROLL</p>" +
      "</section>"
    );
  }

  function renderHighlights() {
    var hi = RESUME.highlights;
    var cards = hi.items
      .map(function (item) {
        return (
          "<article class=\"highlight-card reveal\">" +
          "<h3 class=\"highlight-title\">" +
          esc(item.title) +
          "</h3>" +
          "<p class=\"highlight-context\">" +
          esc(item.context) +
          "</p>" +
          "<ul class=\"highlight-details\">" +
          item.details
            .map(function (d) {
              return "<li>" + esc(d) + "</li>";
            })
            .join("") +
          "</ul>" +
          "</article>"
        );
      })
      .join("");
    return (
      "<section id=\"highlights\" class=\"section section--alt section-highlights\">" +
      "<p class=\"section-tag reveal\">// SELECTED IMPACT</p>" +
      "<h2 class=\"section-title reveal\">What I’ve actually shipped</h2>" +
      "<div class=\"highlights-grid\">" +
      cards +
      "</div></section>"
    );
  }

  function renderMetaStrip() {
    return (
      "<section class=\"meta-strip reveal\" aria-label=\"Quick facts\">" +
      "<div class=\"meta-grid\">" +
      RESUME.quickFacts
        .map(function (f) {
          return (
            "<div class=\"meta-item\">" +
            "<span class=\"meta-key\">" +
            esc(f.key) +
            "</span>" +
            "<span class=\"meta-val\">" +
            esc(f.val) +
            "</span>" +
            "</div>"
          );
        })
        .join("") +
      "</div></section>"
    );
  }

  function renderAbout() {
    var a = RESUME.about;
    var paras = a.paragraphs[0]
      ? "<p>" + esc(a.paragraphs[0]) + "</p>" +
      "<p class=\"about-quote\">" + esc(a.quote) + "</p>" +
      "<p>" + esc(a.paragraphs[1]) + "</p>"
      : "";
    var pillars = a.pillars
      .map(function (p) {
        return (
          "<article class=\"pillar\">" +
          "<span class=\"pillar-icon\" aria-hidden=\"true\">" +
          esc(p.icon) +
          "</span>" +
          "<h3>" +
          esc(p.title) +
          "</h3>" +
          "<p>" +
          esc(p.text) +
          "</p>" +
          "</article>"
        );
      })
      .join("");
    var links = a.links
      .map(function (l) {
        var rel;
        var target = "";
        if (l.external && l.relMe) {
          rel = " rel=\"me noopener noreferrer\"";
          target = " target=\"_blank\"";
        } else if (l.external) {
          rel = " rel=\"noopener noreferrer\"";
          target = " target=\"_blank\"";
        } else {
          rel = "";
        }
        return "<a href=\"" + esc(l.href) + "\"" + rel + target + ">" + esc(l.label) + "</a>";
      })
      .join("");
    return (
      "<section id=\"about\" class=\"section reveal reveal-slow\">" +
      "<p class=\"section-tag\">// WHO AM I</p>" +
      "<h2 class=\"section-title\">About Me</h2>" +
      "<div class=\"about-grid\">" +
      "<div class=\"about-copy\">" +
      paras +
      "</div>" +
      "<div class=\"about-pillars\">" +
      pillars +
      "</div></div>" +
      "<p class=\"section-links\">" +
      links +
      "</p></section>"
    );
  }

  function renderJobs() {
    return RESUME.jobs
      .map(function (job) {
        var note = job.note
          ? " <span class=\"job-note\">" + esc(job.note) + "</span>"
          : "";
        var bullets = job.bullets
          .map(function (t) {
            return "<li>" + esc(t) + "</li>";
          })
          .join("");
        var tags = job.tags
          .map(function (t) {
            return "<span class=\"tag\">" + esc(t) + "</span>";
          })
          .join("");
        return (
          "<article class=\"job reveal\">" +
          "<header class=\"job-head\">" +
          "<span class=\"job-dates\">" +
          esc(job.dates) +
          "</span>" +
          "<h3>" +
          esc(job.title) +
          "</h3>" +
          "<p class=\"job-company\">" +
          esc(job.company) +
          note +
          "</p></header>" +
          "<ul class=\"job-bullets\">" +
          bullets +
          "</ul>" +
          "<p class=\"job-tech\">" +
          tags +
          "</p></article>"
        );
      })
      .join("");
  }

  function renderExperience() {
    return (
      "<section id=\"experience\" class=\"section section--alt\">" +
      "<p class=\"section-tag reveal\">// CAREER PATH</p>" +
      "<h2 class=\"section-title reveal\">Work Experience</h2>" +
      "<div class=\"timeline\">" +
      renderJobs() +
      "</div></section>"
    );
  }

  function renderSkills() {
    var s = RESUME.skills;
    var tags = s.tags
      .map(function (t) {
        var cls = t.large ? "tag tag--lg" : "tag";
        return "<span class=\"" + cls + "\">" + esc(t.label) + "</span>";
      })
      .join("");
    return (
      "<section id=\"skills\" class=\"section reveal reveal-slow\">" +
      "<p class=\"section-tag\">// TECH ARSENAL</p>" +
      "<h2 class=\"section-title\">Core Skills</h2>" +
      "<p class=\"skills-intro\">" +
      esc(s.intro) +
      "</p>" +
      "<div class=\"skill-cloud\" id=\"skill-cloud\">" +
      tags +
      "</div></section>"
    );
  }

  function renderEducation() {
    var cards = RESUME.education
      .map(function (e) {
        return (
          "<article class=\"edu-card reveal\">" +
          "<h3>" +
          esc(e.school) +
          "</h3>" +
          "<p class=\"edu-year\">" +
          esc(e.year) +
          "</p>" +
          "<p>" +
          esc(e.detail) +
          "</p></article>"
        );
      })
      .join("");
    return (
      "<section id=\"education\" class=\"section section--alt\">" +
      "<p class=\"section-tag reveal\">// EDUCATION</p>" +
      "<h2 class=\"section-title reveal\">Education</h2>" +
      "<div class=\"edu-grid\">" +
      cards +
      "</div></section>"
    );
  }

  function renderContact() {
    var c = RESUME.contact;
    var title =
      "<h2 class=\"section-title\">" +
      esc(c.titleLines[0]) +
      "<br />" +
      esc(c.titleLines[1]) +
      "</h2>";
    var items = c.items
      .map(function (item) {
        var rel;
        var target = "";
        if (item.external && item.relMe) {
          rel = " rel=\"me noopener noreferrer\"";
          target = " target=\"_blank\"";
        } else if (item.external) {
          rel = " rel=\"noopener noreferrer\"";
          target = " target=\"_blank\"";
        } else if (item.relMe) {
          rel = " rel=\"me\"";
        } else {
          rel = "";
        }
        return (
          "<li class=\"reveal\">" +
          "<a href=\"" +
          esc(item.href) +
          "\"" +
          rel +
          target +
          ">" +
          "<span class=\"contact-icon\" aria-hidden=\"true\">" +
          esc(item.icon) +
          "</span>" +
          "<span>" +
          esc(item.text) +
          "</span></a></li>"
        );
      })
      .join("");
    return (
      "<section id=\"contact\" class=\"section section-contact reveal reveal-slow\">" +
      "<p class=\"section-tag\">// GET IN TOUCH</p>" +
      title +
      "<p class=\"contact-lead\">" +
      esc(c.lead) +
      "</p>" +
      "<ul class=\"contact-list\">" +
      items +
      "</ul>" +
      "<div class=\"terminal\" aria-hidden=\"true\">" +
      "<p class=\"terminal-line\"><span class=\"prompt\">rossouw@maritz:~$</span> contact</p>" +
      "<p class=\"terminal-line dim\">$ init_contact --mode=async</p>" +
      "<p class=\"terminal-line dim\">&gt; Establishing secure connection...</p>" +
      "<p class=\"terminal-line dim\">&gt; Ready to receive transmission</p>" +
      "<p class=\"terminal-line\"><span class=\"prompt\">$</span> compose_message()</p>" +
      "<p class=\"terminal-line dim indent\">name =</p>" +
      "<p class=\"terminal-line dim indent\">email =</p>" +
      "<p class=\"terminal-line dim indent\">message =</p>" +
      "<p class=\"terminal-line\"><span class=\"prompt dim\">send()</span></p>" +
      "</div></section>"
    );
  }

  function renderFooter() {
    return (
      "<footer class=\"site-footer\">" +
      "<p>" +
      "<span class=\"footer-brand\">RM</span> " +
      esc(RESUME.footer.line) +
      "</p>" +
      "<p class=\"footer-copy\">© <span id=\"year\"></span> All rights reserved</p>" +
      "</footer>"
    );
  }

  function injectJsonLd() {
    var ld = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Rossouw Maritz",
      email: "rossouwmaritz@gmail.com",
      jobTitle: "Senior Software Engineer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cape Town",
        addressCountry: "ZA",
      },
      sameAs: ["https://www.linkedin.com/in/rossouw-maritz-938a4391/"],
      knowsAbout: [
        "Go",
        "Erlang",
        "PostgreSQL",
        "Software engineering",
        "Payment systems",
        "Cryptocurrency",
        "Telecommunications",
      ],
    };
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
  }

  function renderApp() {
    return (
      renderHeader() +
      "<main>" +
      renderHero() +
      renderMetaStrip() +
      renderHighlights() +
      renderAbout() +
      renderExperience() +
      renderSkills() +
      renderEducation() +
      renderContact() +
      "</main>" +
      renderFooter()
    );
  }

  function initReveal() {
    var nodes = document.querySelectorAll(".reveal, .reveal-child");
    if (!nodes.length || !("IntersectionObserver" in window)) {
      nodes.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    nodes.forEach(function (el) {
      io.observe(el);
    });
  }

  function initHeroStats() {
    var stats = document.querySelectorAll(".hero-stat");
    stats.forEach(function (el) {
      var n = Number(el.style.getPropertyValue("--stagger").trim() || 0);
      el.style.animationDelay = 0.55 + n * 0.07 + "s";
    });
  }

  function wireNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("nav-open", open);
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
      });
    });
  }

  function initYear() {
    var yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  var root = document.getElementById("app");
  if (!root) return;
  root.innerHTML = renderApp();
  injectJsonLd();
  initYear();
  wireNav();
  initHeroStats();
  requestAnimationFrame(function () {
    initReveal();
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("reduce-motion");
  }
})();
