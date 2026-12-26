/* ═══════════════════════════════════════════════════════════
   PORTFOLIO CONFIG — Update your contact email or links here!
   ═══════════════════════════════════════════════════════════ */
const PORTFOLIO_CONFIG = {
  fullName: 'MohammedAwol Seid Ahmed (Habib)',
  email: 'habibseid22md@gmail.com',
  githubUrl: 'https://github.com/habibseidpc-art',
  tiktokHandle: '@suna_guy1',
  tiktokUrl: 'https://www.tiktok.com/@suna_guy1',
};

/* ── Real Case Study Data (grounded in GitHub repos) ── */
const CASE_STUDIES = {
  infaq: {
    eyebrow: 'Featured Full-Stack System · Dec 2026',
    title: 'Infaq Jemma School Portal',
    description:
      'A complete, production-ready school management portal with three dedicated role experiences — Admin, Teacher, and Student — built with TypeScript end-to-end and bilingual English & Amharic localization.',
    highlights: [
      'Admin Dashboard with live statistics, teacher/student CRUD, password resets, score filtering, and student ranking exported to CSV.',
      'Teacher Workspace for creating courses, enrolling students, uploading PDFs & videos via Cloudinary, grading assessments, releasing scores, and sending advice messages.',
      'Student Portal grouping enrolled courses by teacher, displaying materials, released scores, overall class rank, and an advice inbox with unread indicators.',
      'Hardened backend security using JWT stored in httpOnly cookies, bcrypt hashing, helmet headers, CORS configuration, express-rate-limit, and Zod schema validation.',
    ],
    stack: [
      'TypeScript',
      'React 18',
      'Vite',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Prisma ORM',
      'TanStack Query',
      'Tailwind CSS',
      'Zod',
      'react-i18next (EN/AM)',
      'Cloudinary',
    ],
    liveUrl: 'https://infaq-pink.vercel.app',
    repoUrl: 'https://github.com/habibseidpc-art/Infaq',
  },
  agri: {
    eyebrow: 'Full-Stack MERN Application · 2026',
    title: 'Agricultural Extension & Crop Advisory System',
    description:
      'A full-stack MERN platform designed to bridge farmers with agricultural extension officers through structured crop guidance, clear data visualizations, and secure authenticated accounts.',
    highlights: [
      'Frontend built with React 18, React Router v6, Axios, and Chart.js for readable visual insights.',
      'RESTful backend powered by Node.js and Express.js with MongoDB Atlas for scalable production persistence.',
      'Protected user flows implemented with JSON Web Token (JWT) authentication.',
      'Clean separation between frontend and backend services for maintainability and deployment readiness.',
    ],
    stack: ['React 18', 'React Router v6', 'Axios', 'Chart.js', 'Node.js', 'Express.js', 'MongoDB Atlas', 'JWT'],
    liveUrl: '',
    repoUrl: 'https://github.com/habibseidpc-art/ip-assigment',
  },
  furqan: {
    eyebrow: 'Multilingual Educational Web · Oct 2026',
    title: 'Darul Furqan Education Center',
    description:
      'A responsive, culturally grounded website for Darul Furqan featuring bilingual Arabic (دار الفرقان) and Amharic (ዳር አል~ፉርቃን) identity, course discovery, and direct contact flows.',
    highlights: [
      'Custom responsive header and hero overlay designed specifically for bilingual Arabic and Amharic typography.',
      'Clear navigation guiding visitors and prospective students directly from course offerings to the contact portal.',
      'Deployed live on Vercel for fast global delivery on mobile and desktop devices.',
    ],
    stack: ['HTML5', 'CSS3', 'Responsive Design', 'Arabic & Amharic UI', 'Vercel'],
    liveUrl: 'https://dar-al-furquan.vercel.app',
    repoUrl: 'https://github.com/habibseidpc-art/Darul_Furqan',
  },
  amazon: {
    eyebrow: 'Interactive E-Commerce Storefront · Sep 2026',
    title: 'Amazon-Style E-Commerce Web App',
    description:
      'A multi-page JavaScript storefront recreating the core online shopping journey — browsing products, managing a live cart, completing checkout, reviewing orders, and tracking shipments.',
    highlights: [
      'Modular JavaScript architecture split into data, scripts, and dedicated page styles for maintainability.',
      'Dynamic cart state updating totals, delivery options, and checkout summaries without page friction.',
      'Dedicated Orders and Shipment Tracking pages delivering a complete e-commerce user journey.',
      'Hosted live on GitHub Pages for instant browser exploration.',
    ],
    stack: ['JavaScript ES6+', 'HTML5', 'CSS3', 'Modular Scripts', 'GitHub Pages'],
    liveUrl: 'https://habibseidpc-art.github.io/My-Amazon-Project-use-js/amazon.html',
    repoUrl: 'https://github.com/habibseidpc-art/My-Amazon-Project-use-js',
  },
  chatbot: {
    eyebrow: 'Conversational Web App · Nov 2026',
    title: 'Interactive Chatbot Project',
    description:
      'A sleek, fast-loading conversational web application built with Vite and modern frontend bundling, crafted for smooth messaging interactions across phone and desktop screens.',
    highlights: [
      'Optimized production build deployed via Vite asset bundling for quick initial load.',
      'Clean conversational interface focused on readability, spacing, and mobile usability.',
      'Live deployment available immediately on GitHub Pages.',
    ],
    stack: ['React', 'Vite', 'JavaScript', 'CSS3', 'GitHub Pages'],
    liveUrl: 'https://habibseidpc-art.github.io/chatbot-project/',
    repoUrl: 'https://github.com/habibseidpc-art/chatbot-project',
  },
  juice: {
    eyebrow: 'Interactive Ordering UI · Jul 2026',
    title: 'Fresh Juice Cafe Ordering App',
    description:
      'A bright, interactive web application allowing customers to build and customize their ideal juice blend directly in the browser with lively feedback and clean layout structure.',
    highlights: [
      'Custom ingredient builder powered by clean vanilla JavaScript state handling.',
      'Dedicated visual hierarchy guiding users smoothly from selection to order confirmation.',
      'Responsive styling tuned for mobile ordering scenarios.',
    ],
    stack: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Interactive Forms'],
    liveUrl: 'https://habibseidpc-art.github.io/Juice-order_web/juice-order/',
    repoUrl: 'https://github.com/habibseidpc-art/Juice-order_web',
  },
  hadis: {
    eyebrow: 'Community Center Website · Aug 2026',
    title: 'Darul Hadis Web Platform',
    description:
      'An accessible community and educational center website combining Arabic Amiri display typography with clean Poppins UI copy and clear Amharic navigation.',
    highlights: [
      'Thoughtful bilingual pairing of Arabic (دار الحديث) and Amharic (ዳሩል ሀዲስ) brand identity.',
      'Clean hero presentation, welcome card, and direct contact pathway.',
      'Mobile-friendly layout engineered with pure semantic HTML5 and CSS3.',
    ],
    stack: ['HTML5', 'CSS3', 'Google Fonts (Amiri & Poppins)', 'Responsive Web'],
    liveUrl: '',
    repoUrl: 'https://github.com/habibseidpc-art/DarulHadis-Web',
  },
  login: {
    eyebrow: 'UI Craft · Feb 2026',
    title: 'Modern Authentication UI',
    description:
      'A focused, clean login interface built to practice balanced visual hierarchy, form accessibility, and modern CSS aesthetics — deployed live on GitHub Pages.',
    highlights: [
      'Responsive centering and spacing that adapts cleanly from mobile phones to widescreen displays.',
      'Refined input styling and clear call-to-action contrast for effortless user flow.',
    ],
    stack: ['HTML5', 'CSS3', 'Responsive Form UI'],
    liveUrl: 'https://habibseidpc-art.github.io/login-page/',
    repoUrl: 'https://github.com/habibseidpc-art/login-page',
  },
};

