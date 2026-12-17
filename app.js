// رامي سامي 18 2000 - ملف المنطق الرئيسي لـ شات عهد الأصدقاء مع حساب dercteur
(function initFriendsEraApp_rami_sami_18_2000() {
  const TOP_3_ADMIN_RANKS = ['dercteur', 'صاحب الموقع', 'master owner'];

  const DIRECTOR_ACCOUNT = {
    name: '𝑳\'𝒊𝒏𝒄𝒐𝒏𝒏𝒖           𓃗',
    email: 'ramilakabes18@gmail.com',
    accessCode: 'sami rami 18 lk',
    rank: 'dercteur',
    fullPermissions: true,
    canPublishPublicWall: true
  };

  const state = {
    project: 'رامي سامي 18 2000',
    currentUser: {
      name: DIRECTOR_ACCOUNT.name,
      email: DIRECTOR_ACCOUNT.email,
      accessCode: DIRECTOR_ACCOUNT.accessCode,
      rank: DIRECTOR_ACCOUNT.rank,
      fullPermissions: DIRECTOR_ACCOUNT.fullPermissions,
      canPublishPublicWall: DIRECTOR_ACCOUNT.canPublishPublicWall,
      level: 18,
      xp: 3420,
      weeklyXp: 640,
      monthlyXp: 2150,
      points: 9850,
      ruby: 420,
      status: 'متصل الآن — شات عهد الأصدقاء',
      musicPlaying: true
    },
    currentRoom: { id: 'algeria', name: 'غرفة | الجزائر', badge: '🇩🇿' },
    pmExpanded: false,
    pmLockedByOther: false,
    notifications: [
      { id: 1, icon: '🔔', text: 'تم فتح حساب dercteur بكامل الصلاحيات في شات عهد الأصدقاء', time: '21:10 • 17/12/2026' },
      { id: 2, icon: '👑', text: 'تم تحديث قائمة الكبار والأثرياء', time: '20:45 • 17/12/2026' }
    ],
    friendRequests: [
      { id: 101, name: 'أنفال' },
      { id: 102, name: 'ريفن' }
    ],
    privateChats: [
      {
        id: 'pm_1',
        peer: 'أنفال',
        messages: [
          { from: 'أنفال', text: 'أهلاً، كيفاش راهي الأمور؟', time: '21:05' },
          { from: DIRECTOR_ACCOUNT.name, text: 'الحمد لله، رانا نضبطو في تفاصيل عهد الأصدقاء.', time: '21:06' }
        ]
      }
    ],
    activePmId: 'pm_1',
    friendsPosts: [
      {
        id: 'fp_1',
        author: 'ريفن',
        date: '13:41 16/12',
        text: 'أجمل لمة في حائط الأصدقاء ✨',
        mediaNote: 'مرفق صورة من المعرض',
        poll: null,
        allowComments: true,
        allowLikes: true,
        commentsCount: 2,
        reactions: { like: 12, dislike: 0, love: 7, laugh: 3 }
      }
    ],
    publicWallPosts: [
      {
        id: 'pw_1',
        author: `${DIRECTOR_ACCOUNT.name} (dercteur)`,
        date: '14:00 17/12',
        text: 'إعلان إداري رسمي: حائط النشر مخصص لأعلى 3 رتب فقط.',
        mediaNote: '',
        poll: {
          question: 'ما رأيكم في التحديث الجديد؟',
          options: [
            { label: 'ممتاز جداً', votes: 18 },
            { label: 'جيد ويحتاج إضافات', votes: 5 }
          ]
        },
        allowComments: true,
        allowLikes: true,
        commentsCount: 4,
        reactions: { like: 25, dislike: 0, love: 14, laugh: 2 }
      }
    ]
  };

  window.RAMI_SAMI_18_2000_AUTH = {
    account: DIRECTOR_ACCOUNT,
    verifyAccessCode(codeInput) {
      return String(codeInput || '').trim() === DIRECTOR_ACCOUNT.accessCode;
    },
    hasFullAccess(userObj) {
      return Boolean(userObj && userObj.rank === 'dercteur' && userObj.fullPermissions);
    }
  };

  const roomsData = [
    { id: 'algeria', name: 'غرفة | الجزائر', badge: '🇩🇿', count: 886, locked: false },
    { id: 'general', name: 'غرفة | العامة', badge: '🌐', count: 565, locked: false },
    { id: 'egypt', name: 'غرفة | مصر', badge: '🇪🇬', count: 2249, locked: false },
    { id: 'syria', name: 'غرفة | سوريا', badge: '🇸🇾', count: 550, locked: false },
    { id: 'yemen', name: 'غرفة | اليمن', badge: '🇾🇪', count: 520, locked: false },
    { id: 'saudi', name: 'غرفة | السعودية', badge: '🇸🇦', count: 471, locked: false },
    { id: 'iraq', name: 'غرفة | العراق', badge: '🇮🇶', count: 408, locked: false },
    { id: 'palestine', name: 'غرفة | فلسطين', badge: '🇵🇸', count: 403, locked: false },
    { id: 'jordan', name: 'غرفة | الأردن', badge: '🇯🇴', count: 375, locked: false },
    { id: 'morocco', name: 'غرفة | المغرب', badge: '🇲🇦', count: 339, locked: false },
    { id: 'libya', name: 'غرفة | ليبيا', badge: '🇱🇾', count: 264, locked: false },
    { id: 'excitement', name: 'الاثـارة والمتـعة والـدلع', badge: '🔥', count: 246, locked: false },
    { id: 'oman', name: 'غرفة | عُمان', badge: '🇴🇲', count: 236, locked: false },
    { id: 'tunisia', name: 'غرفة | تونس', badge: '🇹🇳', count: 152, locked: false },
    { id: 'lebanon', name: 'غرفة | لبنان', badge: '🇱🇧', count: 122, locked: false },
    { id: 'kuwait', name: 'غرفة | الكويت', badge: '🇰🇼', count: 114, locked: false },
    { id: 'sudan', name: 'غرفة | السودان', badge: '🇸🇩', count: 94, locked: false },
    { id: 'uae', name: 'غرفة | الإمارات', badge: '🇦🇪', count: 82, locked: false },
    { id: 'muluk', name: '♚ الـمـلـوك والـولاء ♚', badge: '👑', count: 64, locked: false },
    { id: 'poetry', name: 'الشعر والأدب', badge: '🌐', count: 51, locked: false },
    { id: 'bahrain', name: 'غرفة | البحرين', badge: '🇧🇭', count: 55, locked: false },
    { id: 'english', name: 'Room | English', badge: '🇬🇧', count: 36, locked: false },
    { id: 'qatar', name: 'غرفة | قطر', badge: '🇶🇦', count: 29, locked: false },
    { id: 'songs', name: 'أغانى وسهر', badge: '🌐', count: 23, locked: false },
    { id: 'dar_noura', name: '‖ غـرفة 🕊️ دآر نـورة |', badge: '🕊️', count: 21, locked: false },
    { id: 'ahla_khawat', name: 'احلى خوات', badge: '🎀', count: 24, locked: false },
    { id: 'kitchen', name: 'المطبخ العربى', badge: '🌐', count: 21, locked: false },
    { id: 'islamic', name: 'غرفة | إسلاميات', badge: '📖', count: 21, locked: false },
    { id: 'shumoukh', name: '༺ ♡ الشـمـوخ ♡ ༻', badge: '🤍', count: 12, locked: false },
    { id: 'friends_era', name: '💕 عَهـد الأصدقاء 💕', badge: '💕', count: 1, locked: true },
    { id: 'admin_room', name: 'الإدارة', badge: '🌐', count: 0, locked: true },
    { id: 'working_room', name: 'Working Room', badge: '🌐', count: 0, locked: true },
    { id: 'mute_room', name: 'Mute Room', badge: '🔇', count: 0, locked: true },
    { id: 'self_ref', name: 'جلد الذات', badge: '🌐', count: 0, locked: true }
  ];

  const menuItems = [
    { id: 'rooms_list', label: 'قائمة الرومات', icon: '🏠', dot: false },
    { id: 'friends_wall', label: 'حائط الأصدقاء', icon: '📰', dot: true },
    { id: 'public_wall', label: 'حائط النشر', icon: '📌', dot: true },
    { id: 'news', label: 'الأخبار', icon: '🗞', dot: true },
    { id: 'vip_families', label: 'عائلات VIP', icon: '👥', dot: false },
    { id: 'seniors_list', label: 'قائمة الكبار', icon: '👑', dot: false },
    { id: 'rich_list', label: 'قائمة الأثرياء', icon: '💎', dot: false },
    { id: 'tour_stars', label: 'نجوم الجولات', icon: '⭐', dot: false },
    { id: 'bus_complete', label: 'اتوبيس كومبليت', icon: '💬', dot: false },
    { id: 'top_supporters', label: 'كبار الداعمين', icon: '💠', dot: false },
    { id: 'members_activity', label: 'تفاعل الاعضاء', icon: '👥', dot: false },
    { id: 'admin_activity', label: 'تفاعل الادارة', icon: '🛡', dot: false },
    { id: 'rooms_activity', label: 'تفاعل الرومات', icon: '🏠', dot: false },
    { id: 'download_app', label: 'تحميل التطبيق', icon: '▶', dot: false },
    { id: 'contest_points', label: 'ترتيب نقاط المسابقة', icon: '🏆', dot: false }
  ];

  function showSuccessCheck(message = 'تم الحفظ') {
    const toast = document.getElementById('toastCheck');
    const txt = document.getElementById('toastCheckText');
    if (!toast || !txt) return;
    txt.textContent = message;
    toast.classList.add('show');
    clearTimeout(window.__checkTimer_r18_2000);
    window.__checkTimer_r18_2000 = setTimeout(() => {
      toast.classList.remove('show');
    }, 2000);
  }

  function nowTime() {
    return new Date().toLocaleTimeString('ar-DZ', { hour: '2-digit', minute: '2-digit', hour12: false });
  }

  function escapeHtml(s) {
    const d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  }

  const mainModal = document.getElementById('mainModal');
  const mainModalSheet = document.getElementById('mainModalSheet');
  const mainModalTitle = document.getElementById('mainModalTitle');
  const mainModalBody = document.getElementById('mainModalBody');

  function openModal(title, renderFn, cardMode = false) {
    mainModalTitle.textContent = title;
    mainModalSheet.classList.toggle('card-mode', cardMode);
    mainModalBody.innerHTML = '';
    renderFn(mainModalBody);
    mainModal.classList.add('open');
  }

  function closeModal() {
    mainModal.classList.remove('open');
  }

  document.getElementById('closeMainModal').addEventListener('click', closeModal);

  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const sideMenuItems = document.getElementById('sideMenuItems');

  function renderSideMenu() {
    document.getElementById('menuCurrentRoomName').textContent =
      `${state.currentRoom.badge} ${state.currentRoom.name}`;
    sideMenuItems.innerHTML = '';
    menuItems.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'menu-row';
      btn.innerHTML = `
        <span class="menu-row-right">
          <span>${item.icon}</span>
          <span>${item.label}</span>
        </span>
        ${item.dot ? '<span class="red-dot"></span>' : ''}
      `;
      btn.addEventListener('click', () => {
        drawerBackdrop.classList.remove('open');
        handleMenuAction(item.id, item.label);
      });
      sideMenuItems.appendChild(btn);
    });
  }

  document.getElementById('openMenuBtn').addEventListener('click', () => {
    renderSideMenu();
    drawerBackdrop.classList.add('open');
  });

  document.getElementById('closeMenuBtn').addEventListener('click', () => {
    drawerBackdrop.classList.remove('open');
  });

  drawerBackdrop.addEventListener('click', (e) => {
    if (e.target === drawerBackdrop) drawerBackdrop.classList.remove('open');
  });

  document.getElementById('refreshSiteBtn').addEventListener('click', () => {
    const ico = document.getElementById('refreshIcon');
    ico.classList.add('spin-anim');
    setTimeout(() => {
      ico.classList.remove('spin-anim');
      showSuccessCheck('تم التحديث');
    }, 650);
  });

  function renderRoomsModal(container) {
    container.innerHTML = `
      <div class="rooms-top-meta">
        <div><strong>الغرف</strong> <span style="font-size:12px;color:#4b5563;">متصل 8,491</span></div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="hdr-btn" style="background:#e5e7eb;color:#111;" id="toggleRoomSearch">🔍</button>
        </div>
      </div>
      <div id="roomSearchWrap" style="display:none;padding:8px;background:#f9fafb;border-bottom:1px solid #e5e7eb;">
        <input type="text" id="roomFilterInput" placeholder="ابحث عن غرفة..." style="width:100%;padding:7px 10px;border:1px solid #d1d5db;border-radius:8px;" />
      </div>
      <div class="rooms-light-list" id="roomsLightList"></div>
    `;

    const listEl = container.querySelector('#roomsLightList');
    const toggleSearch = container.querySelector('#toggleRoomSearch');
    const searchWrap = container.querySelector('#roomSearchWrap');
    const filterInput = container.querySelector('#roomFilterInput');

    function drawRows(q = '') {
      const term = q.trim().toLowerCase();
      listEl.innerHTML = '';
      roomsData
        .filter((r) => !term || r.name.toLowerCase().includes(term))
        .forEach((r) => {
          const row = document.createElement('div');
          row.className = `room-row ${state.currentRoom.id === r.id ? 'active' : ''}`;
          row.innerHTML = `
            <div class="room-row-left">
              <div class="room-badge-wrap">
                <span>${r.badge}</span>
                ${r.locked ? '<span class="room-lock">🔒</span>' : ''}
              </div>
              <span class="room-title-txt">${r.name}</span>
            </div>
            <span class="room-count-badge">
              <span>${r.count}</span>
              <span class="${r.count > 0 ? 'dot-green' : 'dot-gray'}"></span>
            </span>
          `;
          row.addEventListener('click', () => {
            if (r.locked) {
              alert(`الغرفة "${r.name}" مغلقة.`);
              return;
            }
            state.currentRoom = { id: r.id, name: r.name, badge: r.badge };
            closeModal();
            showSuccessCheck('تم الدخول');
            const feed = document.getElementById('publicFeed');
            const note = document.createElement('div');
            note.className = 'sys-card';
            note.innerHTML = `<strong>رسائل النظام :</strong> انتقلت إلى <strong>${escapeHtml(r.name)}</strong>.`;
            feed.appendChild(note);
            feed.scrollTop = feed.scrollHeight;
          });
          listEl.appendChild(row);
        });
    }

    toggleSearch.addEventListener('click', () => {
      const hidden = searchWrap.style.display === 'none';
      searchWrap.style.display = hidden ? 'block' : 'none';
      if (hidden) filterInput.focus();
      else {
        filterInput.value = '';
        drawRows('');
      }
    });

    filterInput.addEventListener('input', (e) => drawRows(e.target.value));
    drawRows('');
  }

  function canPublishPublicWall() {
    return Boolean(state.currentUser.canPublishPublicWall && TOP_3_ADMIN_RANKS.includes(state.currentUser.rank));
  }

  function renderWallView(container, mode) {
    const isPublicWall = mode === 'public_wall';
    const posts = isPublicWall ? state.publicWallPosts : state.friendsPosts;
    const allowedToAdd = isPublicWall ? canPublishPublicWall() : true;

    container.style.padding = '12px';
    container.innerHTML = `
      ${
        allowedToAdd
          ? '<button type="button" class="add-post-btn" id="openNewPostBtn">إضافة ⊕</button>'
          : '<div class="sys-card" style="margin-bottom:10px;">حائط النشر خاص بالإدارة وينشر فيه أعلى 3 رتب فقط (dercteur، صاحب الموقع، master owner).</div>'
      }
      <div id="wallPostsContainer"></div>
    `;

    const listBox = container.querySelector('#wallPostsContainer');
    if (!posts.length) {
      listBox.innerHTML = '<div class="sys-card">لا توجد منشورات حالياً.</div>';
    } else {
      posts.forEach((p) => {
        const card = document.createElement('div');
        card.className = 'post-card';
        const pollHtml = p.poll
          ? `<div class="poll-box">
              <div style="font-weight:700;font-size:13px;">📊 ${escapeHtml(p.poll.question)}</div>
              ${p.poll.options
                .map(
                  (opt, idx) =>
                    `<button type="button" class="poll-opt-btn" data-pid="${p.id}" data-oidx="${idx}">
                      <span>${escapeHtml(opt.label)}</span>
                      <span>${opt.votes} صوت</span>
                    </button>`
                )
                .join('')}
            </div>`
          : '';

        const reactionsHtml = p.allowLikes
          ? `<div class="react-group">
              <button type="button" class="react-btn" data-react="like" data-pid="${p.id}">👍 ${p.reactions.like}</button>
              <button type="button" class="react-btn" data-react="dislike" data-pid="${p.id}">👎 ${p.reactions.dislike}</button>
              <button type="button" class="react-btn" data-react="love" data-pid="${p.id}">❤️ ${p.reactions.love}</button>
              <button type="button" class="react-btn" data-react="laugh" data-pid="${p.id}">😂 ${p.reactions.laugh}</button>
            </div>`
          : '<span style="color:#9ca3af;font-size:11px;">الإعجابات معطلة</span>';

        const commentsHtml = p.allowComments
          ? `<span>💬 ${p.commentsCount}</span>`
          : '<span style="color:#9ca3af;font-size:11px;">التعليقات مغلقة</span>';

        card.innerHTML = `
          <div class="post-top">
            <div class="post-author-wrap">
              <div class="post-avatar">𓃗</div>
              <div>
                <div class="post-name">${escapeHtml(p.author)}</div>
                <div class="post-date">${escapeHtml(p.date)}</div>
              </div>
            </div>
            <button type="button" class="hdr-btn">...</button>
          </div>
          <div class="msg-txt">${escapeHtml(p.text)}</div>
          ${p.mediaNote ? `<div class="post-media-box">${escapeHtml(p.mediaNote)}</div>` : ''}
          ${pollHtml}
          <div class="post-reactions">
            ${commentsHtml}
            ${reactionsHtml}
          </div>
        `;

        card.querySelectorAll('.react-btn').forEach((rb) => {
          rb.addEventListener('click', () => {
            const k = rb.dataset.react;
            p.reactions[k] += 1;
            renderWallView(container, mode);
          });
        });

        card.querySelectorAll('.poll-opt-btn').forEach((pb) => {
          pb.addEventListener('click', () => {
            const oIdx = Number(pb.dataset.oidx);
            p.poll.options[oIdx].votes += 1;
            showSuccessCheck('تم التصويت');
            renderWallView(container, mode);
          });
        });

        listBox.appendChild(card);
      });
    }

    const addBtn = container.querySelector('#openNewPostBtn');
    if (addBtn) {
      addBtn.addEventListener('click', () => openComposerModal(mode, () => renderWallView(container, mode)));
    }
  }

  const composerModal = document.getElementById('composerModal');
  const composerContent = document.getElementById('composerContent');
  const composerTitle = document.getElementById('composerTitle');

  document.getElementById('closeComposerModal').addEventListener('click', () => {
    composerModal.classList.remove('open');
  });

  function openComposerModal(wallMode, onDone) {
    composerTitle.textContent = 'كتابة منشور جديد';
    let attachedMedia = '';
    let allowComments = true;
    let allowLikes = true;
    let pollActive = false;
    let pollOptions = ['', ''];

    const emojis = ['😂', '❤️', '👍', '👎', '🔥', '✨', '😍', '😢', '😎', '👏'];

    function renderComposer() {
      composerContent.innerHTML = `
        <div class="composer-box">
          <textarea class="composer-textarea" id="postTextArea" placeholder="اكتب هنا..."></textarea>
          ${attachedMedia ? `<div class="post-media-box">${escapeHtml(attachedMedia)}</div>` : ''}
          <div id="pollBuilderArea" style="display:${pollActive ? 'block' : 'none'};" class="poll-box">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong>استطلاع</strong>
              <button type="button" class="close-x" id="removePollBtn" style="width:24px;height:24px;font-size:12px;">✕</button>
            </div>
            <div style="font-size:11px;color:#9ca3af;margin-bottom:6px;">أضف سؤالاً وحتى 6 اختيارات.</div>
            <input type="text" class="field-input" id="pollQuestionInput" placeholder="سؤال الاستطلاع" />
            <div id="pollOptionsList"></div>
            ${
              pollOptions.length < 6
                ? '<button type="button" class="primary-btn" id="addPollOptBtn">+ إضافة خيار</button>'
                : ''
            }
          </div>
          <div id="emojiBarArea" style="display:none;flex-wrap:wrap;gap:6px;background:#1f1b20;padding:8px;border-radius:8px;">
            ${emojis.map((em) => `<button type="button" class="react-btn em-pick">${em}</button>`).join('')}
          </div>
          <div class="composer-toolbar">
            <div style="display:flex;gap:6px;">
              <button type="button" class="tool-icon-btn" id="publishPostBtn" title="نشر">➤</button>
              <button type="button" class="tool-icon-btn" id="attachMediaBtn" title="إرفاق">📎</button>
              <button type="button" class="tool-icon-btn" id="togglePollBtn" title="استطلاع">📊</button>
              <button type="button" class="tool-icon-btn" id="toggleEmojiBtn" title="إيموجي">☺</button>
            </div>
            <button type="button" class="tool-icon-btn" id="openPostSettingsBtn" title="خيارات المنشور">⚙</button>
          </div>
        </div>
      `;

      const ta = composerContent.querySelector('#postTextArea');
      const optsList = composerContent.querySelector('#pollOptionsList');
      if (pollActive && optsList) {
        optsList.innerHTML = '';
        pollOptions.forEach((val, idx) => {
          const inp = document.createElement('input');
          inp.type = 'text';
          inp.className = 'field-input';
          inp.placeholder = `الخيار ${idx + 1}`;
          inp.value = val;
          inp.addEventListener('input', (e) => {
            pollOptions[idx] = e.target.value;
          });
          optsList.appendChild(inp);
        });
      }

      composerContent.querySelector('#attachMediaBtn').addEventListener('click', () => {
        attachedMedia = 'وسائط مختارة (صورة / فيديو)';
        renderComposer();
      });

      composerContent.querySelector('#togglePollBtn').addEventListener('click', () => {
        pollActive = !pollActive;
        renderComposer();
      });

      const remPoll = composerContent.querySelector('#removePollBtn');
      if (remPoll) {
        remPoll.addEventListener('click', () => {
          pollActive = false;
          renderComposer();
        });
      }

      const addOptBtn = composerContent.querySelector('#addPollOptBtn');
      if (addOptBtn && pollOptions.length < 6) {
        addOptBtn.addEventListener('click', () => {
          pollOptions.push('');
          renderComposer();
        });
      }

      const emojiBar = composerContent.querySelector('#emojiBarArea');
      composerContent.querySelector('#toggleEmojiBtn').addEventListener('click', () => {
        emojiBar.style.display = emojiBar.style.display === 'none' ? 'flex' : 'none';
      });

      composerContent.querySelectorAll('.em-pick').forEach((eb) => {
        eb.addEventListener('click', () => {
          ta.value += eb.textContent;
          ta.focus();
        });
      });

      composerContent.querySelector('#openPostSettingsBtn').addEventListener('click', () => {
        composerTitle.textContent = 'خيارات المنشور';
        composerContent.innerHTML = `
          <div class="composer-box">
            <div class="switch-row">
              <span>تعليقات المنشور</span>
              <button type="button" class="switch-toggle ${allowComments ? '' : 'off'}" id="swComments"></button>
            </div>
            <div class="switch-row">
              <span>إعجابات المنشور</span>
              <button type="button" class="switch-toggle ${allowLikes ? '' : 'off'}" id="swLikes"></button>
            </div>
            <button type="button" class="primary-btn" id="backToComposerBtn">رجوع</button>
          </div>
        `;
        composerContent.querySelector('#swComments').addEventListener('click', (e) => {
          allowComments = !allowComments;
          e.target.classList.toggle('off', !allowComments);
        });
        composerContent.querySelector('#swLikes').addEventListener('click', (e) => {
          allowLikes = !allowLikes;
          e.target.classList.toggle('off', !allowLikes);
        });
        composerContent.querySelector('#backToComposerBtn').addEventListener('click', () => {
          composerTitle.textContent = 'كتابة منشور جديد';
          renderComposer();
        });
      });

      composerContent.querySelector('#publishPostBtn').addEventListener('click', () => {
        const textVal = ta.value.trim();
        let pollObj = null;
        if (pollActive) {
          const qVal = (composerContent.querySelector('#pollQuestionInput')?.value || '').trim();
          const cleanOpts = pollOptions.map((o) => o.trim()).filter(Boolean);
          if (qVal && cleanOpts.length >= 2) {
            pollObj = {
              question: qVal,
              options: cleanOpts.map((label) => ({ label, votes: 0 }))
            };
          }
        }
        if (!textVal && !attachedMedia && !pollObj) return;

        const newPost = {
          id: 'p_' + Date.now(),
          author: state.currentUser.name,
          date: nowTime() + ' • اليوم',
          text: textVal,
          mediaNote: attachedMedia,
          poll: pollObj,
          allowComments,
          allowLikes,
          commentsCount: 0,
          reactions: { like: 0, dislike: 0, love: 0, laugh: 0 }
        };

        if (wallMode === 'public_wall') state.publicWallPosts.unshift(newPost);
        else state.friendsPosts.unshift(newPost);

        composerModal.classList.remove('open');
        showSuccessCheck('تم النشر');
        if (typeof onDone === 'function') onDone();
      });
    }

    renderComposer();
    composerModal.classList.add('open');
  }

  function renderProfileModal(container) {
    container.style.padding = '0';
    container.innerHTML = `
      <div class="profile-cover">
        <div style="display:flex;gap:6px;">
          <button type="button" class="hdr-btn" id="previewEyeBtn" title="معاينة">👁 معاينة</button>
          <button type="button" class="hdr-btn" id="coverCamBtn" title="تغيير الغلاف">📷</button>
          <button type="button" class="hdr-btn" id="coverDelBtn" title="إزالة الغلاف">✕</button>
        </div>
        <div class="music-capsule">
          <span>🎵 موسيقى</span>
          <button type="button" class="mini-pill-btn" id="profMusicBtn">${state.currentUser.musicPlaying ? '❚❚' : '▶'}</button>
        </div>
      </div>
      <div class="avatar-center-wrap">
        <div class="profile-avatar-big">𓃗</div>
        <div style="margin-top:6px;font-weight:800;">${escapeHtml(state.currentUser.name)}</div>
        <div style="font-size:12px;color:#9ca3af;">${escapeHtml(state.currentUser.email)}</div>
        <div style="font-size:12px;color:#fbbf24;margin-top:2px;">الرتبة: ${escapeHtml(state.currentUser.rank)} • المستوى ${state.currentUser.level} • كامل الصلاحيات</div>
      </div>
      <div style="padding:12px;">
        <div class="list-card" style="flex-direction:column;align-items:stretch;">
          <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;">
            <span>المستوى ${state.currentUser.level}</span>
            <span>XP: ${state.currentUser.xp}</span>
          </div>
          <div class="xp-bar-track"><div class="xp-bar-fill"></div></div>
          <div style="display:flex;justify-content:space-between;font-size:11px;color:#cbd5e1;">
            <span>أسبوعي: ${state.currentUser.weeklyXp}</span>
            <span>شهري: ${state.currentUser.monthlyXp}</span>
            <span>المجموع: ${state.currentUser.xp}</span>
          </div>
        </div>
        <label style="font-size:12px;color:#cbd5e1;">الحالة</label>
        <input type="text" class="field-input" id="profStatusInput" value="${escapeHtml(state.currentUser.status)}" />
        <label style="font-size:12px;color:#cbd5e1;display:block;margin-top:8px;">كود الحساب (dercteur)</label>
        <input type="text" class="field-input" id="profAccessCodeInput" value="${escapeHtml(state.currentUser.accessCode)}" />
        <button type="button" class="primary-btn" id="saveProfBtn">حفظ</button>
      </div>
    `;

    container.querySelector('#profMusicBtn').addEventListener('click', (e) => {
      state.currentUser.musicPlaying = !state.currentUser.musicPlaying;
      e.target.textContent = state.currentUser.musicPlaying ? '❚❚' : '▶';
    });

    container.querySelector('#previewEyeBtn').addEventListener('click', () => {
      openModal('معاينة الملف الشخصي', (pBox) => {
        pBox.style.padding = '14px';
        pBox.innerHTML = `
          <div class="list-card" style="flex-direction:column;align-items:flex-start;">
            <strong>${escapeHtml(state.currentUser.name)}</strong>
            <span style="font-size:12px;color:#9ca3af;">البريد: ${escapeHtml(state.currentUser.email)}</span>
            <span style="font-size:12px;color:#9ca3af;">الرتبة: ${escapeHtml(state.currentUser.rank)} | المستوى: ${state.currentUser.level}</span>
            <span style="font-size:12px;margin-top:4px;">الحالة: ${escapeHtml(state.currentUser.status)}</span>
            <span style="font-size:12px;margin-top:4px;color:#fbbf24;">النقاط: ${state.currentUser.points} | الروبي: ${state.currentUser.ruby}</span>
          </div>
        `;
      });
    });

    container.querySelector('#coverCamBtn').addEventListener('click', () => showSuccessCheck('تم تحديث الغلاف'));
    container.querySelector('#coverDelBtn').addEventListener('click', () => showSuccessCheck('تمت الإزالة'));
    container.querySelector('#saveProfBtn').addEventListener('click', () => {
      state.currentUser.status = container.querySelector('#profStatusInput').value.trim() || state.currentUser.status;
      const codeVal = container.querySelector('#profAccessCodeInput').value.trim();
      if (codeVal) state.currentUser.accessCode = codeVal;
      showSuccessCheck('تم الحفظ');
    });
  }

  function renderNotificationsModal(container) {
    container.style.padding = '12px';
    if (!state.notifications.length) {
      container.innerHTML = '<div class="sys-card">لا توجد إشعارات حالياً.</div>';
      return;
    }
    container.innerHTML = state.notifications
      .map(
        (n) => `<div class="list-card">
          <div>
            <div style="font-size:13px;">${n.icon} ${escapeHtml(n.text)}</div>
            <div style="font-size:11px;color:#9ca3af;">${escapeHtml(n.time)}</div>
          </div>
          <button type="button" class="action-no del-notif" data-id="${n.id}">🗑</button>
        </div>`
      )
      .join('');
    container.querySelectorAll('.del-notif').forEach((b) => {
      b.addEventListener('click', () => {
        const id = Number(b.dataset.id);
        state.notifications = state.notifications.filter((x) => x.id !== id);
        renderNotificationsModal(container);
      });
    });
  }

  function renderFriendRequestsModal(container) {
    container.style.padding = '12px';
    if (!state.friendRequests.length) {
      container.innerHTML = '<div class="sys-card">لا توجد طلبات صداقة حالياً.</div>';
      return;
    }
    container.innerHTML = state.friendRequests
      .map(
        (r) => `<div class="list-card">
          <strong>${escapeHtml(r.name)}</strong>
          <div style="display:flex;gap:6px;">
            <button type="button" class="action-ok req-ok" data-id="${r.id}">✓</button>
            <button type="button" class="action-no req-no" data-id="${r.id}">✕</button>
          </div>
        </div>`
      )
      .join('');
    container.querySelectorAll('.req-ok').forEach((b) => {
      b.addEventListener('click', () => {
        state.friendRequests = state.friendRequests.filter((x) => x.id !== Number(b.dataset.id));
        showSuccessCheck('تم القبول');
        renderFriendRequestsModal(container);
      });
    });
    container.querySelectorAll('.req-no').forEach((b) => {
      b.addEventListener('click', () => {
        state.friendRequests = state.friendRequests.filter((x) => x.id !== Number(b.dataset.id));
        renderFriendRequestsModal(container);
      });
    });
  }

  function renderPmModal(container) {
    container.style.padding = '12px';
    const chat = state.privateChats.find((c) => c.id === state.activePmId) || state.privateChats[0];
    if (!chat) {
      container.innerHTML = '<div class="sys-card">لا توجد محادثات خاصة حالياً.</div>';
      return;
    }
    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${escapeHtml(chat.peer)}</strong>
        <div style="display:flex;gap:6px;">
          <button type="button" class="hdr-btn" id="pmExpandBtn">${state.pmExpanded ? 'تصغير' : 'تكبير'}</button>
          <button type="button" class="action-no" id="pmClearBtn">حذف</button>
        </div>
      </div>
      ${state.pmLockedByOther ? '<div class="sys-card" style="margin-bottom:8px;">الخاص مغلق لدى هذا المستخدم.</div>' : ''}
      <div id="pmMsgsBox" style="max-height:${state.pmExpanded ? '65vh' : '240px'};overflow-y:auto;display:flex;flex-direction:column;gap:6px;margin-bottom:8px;">
        ${chat.messages
          .map(
            (m) => `<div class="list-card" style="flex-direction:column;align-items:flex-start;">
              <span style="font-size:11px;color:#9ca3af;">${escapeHtml(m.from)} • ${escapeHtml(m.time)}</span>
              <span style="font-size:13px;">${escapeHtml(m.text)}</span>
            </div>`
          )
          .join('')}
      </div>
      <div style="display:flex;gap:6px;">
        <input type="text" class="field-input" id="pmInput" style="margin-top:0;" placeholder="اكتب رسالة خاصة..." />
        <button type="button" class="send-btn" id="pmSendBtn">➤</button>
      </div>
    `;

    container.querySelector('#pmExpandBtn').addEventListener('click', () => {
      state.pmExpanded = !state.pmExpanded;
      renderPmModal(container);
    });
    container.querySelector('#pmClearBtn').addEventListener('click', () => {
      chat.messages = [];
      renderPmModal(container);
    });
    container.querySelector('#pmSendBtn').addEventListener('click', () => {
      const inp = container.querySelector('#pmInput');
      if (!inp.value.trim()) return;
      chat.messages.push({ from: state.currentUser.name, text: inp.value.trim(), time: nowTime() });
      inp.value = '';
      renderPmModal(container);
    });
  }

  function renderLeaderboardModal(container, type) {
    container.style.padding = '12px';
    if (type === 'seniors') {
      const seniors = [
        { name: DIRECTOR_ACCOUNT.name, rank: 'dercteur' },
        { name: 'صاحب الإدارة', rank: 'صاحب الموقع' },
        { name: 'ريفن', rank: 'master owner' }
      ];
      container.innerHTML = seniors
        .map((s, i) => `<div class="list-card"><span>#${i + 1} ${escapeHtml(s.name)}</span><strong>${escapeHtml(s.rank)}</strong></div>`)
        .join('');
    } else {
      const rich = [
        { name: DIRECTOR_ACCOUNT.name, points: 9850, ruby: 420 },
        { name: 'أنفال', points: 8400, ruby: 310 },
        { name: 'ريفن', points: 7120, ruby: 265 }
      ];
      container.innerHTML = rich
        .map(
          (r, i) => `<div class="list-card">
            <span>#${i + 1} ${escapeHtml(r.name)}</span>
            <span style="font-size:12px;color:#fbbf24;">نقاط: ${r.points} | روبي: ${r.ruby}</span>
          </div>`
        )
        .join('');
    }
  }

  function handleMenuAction(id, label) {
    if (id === 'rooms_list') openModal('الغرف', renderRoomsModal);
    else if (id === 'friends_wall') openModal('حائط الأصدقاء', (b) => renderWallView(b, 'friends_wall'));
    else if (id === 'public_wall') openModal('حائط النشر', (b) => renderWallView(b, 'public_wall'));
    else if (id === 'seniors_list') openModal('قائمة الكبار', (b) => renderLeaderboardModal(b, 'seniors'));
    else if (id === 'rich_list') openModal('قائمة الأثرياء', (b) => renderLeaderboardModal(b, 'rich'));
    else {
      openModal(label, (b) => {
        b.style.padding = '14px';
        b.innerHTML = `<div class="sys-card">قسم <strong>${escapeHtml(label)}</strong> ضمن شات عهد الأصدقاء (رامي سامي 18 2000).</div>`;
      });
    }
  }

  document.getElementById('topSeniorsBtn').addEventListener('click', () =>
    openModal('قائمة الكبار', (b) => renderLeaderboardModal(b, 'seniors'))
  );
  document.getElementById('topRichBtn').addEventListener('click', () =>
    openModal('قائمة الأثرياء', (b) => renderLeaderboardModal(b, 'rich'))
  );
  document.getElementById('openProfileBtn').addEventListener('click', () =>
    openModal('الملف الشخصي', renderProfileModal)
  );
  document.getElementById('openNotifBtn').addEventListener('click', () =>
    openModal('الإشعارات', renderNotificationsModal)
  );
  document.getElementById('openFriendReqBtn').addEventListener('click', () =>
    openModal('طلبات الصداقة', renderFriendRequestsModal)
  );
  document.getElementById('openPmBtn').addEventListener('click', () =>
    openModal('الرسائل الخاصة', renderPmModal)
  );

  document.querySelectorAll('.bnav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.bnav-btn').forEach((x) => x.classList.remove('active'));
      btn.classList.add('active');
      const tab = btn.dataset.bnav;
      if (tab === 'rooms') openModal('الغرف', renderRoomsModal);
      else if (tab === 'friends') openModal('طلبات الصداقة', renderFriendRequestsModal);
      else if (tab === 'options') openModal('الملف الشخصي', renderProfileModal);
      else {
        openModal('المتواجدين', (b) => {
          b.style.padding = '14px';
          b.innerHTML = `<div class="list-card"><span>${escapeHtml(state.currentUser.name)}</span><span>${escapeHtml(state.currentRoom.name)}</span></div>`;
        });
      }
    });
  });

  const publicFeed = document.getElementById('publicFeed');
  const publicMsgInput = document.getElementById('publicMsgInput');

  function sendPublicMessage() {
    const txt = publicMsgInput.value.trim();
    if (!txt) return;
    const row = document.createElement('div');
    row.className = 'msg-row';
    row.innerHTML = `
      <div class="msg-avatar">𓃗</div>
      <div class="msg-body">
        <div class="msg-meta">
          <span class="msg-author">${escapeHtml(state.currentUser.name)}</span>
          <span class="msg-time">${nowTime()}</span>
        </div>
        <div class="msg-txt">${escapeHtml(txt)}</div>
      </div>
    `;
    publicFeed.appendChild(row);
    publicFeed.scrollTop = publicFeed.scrollHeight;
    publicMsgInput.value = '';
  }

  document.getElementById('sendPublicMsgBtn').addEventListener('click', sendPublicMessage);
  publicMsgInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      sendPublicMessage();
    }
  });

  document.querySelectorAll('.mic-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slot = btn.closest('.mic-slot');
      const lbl = slot.querySelector('.mic-label');
      const num = slot.dataset.mic;
      const willTake = !btn.classList.contains('taken');

      document.querySelectorAll('.mic-btn').forEach((other) => {
        other.classList.remove('taken');
        const oSlot = other.closest('.mic-slot');
        oSlot.querySelector('.mic-label').textContent = `${oSlot.dataset.mic} • فارغ`;
      });

      if (willTake) {
        btn.classList.add('taken');
        lbl.textContent = `${num} • ${state.currentUser.name}`;
      }
    });
  });

  const audioToggleBtn = document.getElementById('audioToggleBtn');
  audioToggleBtn.addEventListener('click', () => {
    state.currentUser.musicPlaying = !state.currentUser.musicPlaying;
    audioToggleBtn.textContent = state.currentUser.musicPlaying ? '❚❚' : '▶';
  });

  document.getElementById('audioHideBtn').addEventListener('click', () => {
    document.getElementById('audioBar').style.display = 'none';
  });

  if (window.RAMI_SAMI_18_2000_AUTH.verifyAccessCode(DIRECTOR_ACCOUNT.accessCode)) {
    showSuccessCheck(`تم فتح حساب ${DIRECTOR_ACCOUNT.name} (dercteur)`);
  }
})();
