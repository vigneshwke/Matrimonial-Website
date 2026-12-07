/**
 * ShaadiMatch – Find Your Perfect Life Partner
 * Company: Data Alcott Systems | Task ID: WD-MAT-001
 * Core App Utilities, Theme, Navigation, Storage & Notifications
 */

(function (window) {
  'use strict';

  const STORAGE_KEYS = {
    THEME: 'sm_theme',
    USERS: 'sm_users',
    CURRENT_USER: 'sm_current_user',
    USER_DATA: 'sm_user_data', // keyed by user email or 'guest'
    VIEWS: 'sm_profile_views',
    INQUIRIES: 'sm_contact_inquiries'
  };

  function getStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      console.warn('Storage read error:', e);
      return fallback;
    }
  }

  function setStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('Storage write error:', e);
    }
  }

  function getCurrentUser() {
    return getStorage(STORAGE_KEYS.CURRENT_USER, null);
  }

  function getActiveUserKey() {
    const user = getCurrentUser();
    return user && user.email ? user.email.toLowerCase() : 'guest';
  }

  function getDefaultUserState() {
    return {
      shortlisted: [1, 2],
      sentInterests: [5],
      receivedInterests: [
        { id: 2, status: 'pending', date: '2 days ago', note: 'Hi! Our family liked your profile and values.' },
        { id: 3, status: 'pending', date: '1 day ago', note: 'Would love to connect and check horoscope compatibility.' },
        { id: 4, status: 'pending', date: '5 hours ago', note: 'Namaskaram! Excited to know more about you.' }
      ],
      matches: [1, 6],
      messages: {
        1: [
          { sender: 'them', text: 'Vanakkam! Glad we matched on ShaadiMatch.', time: '10:15 AM' },
          { sender: 'me', text: 'Vanakkam Arjun! Likewise, loved reading about your work in Chennai.', time: '10:18 AM' },
          { sender: 'them', text: 'Thank you! Would you like to introduce our families this weekend?', time: '10:22 AM' }
        ],
        6: [
          { sender: 'them', text: 'Hi! Your profile really stood out to me and my parents.', time: 'Yesterday' },
          { sender: 'me', text: 'Thank you Divya! Your architectural projects look inspiring.', time: 'Yesterday' }
        ]
      }
    };
  }

  function getAllUserStates() {
    return getStorage(STORAGE_KEYS.USER_DATA, {});
  }

  function getUserState() {
    const key = getActiveUserKey();
    const all = getAllUserStates();
    if (!all[key]) {
      all[key] = getDefaultUserState();
      setStorage(STORAGE_KEYS.USER_DATA, all);
    }
    return all[key];
  }

  function saveUserState(state) {
    const key = getActiveUserKey();
    const all = getAllUserStates();
    all[key] = state;
    setStorage(STORAGE_KEYS.USER_DATA, all);
    updateNavBadges();
  }

  function seedDefaultDemoAccount() {
    const users = getStorage(STORAGE_KEYS.USERS, []);
    const demoEmail = 'karthik.demo@shaadimatch.in';
    if (!users.some((u) => u.email.toLowerCase() === demoEmail)) {
      users.push({
        id: 'SM-DEMO-101',
        fullName: 'Karthik Subramanian',
        email: demoEmail,
        password: 'Shaadi@2026',
        gender: 'Male',
        age: 28,
        height: '5\'10"',
        religion: 'Hindu',
        caste: 'Iyer',
        motherTongue: 'Tamil',
        maritalStatus: 'Never Married',
        location: 'Chennai',
        phone: '+91 98401 22450',
        fatherName: 'R. Subramanian (Retired Bank Manager)',
        motherName: 'Lakshmi Subramanian (Homemaker)',
        siblings: '1 Younger Sister (Married)',
        familyType: 'Nuclear',
        familyValues: 'Moderate',
        ancestralOrigin: 'Thanjavur, Tamil Nadu',
        education: 'B.Tech / B.E.',
        college: 'Anna University, Chennai',
        occupation: 'Software / IT',
        company: 'TCS Digital, Chennai',
        income: '18 - 25 LPA',
        about: 'Easy-going software engineer who values family traditions, Carnatic music, filter coffee, and weekend road trips.',
        prefAgeRange: '24 - 28',
        prefReligion: 'Hindu',
        prefMotherTongue: 'Tamil',
        prefEducation: 'Graduate / Post Graduate',
        prefLocation: 'Chennai / Bengaluru',
        rashi: 'Simha (Leo)',
        nakshatra: 'Magha',
        showContact: true,
        profileViews: 148,
        createdAt: new Date().toISOString()
      });
      setStorage(STORAGE_KEYS.USERS, users);
    }
  }

  /* Toast Notification System */
  function ensureToastContainer() {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    return container;
  }

  function showToast(message, type = 'info') {
    const container = ensureToastContainer();
    const icons = {
      success: 'fa-circle-check',
      warning: 'fa-heart',
      error: 'fa-circle-exclamation',
      info: 'fa-sparkles'
    };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fa-solid ${icons[type] || 'fa-bell'}"></i><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(30px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3400);
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* Theme (Dark Mode) */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    setStorage(STORAGE_KEYS.THEME, theme);
    document.querySelectorAll('[data-theme-toggle] i').forEach((icon) => {
      icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    });
  }

  function initTheme() {
    const saved = getStorage(STORAGE_KEYS.THEME, 'light');
    applyTheme(saved);
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        showToast(next === 'dark' ? 'Dark mode enabled' : 'Light mode enabled', 'info');
      });
    });
  }

  /* Navigation, Mobile Drawer, Auth Pill & Badges */
  function updateNavBadges() {
    const state = getUserState();
    const pendingReceived = (state.receivedInterests || []).filter((r) => r.status === 'pending').length;
    const matchCount = (state.matches || []).length;

    document.querySelectorAll('[data-interest-badge]').forEach((el) => {
      const total = pendingReceived + matchCount;
      el.textContent = total;
      el.style.display = total > 0 ? 'inline-flex' : 'none';
    });

    document.querySelectorAll('[data-message-badge]').forEach((el) => {
      el.textContent = matchCount;
      el.style.display = matchCount > 0 ? 'inline-flex' : 'none';
    });
  }

  function renderNavAuth() {
    const user = getCurrentUser();
    const container = document.getElementById('navAuthArea');
    const mobileAuth = document.getElementById('mobileAuthArea');
    if (!container) return;

    if (user) {
      const initials = (user.fullName || 'User')
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

      container.innerHTML = `
        <div class="user-menu">
          <button type="button" class="user-pill" id="userMenuBtn" aria-expanded="false">
            <span class="user-pill-avatar">${escapeHtml(initials)}</span>
            <span>${escapeHtml((user.fullName || 'Member').split(' ')[0])}</span>
            <i class="fa-solid fa-chevron-down" style="font-size:0.72rem;"></i>
          </button>
          <div class="user-dropdown" id="userDropdown">
            <a href="dashboard.html"><i class="fa-solid fa-gauge-high"></i> My Dashboard</a>
            <a href="interests.html"><i class="fa-solid fa-heart"></i> Interests & Matches</a>
            <a href="messages.html"><i class="fa-solid fa-comments"></i> Messages</a>
            <button type="button" id="logoutBtn"><i class="fa-solid fa-right-from-bracket"></i> Logout</button>
          </div>
        </div>
      `;

      const menuBtn = document.getElementById('userMenuBtn');
      const dropdown = document.getElementById('userDropdown');
      menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.classList.toggle('open');
      });
      document.addEventListener('click', () => dropdown.classList.remove('open'));
      document.getElementById('logoutBtn').addEventListener('click', logoutUser);

      if (mobileAuth) {
        mobileAuth.innerHTML = `
          <a href="dashboard.html" class="btn btn-primary" style="width:100%"><i class="fa-solid fa-gauge-high"></i> Dashboard</a>
          <button type="button" class="btn btn-outline" id="mobileLogoutBtn" style="width:100%">Logout</button>
        `;
        document.getElementById('mobileLogoutBtn').addEventListener('click', logoutUser);
      }
    } else {
      container.innerHTML = `
        <a href="login.html" class="btn btn-ghost btn-sm btn-auth-desktop">Login</a>
        <a href="register.html" class="btn btn-primary btn-sm btn-auth-desktop">Register Free</a>
      `;
      if (mobileAuth) {
        mobileAuth.innerHTML = `
          <a href="login.html" class="btn btn-outline" style="width:100%">Login</a>
          <a href="register.html" class="btn btn-primary" style="width:100%">Register Free</a>
        `;
      }
    }
  }

  function logoutUser() {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    showToast('You have been logged out safely.', 'info');
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 650);
  }

  function initNavigation() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach((link) => {
      const href = link.getAttribute('href');
      if (href === path) {
        link.classList.add('active');
      }
    });

    const hamburger = document.getElementById('navHamburger');
    const drawer = document.getElementById('mobileDrawer');
    if (hamburger && drawer) {
      hamburger.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('open');
        hamburger.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
      });
      drawer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => drawer.classList.remove('open'));
      });
    }

    renderNavAuth();
    updateNavBadges();
  }

  /* Back to top & Page Loader */
  function initPageChrome() {
    const loader = document.getElementById('pageLoader');
    if (loader) {
      setTimeout(() => loader.classList.add('loaded'), 240);
    }

    const backBtn = document.getElementById('backToTop');
    if (backBtn) {
      window.addEventListener('scroll', () => {
        backBtn.classList.toggle('visible', window.scrollY > 360);
      });
      backBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function getFallbackPhoto(gender) {
    return gender === 'Female' ? 'assets/images/fallback-female.svg' : 'assets/images/fallback-male.svg';
  }

  /* Reusable Profile Card Markup */
  function createProfileCardHTML(profile) {
    const state = getUserState();
    const isShortlisted = (state.shortlisted || []).includes(profile.id);
    const isMatched = (state.matches || []).includes(profile.id);
    const isSent = (state.sentInterests || []).includes(profile.id);
    const fallback = getFallbackPhoto(profile.gender);

    let interestBtnHTML = `<button type="button" class="btn btn-primary btn-sm" data-interest-btn="${profile.id}"><i class="fa-solid fa-paper-plane"></i> Send Interest</button>`;
    if (isMatched) {
      interestBtnHTML = `<a href="messages.html?chat=${profile.id}" class="btn btn-success btn-sm"><i class="fa-solid fa-comments"></i> Mutual Match</a>`;
    } else if (isSent) {
      interestBtnHTML = `<button type="button" class="btn btn-ghost btn-sm" data-interest-btn="${profile.id}"><i class="fa-solid fa-check"></i> Interest Sent</button>`;
    }

    return `
      <article class="profile-card" data-profile-id="${profile.id}">
        <div class="profile-card-media">
          <img src="${escapeHtml(profile.photos[0])}" alt="${escapeHtml(profile.name)}" loading="lazy"
               onerror="this.onerror=null; this.src='${fallback}';">
          <div class="profile-card-badges">
            ${profile.verified ? '<span class="badge badge-verified"><i class="fa-solid fa-shield-check"></i> Verified</span>' : '<span></span>'}
            <button type="button" class="shortlist-float ${isShortlisted ? 'active' : ''}" data-shortlist-btn="${profile.id}" title="${isShortlisted ? 'Remove from Shortlist' : 'Add to Shortlist'}" aria-label="Shortlist ${escapeHtml(profile.name)}">
              <i class="fa-${isShortlisted ? 'solid' : 'regular'} fa-heart"></i>
            </button>
          </div>
          <span class="profile-card-overlay-id">${escapeHtml(profile.code)}</span>
        </div>
        <div class="profile-card-body">
          <div class="profile-card-title">
            <h3>${escapeHtml(profile.name)}</h3>
            <span class="badge badge-pink">${profile.age} yrs</span>
          </div>
          <ul class="profile-meta-list">
            <li><i class="fa-solid fa-ruler-vertical"></i> ${escapeHtml(profile.height)} • ${escapeHtml(profile.religion)} (${escapeHtml(profile.caste)})</li>
            <li><i class="fa-solid fa-language"></i> ${escapeHtml(profile.motherTongue)} • ${escapeHtml(profile.location)}</li>
            <li><i class="fa-solid fa-graduation-cap"></i> ${escapeHtml(profile.education)}</li>
            <li><i class="fa-solid fa-briefcase"></i> ${escapeHtml(profile.occupation)}</li>
          </ul>
          <div class="profile-card-actions">
            <a href="profile-details.html?id=${profile.id}" class="btn btn-outline btn-sm"><i class="fa-regular fa-eye"></i> View Profile</a>
            ${interestBtnHTML}
          </div>
        </div>
      </article>
    `;
  }

  /* Global event delegation for Shortlist & Send Interest buttons */
  function bindGlobalProfileActions() {
    document.addEventListener('click', (e) => {
      const shortlistBtn = e.target.closest('[data-shortlist-btn]');
      if (shortlistBtn) {
        const id = Number(shortlistBtn.getAttribute('data-shortlist-btn'));
        if (window.ShaadiInterests) {
          window.ShaadiInterests.toggleShortlist(id);
        }
        return;
      }

      const interestBtn = e.target.closest('[data-interest-btn]');
      if (interestBtn) {
        const id = Number(interestBtn.getAttribute('data-interest-btn'));
        if (window.ShaadiInterests) {
          window.ShaadiInterests.sendInterest(id);
        }
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    seedDefaultDemoAccount();
    initTheme();
    initNavigation();
    initPageChrome();
    bindGlobalProfileActions();
  });

  window.ShaadiApp = {
    STORAGE_KEYS,
    getStorage,
    setStorage,
    getCurrentUser,
    getUserState,
    saveUserState,
    showToast,
    escapeHtml,
    updateNavBadges,
    renderNavAuth,
    logoutUser,
    getFallbackPhoto,
    createProfileCardHTML
  };
})(window);