/* ── Social Media Manager Process Steps ── */
const PROCESS_STEPS = [
  {
    title: 'Audience Strategy & Positioning',
    body: 'Before posting a single clip, I clarify who the account is speaking to, what makes the brand distinct, and which repeatable content pillars turn casual viewers into followers and customers.',
    deliverables: [
      'Clear content pillars tailored to brand & audience goals',
      'Weekly posting cadence & platform-native format plan',
      'Profile bio, hook positioning & visual brand alignment',
    ],
    kpi: 'Primary Focus: <strong>Clarity, Repeatability &amp; Brand Trust</strong>',
  },
  {
    title: 'Retention Hooks & Scripting',
    body: 'Short-form attention is won or lost in the first 3 seconds. I structure tight, conversational scripts that open with curiosity, deliver real value fast, and close with a natural call-to-action.',
    deliverables: [
      'Scroll-stopping opening hooks for TikTok & Reels',
      'Paced talking-head, demo, and storytelling scripts',
      'Actionable captions and targeted keyword hashtags',
    ],
    kpi: 'Primary Focus: <strong>3-Second Hold Rate &amp; Watch Time</strong>',
  },
  {
    title: 'Production, Editing & Publishing',
    body: 'Clean cuts, readable on-screen captions, crisp audio pacing, and timely uploads make content feel trustworthy and effortless to finish — especially on mobile screens.',
    deliverables: [
      'Dynamic short-form pacing with readable captions',
      'Consistent thumbnail & cover aesthetics across the grid',
      'Organized scheduling for peak audience activity windows',
    ],
    kpi: 'Primary Focus: <strong>Completion Rate &amp; Shareability</strong>',
  },
  {
    title: 'Community & Data-Backed Growth',
    body: 'Posting is only half the job. I reply actively in comments, monitor which formats drive saves and follows, and turn audience questions straight into the next week of high-performing ideas.',
    deliverables: [
      'Active comment & DM engagement to build loyalty',
      'Simple weekly performance review of top vs. weak hooks',
      'Iterative creative experiments based on real feedback',
    ],
    kpi: 'Primary Focus: <strong>Saves, Shares &amp; Real Inquiries</strong>',
  },
];

