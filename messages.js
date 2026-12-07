/**
 * ShaadiMatch – Real-time Simulated Messaging System
 * Company: Data Alcott Systems | Task ID: WD-MAT-001
 */

(function (window) {
  'use strict';

  const AUTO_REPLIES = [
    'Thank you for sharing! I would love to discuss this further with our families.',
    'That sounds wonderful! When is a good time for a quick video call?',
    'Yes, family values and mutual respect mean a lot to me too.',
    'I checked our horoscope compatibility and it looks very auspicious!',
    'Let us stay connected here — looking forward to getting to know you better.'
  ];

  function initMessagesPage() {
    const shell = document.getElementById('chatShell');
    if (!shell || !window.ShaadiProfiles) return;

    const threadListEl = document.getElementById('chatThreadList');
    const searchInput = document.getElementById('chatSearchInput');
    const headerEl = document.getElementById('chatHeader');
    const messagesEl = document.getElementById('chatMessagesArea');
    const form = document.getElementById('chatSendForm');
    const msgInput = document.getElementById('chatMessageInput');
    const esc = window.ShaadiApp.escapeHtml;

    const state = window.ShaadiApp.getUserState();
    const params = new URLSearchParams(window.location.search);
    let activeId = Number(params.get('chat')) || (state.matches[0] || 1);

    if (!state.matches.includes(activeId) && state.matches.length > 0) {
      activeId = state.matches[0];
    }

    function renderThreadList(filter = '') {
      const current = window.ShaadiApp.getUserState();
      const matches = current.matches;

      if (matches.length === 0) {
        threadListEl.innerHTML = `<div style="padding:24px;text-align:center;" class="text-muted">No mutual matches yet. <a href="interests.html" class="text-primary">Check Interests</a></div>`;
        return;
      }

      const filtered = matches.filter((id) => {
        const p = window.ShaadiProfiles.getProfileById(id);
        return p.name.toLowerCase().includes(filter.toLowerCase());
      });

      threadListEl.innerHTML = filtered.map((id) => {
        const p = window.ShaadiProfiles.getProfileById(id);
        const thread = current.messages[id] || [];
        const last = thread[thread.length - 1];
        const fb = window.ShaadiApp.getFallbackPhoto(p.gender);
        return `
          <div class="chat-thread-item ${id === activeId ? 'active' : ''}" data-chat-id="${id}">
            <div class="chat-avatar-wrap">
              <img src="${esc(p.photos[0])}" alt="${esc(p.name)}" onerror="this.onerror=null; this.src='${fb}';">
              <span class="online-dot"></span>
            </div>
            <div class="chat-thread-meta">
              <div class="chat-thread-top">
                <strong>${esc(p.name)}</strong>
                <span>${last ? esc(last.time) : 'Match'}</span>
              </div>
              <p class="chat-last-msg">${last ? esc(last.text) : 'Start your conversation!'}</p>
            </div>
          </div>
        `;
      }).join('');

      threadListEl.querySelectorAll('[data-chat-id]').forEach((item) => {
        item.addEventListener('click', () => {
          activeId = Number(item.getAttribute('data-chat-id'));
          renderThreadList(searchInput.value);
          renderActiveConversation();
        });
      });
    }

    function renderActiveConversation() {
      const current = window.ShaadiApp.getUserState();
      if (current.matches.length === 0) {
        headerEl.innerHTML = `<strong>No Conversation Selected</strong>`;
        messagesEl.innerHTML = `<div class="empty-state" style="margin:auto;"><i class="fa-regular fa-comments"></i><h3>Match to Start Chatting</h3><p class="text-muted mt-1">Accept an interest or match with a profile first.</p><a href="interests.html" class="btn btn-primary btn-sm mt-2">Go to Interests</a></div>`;
        return;
      }

      const p = window.ShaadiProfiles.getProfileById(activeId);
      const fb = window.ShaadiApp.getFallbackPhoto(p.gender);
      const msgs = current.messages[activeId] || [];

      headerEl.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="${esc(p.photos[0])}" alt="${esc(p.name)}" style="width:44px;height:44px;border-radius:50%;object-fit:cover;object-position:top;" onerror="this.onerror=null; this.src='${fb}';">
          <div>
            <strong>${esc(p.name)} <i class="fa-solid fa-circle-check text-primary" title="Verified"></i></strong>
            <p class="text-muted" style="font-size:0.8rem;">Online • ${esc(p.roleTitle)}, ${esc(p.location)}</p>
          </div>
        </div>
        <a href="profile-details.html?id=${p.id}" class="btn btn-outline btn-sm">View Profile</a>
      `;

      if (msgs.length === 0) {
        messagesEl.innerHTML = `<div class="text-center text-muted" style="margin:auto;">Say Vanakkam / Namaskaram to <strong>${esc(p.name)}</strong>!</div>`;
      } else {
        messagesEl.innerHTML = msgs.map((m) => `
          <div class="msg-row ${m.sender === 'me' ? 'sent' : 'received'}">
            <div class="msg-bubble">${esc(m.text)}</div>
            <span class="msg-time">${esc(m.time)}</span>
          </div>
        `).join('');
        messagesEl.scrollTop = messagesEl.scrollHeight;
      }
    }

    function sendChatMessage(text) {
      const trimmed = text.trim();
      if (!trimmed) return;
      const current = window.ShaadiApp.getUserState();
      if (current.matches.length === 0) {
        window.ShaadiApp.showToast('You need a Mutual Match before messaging.', 'warning');
        return;
      }

      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      if (!current.messages[activeId]) current.messages[activeId] = [];
      current.messages[activeId].push({ sender: 'me', text: trimmed, time });
      window.ShaadiApp.saveUserState(current);

      msgInput.value = '';
      renderThreadList(searchInput.value);
      renderActiveConversation();

      // Simulated typing indicator & reply
      const typingId = 'typingIndicator';
      const typingDiv = document.createElement('div');
      typingDiv.id = typingId;
      typingDiv.className = 'msg-row received';
      typingDiv.innerHTML = `<div class="msg-bubble" style="font-style:italic;opacity:0.75;">Typing...</div>`;
      messagesEl.appendChild(typingDiv);
      messagesEl.scrollTop = messagesEl.scrollHeight;

      const replyTargetId = activeId;
      setTimeout(() => {
        const updated = window.ShaadiApp.getUserState();
        const replyText = AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)];
        const replyTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        if (!updated.messages[replyTargetId]) updated.messages[replyTargetId] = [];
        updated.messages[replyTargetId].push({ sender: 'them', text: replyText, time: replyTime });
        window.ShaadiApp.saveUserState(updated);
        renderThreadList(searchInput.value);
        if (activeId === replyTargetId) renderActiveConversation();
      }, 850);
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      sendChatMessage(msgInput.value);
    });

    document.querySelectorAll('[data-icebreaker]').forEach((chip) => {
      chip.addEventListener('click', () => {
        sendChatMessage(chip.getAttribute('data-icebreaker'));
      });
    });

    searchInput.addEventListener('input', () => renderThreadList(searchInput.value));

    renderThreadList();
    renderActiveConversation();
  }

  document.addEventListener('DOMContentLoaded', initMessagesPage);
})(window);
