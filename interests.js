/**
 * ShaadiMatch – Shortlist, Sent/Received Interests, Mutual Matches & Dashboard
 * Company: Data Alcott Systems | Task ID: WD-MAT-001
 */

(function (window) {
  'use strict';

  function toggleShortlist(profileId) {
    const state = window.ShaadiApp.getUserState();
    const profile = window.ShaadiProfiles.getProfileById(profileId);
    const idx = state.shortlisted.indexOf(profileId);

    if (idx === -1) {
      state.shortlisted.push(profileId);
      window.ShaadiApp.showToast(`${profile.name} added to your Shortlist!`, 'success');
    } else {
      state.shortlisted.splice(idx, 1);
      window.ShaadiApp.showToast(`${profile.name} removed from Shortlist.`, 'info');
    }

    window.ShaadiApp.saveUserState(state);
    refreshCurrentViews();
  }

  function sendInterest(profileId) {
    const state = window.ShaadiApp.getUserState();
    const profile = window.ShaadiProfiles.getProfileById(profileId);

    if (state.matches.includes(profileId)) {
      window.ShaadiApp.showToast(`You are already matched with ${profile.name}!`, 'info');
      return;
    }

    // Check if the other person already sent an incoming pending interest -> instant Mutual Match!
    const incoming = state.receivedInterests.find((r) => r.id === profileId && r.status === 'pending');
    if (incoming) {
      acceptInterest(profileId);
      return;
    }

    if (state.sentInterests.includes(profileId)) {
      window.ShaadiApp.showToast(`Interest already sent to ${profile.name}.`, 'info');
      return;
    }

    state.sentInterests.push(profileId);
    window.ShaadiApp.saveUserState(state);
    window.ShaadiApp.showToast(`Interest sent to ${profile.name}!`, 'success');
    refreshCurrentViews();
  }

  function withdrawInterest(profileId) {
    const state = window.ShaadiApp.getUserState();
    const profile = window.ShaadiProfiles.getProfileById(profileId);
    state.sentInterests = state.sentInterests.filter((id) => id !== profileId);
    window.ShaadiApp.saveUserState(state);
    window.ShaadiApp.showToast(`Interest to ${profile.name} withdrawn.`, 'info');
    refreshCurrentViews();
  }

  function acceptInterest(profileId) {
    const state = window.ShaadiApp.getUserState();
    const profile = window.ShaadiProfiles.getProfileById(profileId);

    const rec = state.receivedInterests.find((r) => r.id === profileId);
    if (rec) rec.status = 'accepted';

    if (!state.matches.includes(profileId)) {
      state.matches.unshift(profileId);
    }

    if (!state.messages[profileId]) {
      state.messages[profileId] = [
        {
          sender: 'them',
          text: `Namaskaram! So happy we are a Mutual Match on ShaadiMatch. Looking forward to knowing you better!`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ];
    }

    window.ShaadiApp.saveUserState(state);
    window.ShaadiApp.showToast(`It's a Mutual Match with ${profile.name}! You can now chat.`, 'warning');
    showMatchBanner(profile);
    refreshCurrentViews();
  }

  function rejectInterest(profileId) {
    const state = window.ShaadiApp.getUserState();
    const profile = window.ShaadiProfiles.getProfileById(profileId);
    const rec = state.receivedInterests.find((r) => r.id === profileId);
    if (rec) rec.status = 'rejected';
    window.ShaadiApp.saveUserState(state);
    window.ShaadiApp.showToast(`Declined interest from ${profile.name}.`, 'info');
    refreshCurrentViews();
  }

  /* Simulate an instant match response on a sent interest for demonstration */
  function simulateMatchResponse(profileId) {
    const state = window.ShaadiApp.getUserState();
    const profile = window.ShaadiProfiles.getProfileById(profileId);
    state.sentInterests = state.sentInterests.filter((id) => id !== profileId);
    if (!state.matches.includes(profileId)) {
      state.matches.unshift(profileId);
    }
    if (!state.messages[profileId]) {
      state.messages[profileId] = [
        {
          sender: 'them',
          text: `Hi! Thank you for sending interest. My family loved your profile too!`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ];
    }
    window.ShaadiApp.saveUserState(state);
    window.ShaadiApp.showToast(`${profile.name} accepted your interest! Mutual Match created.`, 'warning');
    showMatchBanner(profile);
    refreshCurrentViews();
  }

  function showMatchBanner(profile) {
    const banner = document.getElementById('matchAlertBanner');
    if (!banner) return;
    banner.classList.remove('hidden');
    banner.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">
        <div>
          <strong><i class="fa-solid fa-heart"></i> Mutual Match Celebration!</strong>
          <p class="mt-1">You and <strong>${window.ShaadiApp.escapeHtml(profile.name)}</strong> are now mutually matched. Start a conversation today!</p>
        </div>
        <a href="messages.html?chat=${profile.id}" class="btn btn-primary btn-sm"><i class="fa-solid fa-comments"></i> Message ${window.ShaadiApp.escapeHtml(profile.name.split(' ')[0])}</a>
      </div>
    `;
  }

  function refreshCurrentViews() {
    if (typeof window.reRenderSearchResults === 'function') window.reRenderSearchResults();
    const feat = document.getElementById('featuredProfilesGrid');
    if (feat && window.ShaadiProfiles) {
      feat.innerHTML = window.ShaadiProfiles.PROFILES.filter((p) => p.featured).slice(0, 6).map((p) => window.ShaadiApp.createProfileCardHTML(p)).join('');
    }
    if (document.getElementById('profileDetailRoot') && window.ShaadiProfiles) {
      window.ShaadiProfiles.renderProfileDetailsPage(true);
    }
    renderInterestsPage();
    renderDashboardPage();
  }

  /* Interests & Matches Page */
  function renderInterestsPage() {
    const receivedBox = document.getElementById('receivedList');
    const sentBox = document.getElementById('sentList');
    const matchesBox = document.getElementById('matchesList');
    if (!receivedBox || !sentBox || !matchesBox || !window.ShaadiProfiles) return;

    const state = window.ShaadiApp.getUserState();
    const esc = window.ShaadiApp.escapeHtml;

    const pendingReceived = state.receivedInterests.filter((r) => r.status === 'pending');
    document.getElementById('tabCountReceived').textContent = pendingReceived.length;
    document.getElementById('tabCountSent').textContent = state.sentInterests.length;
    document.getElementById('tabCountMatches').textContent = state.matches.length;

    // Received Interests
    if (pendingReceived.length === 0) {
      receivedBox.innerHTML = `<div class="empty-state"><i class="fa-regular fa-envelope-open"></i><h3>No Pending Received Interests</h3><p class="text-muted mt-1">Browse profiles to discover new connections.</p></div>`;
    } else {
      receivedBox.innerHTML = pendingReceived.map((item) => {
        const p = window.ShaadiProfiles.getProfileById(item.id);
        const fb = window.ShaadiApp.getFallbackPhoto(p.gender);
        return `
          <div class="interest-item">
            <div class="interest-user">
              <img src="${esc(p.photos[0])}" alt="${esc(p.name)}" class="interest-avatar" onerror="this.onerror=null; this.src='${fb}';">
              <div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  <h3>${esc(p.name)}</h3>
                  <span class="badge badge-pink">${p.age} yrs</span>
                  <span class="badge badge-gold">${esc(item.date)}</span>
                </div>
                <p class="text-muted" style="font-size:0.9rem;">${esc(p.roleTitle)} • ${esc(p.location)} • ${esc(p.motherTongue)}</p>
                <p style="font-size:0.88rem;margin-top:6px;color:var(--text-secondary);">"${esc(item.note)}"</p>
              </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;">
              <a href="profile-details.html?id=${p.id}" class="btn btn-ghost btn-sm">View</a>
              <button type="button" class="btn btn-success btn-sm" onclick="window.ShaadiInterests.acceptInterest(${p.id})"><i class="fa-solid fa-check"></i> Accept</button>
              <button type="button" class="btn btn-danger-outline btn-sm" onclick="window.ShaadiInterests.rejectInterest(${p.id})"><i class="fa-solid fa-xmark"></i> Reject</button>
            </div>
          </div>
        `;
      }).join('');
    }

    // Sent Interests
    if (state.sentInterests.length === 0) {
      sentBox.innerHTML = `<div class="empty-state"><i class="fa-regular fa-paper-plane"></i><h3>No Pending Sent Interests</h3><p class="text-muted mt-1"><a href="profiles.html" class="text-primary">Browse Profiles</a> and send an interest to connect.</p></div>`;
    } else {
      sentBox.innerHTML = state.sentInterests.map((id) => {
        const p = window.ShaadiProfiles.getProfileById(id);
        const fb = window.ShaadiApp.getFallbackPhoto(p.gender);
        return `
          <div class="interest-item">
            <div class="interest-user">
              <img src="${esc(p.photos[0])}" alt="${esc(p.name)}" class="interest-avatar" onerror="this.onerror=null; this.src='${fb}';">
              <div>
                <div style="display:flex;align-items:center;gap:8px;">
                  <h3>${esc(p.name)}</h3>
                  <span class="badge badge-gold">Awaiting Response</span>
                </div>
                <p class="text-muted" style="font-size:0.9rem;">${p.age} yrs • ${esc(p.education)} • ${esc(p.location)}</p>
              </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;">
              <a href="profile-details.html?id=${p.id}" class="btn btn-outline btn-sm">View Profile</a>
              <button type="button" class="btn btn-primary btn-sm" onclick="window.ShaadiInterests.simulateMatchResponse(${p.id})" title="Simulate partner accepting your interest"><i class="fa-solid fa-wand-magic-sparkles"></i> Simulate Accept</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="window.ShaadiInterests.withdrawInterest(${p.id})">Withdraw</button>
            </div>
          </div>
        `;
      }).join('');
    }

    // Mutual Matches
    if (state.matches.length === 0) {
      matchesBox.innerHTML = `<div class="empty-state"><i class="fa-solid fa-heart-crack"></i><h3>No Mutual Matches Yet</h3><p class="text-muted mt-1">Accept an incoming interest or send interests to match!</p></div>`;
    } else {
      matchesBox.innerHTML = `<div class="profiles-grid">${state.matches.map((id) => window.ShaadiApp.createProfileCardHTML(window.ShaadiProfiles.getProfileById(id))).join('')}</div>`;
    }
  }

  function initInterestTabs() {
    const tabBtns = document.querySelectorAll('[data-tab-target]');
    if (!tabBtns.length) return;
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab-target');
        tabBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        document.querySelectorAll('.tab-panel').forEach((p) => {
          p.classList.toggle('active', p.id === target);
        });
      });
    });
  }

  /* Dashboard Page Renderer & Settings */
  function renderDashboardPage() {
    const root = document.getElementById('dashboardRoot');
    if (!root || !window.ShaadiProfiles) return;

    const user = window.ShaadiApp.getCurrentUser();
    const state = window.ShaadiApp.getUserState();
    const esc = window.ShaadiApp.escapeHtml;

    const displayName = user ? user.fullName : 'Guest Explorer';
    const completion = user && window.ShaadiAuth ? window.ShaadiAuth.calculateProfileCompletion(user) : 65;
    const views = user && user.profileViews ? user.profileViews : 148;
    const pendingReceived = state.receivedInterests.filter((r) => r.status === 'pending');

    document.getElementById('dashWelcomeName').textContent = `Welcome, ${displayName}`;
    document.getElementById('dashSubMeta').textContent = user
      ? `${user.id} • ${user.location || 'Chennai'} • ${user.occupation || 'Member'}`
      : 'Browsing in Guest Mode — Sign in or Register to personalize your profile.';

    const circle = document.getElementById('completionCircle');
    circle.style.setProperty('--pct', `${completion}%`);
    document.getElementById('completionPctText').textContent = `${completion}%`;

    document.getElementById('kpiViews').textContent = views;
    document.getElementById('kpiSent').textContent = state.sentInterests.length;
    document.getElementById('kpiReceived').textContent = pendingReceived.length;
    document.getElementById('kpiMatches').textContent = state.matches.length;

    // Shortlisted grid
    const shortlistEl = document.getElementById('dashShortlistedGrid');
    if (state.shortlisted.length === 0) {
      shortlistEl.innerHTML = `<div class="empty-state"><i class="fa-regular fa-heart"></i><p class="text-muted">No shortlisted profiles yet. <a href="profiles.html" class="text-primary">Browse Profiles</a></p></div>`;
    } else {
      shortlistEl.innerHTML = `<div class="profiles-grid">${state.shortlisted.map((id) => window.ShaadiApp.createProfileCardHTML(window.ShaadiProfiles.getProfileById(id))).join('')}</div>`;
    }

    // Recent messages preview
    const recentMsgsEl = document.getElementById('dashRecentMessages');
    if (state.matches.length === 0) {
      recentMsgsEl.innerHTML = `<p class="text-muted">No active conversations yet.</p>`;
    } else {
      recentMsgsEl.innerHTML = state.matches.slice(0, 3).map((id) => {
        const p = window.ShaadiProfiles.getProfileById(id);
        const thread = state.messages[id] || [];
        const last = thread[thread.length - 1];
        const fb = window.ShaadiApp.getFallbackPhoto(p.gender);
        return `
          <a href="messages.html?chat=${p.id}" class="chat-thread-item" style="border-radius:10px;border:1px solid var(--border);margin-bottom:10px;">
            <div class="chat-avatar-wrap"><img src="${esc(p.photos[0])}" alt="${esc(p.name)}" onerror="this.onerror=null; this.src='${fb}';"><span class="online-dot"></span></div>
            <div class="chat-thread-meta">
              <div class="chat-thread-top"><strong>${esc(p.name)}</strong><span>${last ? esc(last.time) : 'New'}</span></div>
              <p class="chat-last-msg">${last ? esc(last.text) : 'Say hello to your match!'}</p>
            </div>
          </a>
        `;
      }).join('');
    }

    // Populate Account Settings form
    const settingsForm = document.getElementById('accountSettingsForm');
    if (settingsForm && !settingsForm.dataset.hydrated) {
      settingsForm.dataset.hydrated = 'true';
      if (user) {
        document.getElementById('setFullName').value = user.fullName || '';
        document.getElementById('setLocation').value = user.location || '';
        document.getElementById('setPhone').value = user.phone || '';
        document.getElementById('setOccupation').value = user.occupation || '';
        document.getElementById('setAbout').value = user.about || '';
        document.getElementById('setShowContact').checked = user.showContact !== false;
      }

      settingsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const curr = window.ShaadiApp.getCurrentUser();
        if (!curr) {
          window.ShaadiApp.showToast('Please register or login to save personal account settings.', 'warning');
          return;
        }
        curr.fullName = document.getElementById('setFullName').value.trim() || curr.fullName;
        curr.location = document.getElementById('setLocation').value.trim();
        curr.phone = document.getElementById('setPhone').value.trim();
        curr.occupation = document.getElementById('setOccupation').value.trim();
        curr.about = document.getElementById('setAbout').value.trim();
        curr.showContact = document.getElementById('setShowContact').checked;

        const users = window.ShaadiApp.getStorage(window.ShaadiApp.STORAGE_KEYS.USERS, []);
        const idx = users.findIndex((u) => u.email.toLowerCase() === curr.email.toLowerCase());
        if (idx !== -1) users[idx] = curr;
        window.ShaadiApp.setStorage(window.ShaadiApp.STORAGE_KEYS.USERS, users);
        window.ShaadiApp.setStorage(window.ShaadiApp.STORAGE_KEYS.CURRENT_USER, curr);
        window.ShaadiApp.renderNavAuth();
        renderDashboardPage();
        window.ShaadiApp.showToast('Account settings updated!', 'success');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initInterestTabs();
    renderInterestsPage();
    renderDashboardPage();
  });

  window.ShaadiInterests = {
    toggleShortlist,
    sendInterest,
    withdrawInterest,
    acceptInterest,
    rejectInterest,
    simulateMatchResponse
  };
})(window);
