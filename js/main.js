/* ==========================================================================
   DYNAMOZ '26 — Main Script
   Requires data.js to be loaded first.
   ========================================================================== */

let currentTab = 'technical';
let pendingRegisterEvent = null;

/* --------------------------------------------------------------------
   Countdown Timer
   -------------------------------------------------------------------- */

const targetDate = new Date(COUNTDOWN_TARGET).getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const difference = targetDate - now;

  const daysEl = document.getElementById("timer-days");
  const hoursEl = document.getElementById("timer-hours");
  const minsEl = document.getElementById("timer-mins");
  const secsEl = document.getElementById("timer-secs");

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  if (difference > 0) {
    daysEl.innerText = String(Math.floor(difference / (1000 * 60 * 60 * 24))).padStart(2, '0');
    hoursEl.innerText = String(Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0');
    minsEl.innerText = String(Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
    secsEl.innerText = String(Math.floor((difference % (1000 * 60)) / 1000)).padStart(2, '0');
  } else {
    daysEl.innerText = hoursEl.innerText = minsEl.innerText = secsEl.innerText = "00";
  }
}

/* --------------------------------------------------------------------
   Ambient Ember Particles
   -------------------------------------------------------------------- */

function spawnEmbers() {
  const field = document.getElementById('ember-field');
  if (!field) return;
  // Fewer floating embers on small/mobile screens — same effect, lighter on the GPU.
  const emberCount = window.innerWidth < 768 ? 12 : 28;
  for (let i = 0; i < emberCount; i++) {
    const e = document.createElement('span');
    e.className = 'ember';
    e.style.left = Math.random() * 100 + '%';
    e.style.animationDuration = (6 + Math.random() * 8) + 's';
    e.style.animationDelay = (Math.random() * 8) + 's';
    const size = 2 + Math.random() * 4;
    e.style.width = size + 'px';
    e.style.height = size + 'px';
    e.style.opacity = 0.4 + Math.random() * 0.6;
    field.appendChild(e);
  }
}

/* --------------------------------------------------------------------
   Entry Activation Sequence
   -------------------------------------------------------------------- */

function spawnBurstEmbers() {
  // Fewer burst particles on mobile — same visual burst effect, lighter load
  // right when the ignite transition is already doing a lot of work.
  const count = window.innerWidth < 768 ? 22 : 40;
  for (let i = 0; i < count; i++) {
    const e = document.createElement('span');
    e.className = 'ember-burst';
    const angle = Math.random() * Math.PI * 2;
    const dist = 140 + Math.random() * 280;
    e.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
    e.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
    e.style.animationDelay = (Math.random() * 0.18) + 's';
    document.body.appendChild(e);
    setTimeout(() => e.remove(), 1300);
  }
}

function launchRealm() {
  const introScreen = document.getElementById('intro-screen');
  const logo = document.getElementById('intro-logo');
  const flash = document.getElementById('ignite-flash');
  const hexes = document.querySelectorAll('.realm-hex');

  if (logo) logo.classList.add('igniting');
  if (flash) flash.classList.add('fire');
  hexes.forEach(h => h.classList.add('fire'));
  spawnBurstEmbers();

  setTimeout(() => {
    if (introScreen) {
      introScreen.style.opacity = '0';
      introScreen.style.pointerEvents = 'none';
    }
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
      mainContent.style.opacity = '1';
      mainContent.classList.add('powered-up');
    }
    setTimeout(() => { if (introScreen) introScreen.style.display = 'none'; }, 500);
  }, 550);
}

/* --------------------------------------------------------------------
   Events Grid (Altruixx Full Poster View Implementation)
   -------------------------------------------------------------------- */