/* ── Helpers ── */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

let toastTimer;
function showToast(msg) {
  const toast = $('#toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
    showToast(successMsg);
  }
}

/* ── Theme Toggle ── */
const htmlEl = document.documentElement;
const savedTheme = localStorage.getItem('habib-theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  htmlEl.setAttribute('data-theme', savedTheme);
}

$('#themeToggle').addEventListener('click', () => {
  const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', next);
  localStorage.setItem('habib-theme', next);
  showToast(next === 'light' ? 'Switched to Ivory Light Mode' : 'Switched to Obsidian Dark Mode');
});

/* ── Dynamic Config & Year ── */
$('#yearNow').textContent = new Date().getFullYear();
const emailDisplay = $('#emailDisplay');
const printEmailLine = $('#printEmailLine');
if (PORTFOLIO_CONFIG.email) {
  emailDisplay.textContent = PORTFOLIO_CONFIG.email;
  printEmailLine.textContent = `Email: ${PORTFOLIO_CONFIG.email}`;
} else {
  emailDisplay.textContent = 'Send via Contact Form →';
  printEmailLine.textContent = '';
}

/* ── Sticky Header, Progress Bar & Active Nav ── */
const header = $('#siteHeader');
const progressBar = $('#scrollProgress');
const navLinks = $$('.nav-link');
const sections = navLinks.map((a) => $(a.getAttribute('href'))).filter(Boolean);

window.addEventListener(
  'scroll',
  () => {
    const scrollY = window.scrollY;
    header.classList.toggle('scrolled', scrollY > 18);

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (scrollY / maxScroll) * 100) : 0;
    progressBar.style.width = `${pct}%`;

    let activeId = '';
    for (const sec of sections) {
      if (scrollY >= sec.offsetTop - 160) activeId = `#${sec.id}`;
    }
    navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === activeId));
  },
  { passive: true }
);

/* ── Mobile Drawer ── */
const menuToggle = $('#menuToggle');
const mobileDrawer = $('#mobileDrawer');

function setDrawer(open) {
  menuToggle.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  mobileDrawer.classList.toggle('open', open);
  mobileDrawer.setAttribute('aria-hidden', String(!open));
  document.body.style.overflow = open ? 'hidden' : '';
}

menuToggle.addEventListener('click', () => setDrawer(!mobileDrawer.classList.contains('open')));
$$('.mobile-nav-link').forEach((link) => link.addEventListener('click', () => setDrawer(false)));

/* ── Resume Print Buttons ── */
['#printResumeNav', '#printResumeMobile', '#printResumeHero'].forEach((id) => {
  const btn = $(id);
  if (btn) {
    btn.addEventListener('click', () => {
      setDrawer(false);
      window.print();
    });
  }
});

/* ── Scroll Reveal & Count-Up Metrics ── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
);

$$('.reveal').forEach((el) => revealObserver.observe(el));

function revealPassedElements() {
  const vh = window.innerHeight;
  $$('.reveal:not(.visible)').forEach((el) => {
    if (el.getBoundingClientRect().top < vh + 40) {
      el.classList.add('visible');
      revealObserver.unobserve(el);
    }
  });
}

window.addEventListener('scroll', revealPassedElements, { passive: true });
revealPassedElements();

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      const start = performance.now();
      const duration = 900;

      function tick(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      countObserver.unobserve(el);
    });
  },
  { threshold: 0.5 }
);

$$('[data-count]').forEach((el) => countObserver.observe(el));

/* ── Project Filters ── */
const filterBtns = $$('.filter-btn');
const projectCards = $$('.project-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-selected', String(b === btn));
    });

    projectCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
      if (match) {
        card.classList.add('visible');
      }
    });
  });
});

