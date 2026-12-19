/* رامي سامي 18 2000 - طبقة المصادقة والحضور ولوحة التحكم لـ شات عهد الأصدقاء */
(function initAuthAndPresence_rami_sami_18_2000() {
  const ADMIN_RANKS = ['dercteur', 'صاحب الموقع', 'master owner'];

  const firebaseConfig = {
    apiKey: 'AIzaSyAV6bwpNzY_d8U2IcOuK-klCQSSkqv1ZoA',
    authDomain: 'mychat-project-5b5a7.firebaseapp.com',
    databaseURL: 'https://mychat-project-5b5a7-default-rtdb.firebaseio.com',
    projectId: 'mychat-project-5b5a7',
    storageBucket: 'mychat-project-5b5a7.firebasestorage.app',
    messagingSenderId: '390030160041',
    appId: '1:390030160041:web:4aeb1e9756b482624ff9b8'
  };

  const hasConfig = Boolean(firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith('YOUR_'));
  let auth = null;
  let db = null;

  if (hasConfig && window.firebase) {
    if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
    auth = firebase.auth();
    db = firebase.database();
  }

  const authScreen = document.getElementById('authScreen');
  const authMenu = document.getElementById('authMenu');
  const guestForm = document.getElementById('guestForm');
  const memberForm = document.getElementById('memberForm');
  const authError = document.getElementById('authError');
  const realOnlineCount = document.getElementById('realOnlineCount');
  const appShell = document.getElementById('appShell_rami_sami_18_2000');
  const adminPanelBtn = document.getElementById('adminPanelBtn');
  const adminModal = document.getElementById('adminModal');

  function showToast(msg) {
    const toast = document.getElementById('toastCheck');
    const txt = document.getElementById('toastCheckText');
    if (!toast || !txt) return;
    txt.textContent = msg;
    toast.classList.add('show');
    clearTimeout(window.__authToastTimer);
    window.__authToastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
  }

  function setError(msg) {
    if (authError) authError.textContent = msg || '';
  }

  function getCurrentRoomId() {
    const label = document.getElementById('menuCurrentRoomName')?.textContent || '';
    return label.includes('الجزائر') ? 'algeria' : 'general';
  }

  function bindRealtimeData() {
    if (!db) return;

    db.ref('onlineUsers').on('value', (snap) => {
      const map = snap.val() || {};
      window.__REAL_ONLINE_USERS__ = map;
      if (realOnlineCount) realOnlineCount.textContent = String(Object.keys(map).length);
    });

    db.ref('settings').on('value', (snap) => {
      const s = snap.val();
      if (!s) return;
      if (s.siteName) {
        document.title = `${s.siteName} — رامي سامي 18 2000`;
        const authTitle = document.getElementById('authSiteTitle');
        if (authTitle) authTitle.textContent = s.siteName;
        const inp = document.getElementById('settingSiteName');
        if (inp) inp.value = s.siteName;
      }
      if (s.welcomeMsg) {
        const card = document.querySelector('#publicFeed .sys-card');
        if (card) card.innerHTML = `<strong>رسائل النظام :</strong> ${s.welcomeMsg}`;
        const inp = document.getElementById('settingWelcomeMsg');
        if (inp) inp.value = s.welcomeMsg;
      }
      if (s.radioUrl) {
        const inp = document.getElementById('settingRadioUrl');
        if (inp) inp.value = s.radioUrl;
      }
    });
  }

  function trackPresence(uid, name, rank) {
    if (!db || !uid) return;
    const userRef = db.ref('onlineUsers/' + uid);
    db.ref('.info/connected').on('value', (snap) => {
      if (snap.val() === true) {
        userRef.onDisconnect().remove();
        userRef.set({
          name,
          rank,
          roomId: getCurrentRoomId(),
          joinedAt: Date.now()
        });
      }
    });
  }

  async function resolveRankAndEnter(user, guestName = '') {
    let isAdmin = false;
    if (db && user && user.uid) {
      try {
        const roleSnap = await db.ref('admins/' + user.uid).get();
        isAdmin = roleSnap.exists() && roleSnap.val() === true;
      } catch (_) {
        isAdmin = false;
      }
    }

    const rank = isAdmin ? 'dercteur' : (user.isAnonymous ? 'guest' : 'member');
    const displayName =
      guestName ||
      user.displayName ||
      (user.email ? user.email.split('@')[0] : 'ضيف');

    const session = {
      uid: user.uid,
      name: displayName,
      email: user.email || '',
      rank,
      fullPermissions: isAdmin,
      canPublishPublicWall: ADMIN_RANKS.includes(rank),
      level: isAdmin ? 18 : 1,
      xp: 0,
      weeklyXp: 0,
      monthlyXp: 0,
      points: 0,
      ruby: 0,
      status: 'متصل الآن — شات عهد الأصدقاء',
      musicPlaying: true
    };

    window.__ACTIVE_SESSION__ = session;

    if (appShell) {
      appShell.dataset.activeUser = displayName;
      appShell.dataset.activeEmail = user.email || '';
      appShell.dataset.activeRank = rank;
      appShell.dataset.fullPermissions = String(isAdmin);
      appShell.classList.remove('hidden');
    }

    if (adminPanelBtn) {
      adminPanelBtn.classList.toggle('hidden', !isAdmin);
    }

    if (authScreen) authScreen.classList.add('hidden');
    trackPresence(user.uid, displayName, rank);
    showToast(`تم الدخول (${rank})`);
  }

  document.getElementById('btnShowGuest')?.addEventListener('click', () => {
    authMenu?.classList.add('hidden');
    guestForm?.classList.remove('hidden');
    setError('');
  });

  document.getElementById('btnShowMember')?.addEventListener('click', () => {
    authMenu?.classList.add('hidden');
    memberForm?.classList.remove('hidden');
    setError('');
  });

  document.querySelectorAll("[data-back='menu']").forEach((btn) => {
    btn.addEventListener('click', () => {
      guestForm?.classList.add('hidden');
      memberForm?.classList.add('hidden');
      authMenu?.classList.remove('hidden');
      setError('');
    });
  });

  document.getElementById('btnGoogleLogin')?.addEventListener('click', async () => {
    if (!auth) return setError('تعذّر تهيئة Firebase.');
    try {
      const res = await auth.signInWithPopup(new firebase.auth.GoogleAuthProvider());
      await resolveRankAndEnter(res.user);
    } catch (err) {
      setError('تعذّر الدخول بجوجل: ' + err.message);
    }
  });

  document.getElementById('btnGuestSubmit')?.addEventListener('click', async () => {
    if (!auth) return setError('تعذّر تهيئة Firebase.');
    const name = document.getElementById('guestName')?.value.trim() || '';
    const gender = document.getElementById('guestGender')?.value || '';
    const age = document.getElementById('guestAge')?.value || '';
    if (!name || !gender || !age) return setError('يرجى إدخال الاسم وتحديد الجنس والعمر.');
    try {
      const res = await auth.signInAnonymously();
      await resolveRankAndEnter(res.user, name);
    } catch (err) {
      setError('تعذّر الدخول كضيف: ' + err.message);
    }
  });

  document.getElementById('btnMemberSubmit')?.addEventListener('click', async () => {
    if (!auth) return setError('تعذّر تهيئة Firebase.');
    const email = document.getElementById('memberEmail')?.value.trim() || '';
    const pass = document.getElementById('memberPassword')?.value || '';
    if (!email || !pass) return setError('يرجى إدخال البريد الإلكتروني وكلمة المرور.');
    try {
      const res = await auth.signInWithEmailAndPassword(email, pass);
      await resolveRankAndEnter(res.user);
    } catch (_) {
      setError('البريد أو كلمة المرور غير صحيحة.');
    }
  });

  adminPanelBtn?.addEventListener('click', () => {
    if (!window.__ACTIVE_SESSION__?.fullPermissions) return;
    adminModal?.classList.remove('hidden');
  });

  document.getElementById('closeAdminModal')?.addEventListener('click', () => {
    adminModal?.classList.add('hidden');
  });

  document.getElementById('saveAdminSettingsBtn')?.addEventListener('click', async () => {
    if (!window.__ACTIVE_SESSION__?.fullPermissions || !db) return;
    const siteName = document.getElementById('settingSiteName')?.value.trim() || '';
    const welcomeMsg = document.getElementById('settingWelcomeMsg')?.value.trim() || '';
    const radioUrl = document.getElementById('settingRadioUrl')?.value.trim() || '';
    try {
      await db.ref('settings').update({ siteName, welcomeMsg, radioUrl, updatedAt: Date.now() });
      adminModal?.classList.add('hidden');
      showToast('تم حفظ الإعدادات');
    } catch (err) {
      alert('تعذّر الحفظ: ' + err.message);
    }
  });

  window.authPresenceSignOut = async function signOut() {
    const u = window.__ACTIVE_SESSION__;
    if (db && u?.uid) await db.ref('onlineUsers/' + u.uid).remove().catch(() => {});
    if (auth) await auth.signOut().catch(() => {});
    window.__ACTIVE_SESSION__ = null;
    if (appShell) {
      appShell.dataset.activeUser = '';
      appShell.dataset.activeEmail = '';
      appShell.dataset.activeRank = 'guest';
      appShell.dataset.fullPermissions = 'false';
      appShell.classList.add('hidden');
    }
    adminPanelBtn?.classList.add('hidden');
    authScreen?.classList.remove('hidden');
  };

  bindRealtimeData();
  if (auth) {
    auth.onAuthStateChanged((user) => {
      if (user && !window.__ACTIVE_SESSION__) {
        resolveRankAndEnter(user);
      }
    });
  }
})();