function renderEvents() {
  const grid = document.getElementById('events-grid');
  if (!grid) return;
  grid.innerHTML = '';

  const filtered = currentTab === 'all'
    ? events
    : events.filter(e => e.type === currentTab);

  filtered.forEach(event => {
    const card = document.createElement('div');
    card.className = "dance-card";

    // Participation Text Formatting
    let participationText = 'Solo Participant';
    if (event.maxTeam && event.maxTeam > 1) {
      participationText = `${event.minTeam || 1}-${event.maxTeam} Members`;
    } else if (event.teamSize) {
      participationText = event.teamSize;
    }

    card.innerHTML = `
      <div class="card-image-wrapper">
        <img src="${event.poster}" alt="${event.title}" loading="lazy" decoding="async" onerror="this.src='https://via.placeholder.com/400x550?text=Poster+Not+Found'">
        <span class="absolute top-3 right-3 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-black/80 border border-green-500/60 text-green-400 z-10 backdrop-blur-md">
          ${event.type === 'technical' ? 'Technical' : 'Non-Technical'}
        </span>
      </div>
      
      <div class="card-content">
        <div class="mb-3">
          <h3 class="text-xl font-black text-white hover:text-green-400 transition tracking-wide uppercase">${event.title}</h3>
          <p class="text-gray-400 text-xs mt-1.5 line-clamp-2 leading-relaxed">${event.description}</p>
        </div>

        <div>
          <!-- Bottom Participation Text -->
          <div class="card-footer-meta">
            <span class="flex items-center gap-1.5 text-xs text-green-400 font-semibold">
              <i data-lucide="users" class="w-4 h-4"></i>
              <span>${participationText}</span>
            </span>
          </div>

          <!-- Rounded Altruixx Style Button -->
          <button type="button" data-event-title="${event.title}" class="register-btn cyber-btn cyber-btn-green w-full py-3 rounded-xl uppercase text-xs tracking-widest font-black flex items-center justify-center gap-2">
            <span>Register Now</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  document.querySelectorAll('.register-btn').forEach(btn => {
    btn.addEventListener('click', () => openRegisterModal(btn.getAttribute('data-event-title')));
  });

  if (window.lucide) lucide.createIcons();
}

/* --------------------------------------------------------------------
   About / Guidelines / Contact Sections
   -------------------------------------------------------------------- */

function renderAbout() {
  const grid = document.getElementById('about-highlights');
  if (!grid) return;
  grid.innerHTML = aboutHighlights.map(item => `
    <div class="p-4 bg-neutral-900/80 border border-neutral-800 rounded-lg text-center dance-card">
      <div class="w-10 h-10 mx-auto mb-2 rounded-full bg-green-950/70 border border-green-600/60 flex items-center justify-center">
        <i data-lucide="${item.icon}" class="w-5 h-5 text-green-400"></i>
      </div>
      <h4 class="text-xs font-black uppercase tracking-wider text-white">${item.title}</h4>
      <p class="text-[11px] text-gray-400 mt-1 leading-snug">${item.desc}</p>
    </div>
  `).join('');
}

function renderGuidelines() {
  const list = document.getElementById('guidelines-list');
  if (!list) return;
  list.innerHTML = guidelines.map((rule, i) => `
    <li class="flex gap-3 items-start p-3 bg-neutral-900/70 border border-neutral-800 rounded-md">
      <span class="flex-none w-6 h-6 rounded-full bg-green-950/70 border border-green-600/60 text-green-400 text-[11px] font-black flex items-center justify-center">${i + 1}</span>
      <span class="text-xs sm:text-sm text-gray-300 leading-relaxed">${rule}</span>
    </li>
  `).join('');
}

function renderContact() {
  const addrEl = document.getElementById('contact-address');
  const emailEl = document.getElementById('contact-email');
  const phoneEl = document.getElementById('contact-phone');
  const mapLink = document.getElementById('contact-map-link');
  const coordWrap = document.getElementById('contact-coordinators');
  const socialWrap = document.getElementById('contact-socials');
  const footerSocialWrap = document.getElementById('footer-socials');

  if (addrEl) addrEl.textContent = contactInfo.address;
  if (emailEl) { emailEl.textContent = contactInfo.email; emailEl.href = `mailto:${contactInfo.email}`; }
  if (phoneEl) { phoneEl.textContent = contactInfo.phone; phoneEl.href = `tel:${contactInfo.phone.replace(/\s+/g, '')}`; }
  if (mapLink) mapLink.href = contactInfo.mapUrl;

  if (coordWrap) {
    coordWrap.innerHTML = contactInfo.coordinators.map(c => `
      <div class="p-4 bg-neutral-900/80 border border-neutral-800 rounded-lg">
        <p class="text-[10px] text-green-500 font-bold uppercase tracking-widest">${c.role}</p>
        <p class="text-sm font-bold text-white mt-1">${c.name}</p>
        <a href="tel:${c.phone.replace(/\s+/g, '')}" class="text-xs text-gray-400 hover:text-green-400 transition flex items-center gap-1.5 mt-2">
          <i data-lucide="phone" class="w-3.5 h-3.5"></i> ${c.phone}
        </a>
      </div>
    `).join('');
  }

  if (socialWrap) {
    socialWrap.innerHTML = contactInfo.socials.map(s => `
      <a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.label}" class="cyber-btn cyber-btn-dark w-11 h-11 flex items-center justify-center">
        <i data-lucide="${s.icon}" class="w-4 h-4"></i>
      </a>
    `).join('');
  }

  if (footerSocialWrap) {
    footerSocialWrap.innerHTML = contactInfo.socials.map(s => `
      <a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.label}" class="cyber-btn cyber-btn-dark w-9 h-9 flex items-center justify-center">
        <i data-lucide="${s.icon}" class="w-3.5 h-3.5"></i>
      </a>
    `).join('');
  }
}

/* --------------------------------------------------------------------
   Mobile Navigation & Tabs
   -------------------------------------------------------------------- */

function toggleMobileMenu(forceClose) {
  const menu = document.getElementById('mobile-menu');
  const btn = document.getElementById('mobile-menu-btn');
  const icon = document.getElementById('mobile-menu-icon');
  if (!menu || !btn || !icon) return;

  const shouldOpen = forceClose === true ? false : menu.classList.contains('hidden');
  menu.classList.toggle('hidden', !shouldOpen);
  menu.classList.toggle('flex', shouldOpen);
  btn.setAttribute('aria-expanded', String(shouldOpen));
  icon.setAttribute('data-lucide', shouldOpen ? 'x' : 'menu');
  if (window.lucide) lucide.createIcons();
}

function setActiveTabStyles(activeId) {
  const tabs = ['tab-all', 'tab-tech', 'tab-nontech'];
  tabs.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const base = "cyber-btn px-5 sm:px-8 py-2.5 uppercase font-bold text-xs tracking-widest flex items-center gap-2";
    el.className = id === activeId ? `${base} cyber-btn-green` : `${base} cyber-btn-dark`;
  });
}

function switchTab(type) {
  currentTab = type;
  const idMap = { all: 'tab-all', technical: 'tab-tech', 'non-technical': 'tab-nontech' };
  setActiveTabStyles(idMap[type]);
  renderEvents();
}

/* --------------------------------------------------------------------
   Registration Modal
   -------------------------------------------------------------------- */

function openRegisterModal(eventTitle) {
  pendingRegisterEvent = eventTitle || null;
  const backdrop = document.getElementById('register-modal-backdrop');
  const label = document.getElementById('register-modal-event');
  if (label) {
    label.textContent = eventTitle ? `for ${eventTitle}` : 'for DYNAMOZ \'26';
  }
  if (backdrop) {
    backdrop.classList.add('open');
    document.body.classList.add('no-scroll');
  }
}

function closeRegisterModal() {
  const backdrop = document.getElementById('register-modal-backdrop');
  if (backdrop) backdrop.classList.remove('open');
  document.body.classList.remove('no-scroll');
  pendingRegisterEvent = null;
}

function confirmRegister() {
  window.open(GOOGLE_FORM_URL, '_blank', 'noopener');
  closeRegisterModal();
}

/* --------------------------------------------------------------------
   Init
   -------------------------------------------------------------------- */

window.addEventListener('DOMContentLoaded', () => {
  if (typeof events === 'undefined' || typeof GOOGLE_FORM_URL === 'undefined') {
    console.error(
      'DYNAMOZ 26: js/data.js did not load. Make sure the css/ and js/ folders ' +
      'sit in the same directory as index.html, then reload the page.'
    );
    return;
  }

  // Populate static details
  const sympDate = document.getElementById('display-symp-date');
  const deadline = document.getElementById('display-deadline');
  const sympDesc = document.getElementById('display-symp-desc');
  const hod = document.getElementById('display-hod');
  const hodDesc = document.getElementById('display-hod-desc');
  const coord = document.getElementById('display-coordinator');
  const coordDesc = document.getElementById('display-coord-desc');

  if (sympDate) sympDate.textContent = SYMPOSIUM_DATE_DISPLAY;
  if (deadline) deadline.textContent = REGISTRATION_DEADLINE_DISPLAY;
  if (sympDesc) sympDesc.textContent = staffData.desc;
  if (hod) hod.textContent = staffData.hod;
  if (hodDesc) hodDesc.textContent = staffData.hodDesc;
  if (coord) coord.textContent = staffData.coordinator;
  if (coordDesc) coordDesc.textContent = staffData.coordDesc;

  spawnEmbers();
  updateCountdown();
  setInterval(updateCountdown, 1000);

  renderEvents();
  renderAbout();
  renderGuidelines();
  renderContact();
  if (window.lucide) lucide.createIcons();

  // Event Listeners
  const enterBtn = document.getElementById('enter-btn');
  const introLogo = document.getElementById('intro-logo');
  const tabAll = document.getElementById('tab-all');
  const tabTech = document.getElementById('tab-tech');
  const tabNonTech = document.getElementById('tab-nontech');
  const heroRegBtn = document.getElementById('hero-register-btn');
  const modalCancel = document.getElementById('register-modal-cancel');
  const modalConfirm = document.getElementById('register-modal-confirm');
  const modalBackdrop = document.getElementById('register-modal-backdrop');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');

  if (enterBtn) enterBtn.addEventListener('click', launchRealm);
  if (introLogo) introLogo.addEventListener('click', launchRealm);
  if (tabAll) tabAll.addEventListener('click', () => switchTab('all'));
  if (tabTech) tabTech.addEventListener('click', () => switchTab('technical'));
  if (tabNonTech) tabNonTech.addEventListener('click', () => switchTab('non-technical'));

  if (heroRegBtn) heroRegBtn.addEventListener('click', () => openRegisterModal(null));
  if (modalCancel) modalCancel.addEventListener('click', closeRegisterModal);
  if (modalConfirm) modalConfirm.addEventListener('click', confirmRegister);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target.id === 'register-modal-backdrop') closeRegisterModal();
    });
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', () => toggleMobileMenu());
  document.querySelectorAll('.mobile-menu-link').forEach(link => {
    link.addEventListener('click', () => toggleMobileMenu(true));
  });
});