/* ── Case Study Modal ── */
const modal = $('#caseModal');
const modalBody = $('#modalBody');
const modalClose = $('#modalClose');

function openCaseStudy(key) {
  const item = CASE_STUDIES[key];
  if (!item) return;

  modalBody.innerHTML = `
    <p class="modal-eyebrow">${item.eyebrow}</p>
    <h3 class="modal-title" id="modalTitle">${item.title}</h3>
    <p class="modal-desc">${item.description}</p>

    <div class="modal-section">
      <h4>Key Highlights</h4>
      <ul class="modal-highlights">
        ${item.highlights.map((h) => `<li>${h}</li>`).join('')}
      </ul>
    </div>

    <div class="modal-section">
      <h4>Technologies &amp; Craft</h4>
      <div class="tech-pills">
        ${item.stack.map((t) => `<span>${t}</span>`).join('')}
      </div>
    </div>

    <div class="modal-actions">
      ${
        item.liveUrl
          ? `<a href="${item.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open Live Website ↗</a>`
          : ''
      }
      <a href="${item.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">View Source on GitHub ↗</a>
    </div>
  `;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  modalClose.focus();
}

function closeCaseStudy() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

$$('.open-case-study').forEach((btn) =>
  btn.addEventListener('click', () => openCaseStudy(btn.dataset.project))
);

modalClose.addEventListener('click', closeCaseStudy);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeCaseStudy();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeCaseStudy();
});

/* ── Social Media Interactive Process Tabs ── */
const processTabs = $$('.process-tab');
const processContent = $('#processContent');

function renderProcessStep(index) {
  const step = PROCESS_STEPS[index];
  processContent.innerHTML = `
    <div>
      <h3>${step.title}</h3>
      <p>${step.body}</p>
    </div>
    <ul class="deliverables-list">
      ${step.deliverables.map((d) => `<li>${d}</li>`).join('')}
    </ul>
    <div class="process-kpi">${step.kpi}</div>
  `;
}

renderProcessStep(0);
processTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const idx = Number(tab.dataset.step);
    processTabs.forEach((t) => {
      t.classList.toggle('active', t === tab);
      t.setAttribute('aria-selected', String(t === tab));
    });
    processContent.style.animation = 'none';
    // Force reflow to restart animation smoothly
    void processContent.offsetWidth;
    processContent.style.animation = '';
    renderProcessStep(idx);
  });
});

/* ── Copy Buttons ── */
$('#copyHandleBtn').addEventListener('click', () => {
  copyText(PORTFOLIO_CONFIG.tiktokHandle, `Copied ${PORTFOLIO_CONFIG.tiktokHandle} to clipboard!`);
});

$('#copyPortfolioEmailBtn').addEventListener('click', () => {
  if (PORTFOLIO_CONFIG.email) {
    copyText(PORTFOLIO_CONFIG.email, `Copied ${PORTFOLIO_CONFIG.email} to clipboard!`);
  } else {
    $('#senderName').focus();
    showToast('Use the message form or add your email in script.js');
  }
});

/* ── Contact Form ── */
const contactForm = $('#contactForm');
const formFeedback = $('#formFeedback');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = $('#senderName').value.trim();
  const email = $('#senderEmail').value.trim();
  const type = $('#inquiryType').value;
  const message = $('#senderMessage').value.trim();

  if (!name || !email || !message) {
    formFeedback.className = 'form-feedback err';
    formFeedback.textContent = 'Please fill in your name, email address, and message.';
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formFeedback.className = 'form-feedback err';
    formFeedback.textContent = 'Please enter a valid email address.';
    return;
  }

  if (PORTFOLIO_CONFIG.email) {
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${type} — ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\nTopic: ${type}\n\n${message}`);
    window.location.href = `mailto:${PORTFOLIO_CONFIG.email}?subject=${subject}&body=${body}`;
    formFeedback.className = 'form-feedback ok';
    formFeedback.textContent = 'Opening your email app with your message ready to send!';
  } else {
    const summary = `Inquiry for ${PORTFOLIO_CONFIG.fullName}\nFrom: ${name} (${email})\nRole/Topic: ${type}\n\n${message}`;
    copyText(summary, 'Message copied — paste into TikTok DM or email!');
    formFeedback.className = 'form-feedback ok';
    formFeedback.textContent =
      'Thanks! Your formatted message is copied to your clipboard. Add your email in script.js to enable direct mailto sending.';
  }

  contactForm.reset();
});
