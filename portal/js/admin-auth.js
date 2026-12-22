/* ==========================================================================
   Languena Language Academy — Admin & Supervisor Authentication Controller
   ========================================================================== */

(function () {
  'use strict';

  var Store = window.LanguenaStore;
  if (!Store) return;

  var I18N = {
    ar: {
      pageTitle: 'Languena — الإدارة',
      brandTitle: 'Languena — الإدارة',
      themeToggle: 'المظهر',
      fontToggle: 'الخط',
      backHome: 'الرئيسية',
      adminBadge: 'الإدارة',
      loginHeading: 'تسجيل الدخول',
      forgotHeading: 'استعادة كلمة المرور',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'admin@languena.com',
      passwordLabel: 'كلمة المرور',
      passwordPlaceholder: '••••••••',
      forgotLink: 'نسيت كلمة المرور؟',
      loginBtn: 'دخول',
      forgotSubmitBtn: 'إرسال',
      backBtn: 'رجوع',
      forgotSuccessMsg: 'تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني.',
      errRequired: 'يرجى إدخال البريد الإلكتروني وكلمة المرور.',
      errInvalidEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
      errInvalidCredentials: 'بيانات الدخول غير صحيحة',
      errSuspended: 'هذا الحساب موقوف حالياً، يرجى التواصل مع الإدارة.',
      toastLoginSuccess: 'تم تسجيل الدخول بنجاح، جاري التحويل...',
      activityLogin: 'تسجيل دخول إلى بوابة الإدارة'
    },
    en: {
      pageTitle: 'Languena — Admin',
      brandTitle: 'Languena — Admin',
      themeToggle: 'Theme',
      fontToggle: 'Font',
      backHome: 'Home',
      adminBadge: 'Admin',
      loginHeading: 'Sign In',
      forgotHeading: 'Reset Password',
      emailLabel: 'Email',
      emailPlaceholder: 'admin@languena.com',
      passwordLabel: 'Password',
      passwordPlaceholder: '••••••••',
      forgotLink: 'Forgot password?',
      loginBtn: 'Sign In',
      forgotSubmitBtn: 'Send',
      backBtn: 'Back',
      forgotSuccessMsg: 'A password reset link has been sent to your email.',
      errRequired: 'Please enter your email and password.',
      errInvalidEmail: 'Please enter a valid email address.',
      errInvalidCredentials: 'Invalid credentials',
      errSuspended: 'This account is currently suspended.',
      toastLoginSuccess: 'Signed in successfully. Redirecting...',
      activityLogin: 'Signed in to the admin portal'
    }
  };

  var currentView = 'login';

  var els = {
    btnToggleTheme: document.getElementById('btnToggleTheme'),
    btnCycleFont: document.getElementById('btnCycleFont'),
    btnToggleLang: document.getElementById('btnToggleLang'),
    langLabel: document.getElementById('langLabel'),
    authHeading: document.getElementById('authHeading'),
    authAlert: document.getElementById('authAlert'),
    loginForm: document.getElementById('loginForm'),
    loginEmail: document.getElementById('loginEmail'),
    loginPassword: document.getElementById('loginPassword'),
    forgotView: document.getElementById('forgotView'),
    forgotForm: document.getElementById('forgotForm'),
    forgotEmail: document.getElementById('forgotEmail'),
    forgotSuccessBox: document.getElementById('forgotSuccessBox'),
    btnGoForgot: document.getElementById('btnGoForgot'),
    btnBackToLogin: document.getElementById('btnBackToLogin'),
    btnForgotDoneBack: document.getElementById('btnForgotDoneBack')
  };

  function getLang() {
    return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'ar';
  }

  function t(key) {
    var lang = getLang();
    return (I18N[lang] && I18N[lang][key]) || I18N.ar[key] || key;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showAlert(message, type) {
    els.authAlert.textContent = message;
    els.authAlert.className = 'auth-alert visible ' + (type === 'success' ? 'auth-alert-success' : 'auth-alert-error');
  }

  function clearAlert() {
    els.authAlert.textContent = '';
    els.authAlert.className = 'auth-alert';
  }

  function updateUtilityControls() {
    var lang = getLang();
    if (els.langLabel) {
      els.langLabel.textContent = lang === 'ar' ? 'EN' : 'AR';
    }
  }

  function applyTranslations() {
    var lang = getLang();
    var dict = I18N[lang];
    document.title = dict.pageTitle;

    var textNodes = document.querySelectorAll('[data-i18n]');
    textNodes.forEach(function (node) {
      var key = node.getAttribute('data-i18n');
      if (dict[key]) {
        node.textContent = dict[key];
      }
    });

    var placeholderNodes = document.querySelectorAll('[data-i18n-placeholder]');
    placeholderNodes.forEach(function (node) {
      var key = node.getAttribute('data-i18n-placeholder');
      if (dict[key]) {
        node.setAttribute('placeholder', dict[key]);
      }
    });

    if (els.authHeading) {
      els.authHeading.textContent = currentView === 'forgot' ? dict.forgotHeading : dict.loginHeading;
    }

    updateUtilityControls();
  }

  function switchView(view) {
    currentView = view;
    clearAlert();

    if (view === 'forgot') {
      els.loginForm.classList.add('is-hidden');
      els.forgotView.classList.remove('is-hidden');
      els.forgotForm.classList.remove('is-hidden');
      els.forgotSuccessBox.classList.add('is-hidden');
      els.forgotForm.reset();
    } else {
      els.forgotView.classList.add('is-hidden');
      els.loginForm.classList.remove('is-hidden');
    }

    if (els.authHeading) {
      els.authHeading.textContent = currentView === 'forgot' ? t('forgotHeading') : t('loginHeading');
    }
  }

  function bindPasswordToggles() {
    var toggles = document.querySelectorAll('[data-toggle-password]');
    toggles.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-toggle-password');
        var input = document.getElementById(targetId);
        if (!input) return;
        input.type = input.type === 'password' ? 'text' : 'password';
      });
    });
  }

  function handleLoginSubmit(e) {
    e.preventDefault();
    clearAlert();

    var email = (els.loginEmail.value || '').trim().toLowerCase();
    var password = els.loginPassword.value || '';

    if (!email || !password) {
      showAlert(t('errRequired'), 'error');
      return;
    }

    if (!isValidEmail(email)) {
      showAlert(t('errInvalidEmail'), 'error');
      return;
    }

    var db = Store.getDB();
    var users = db.users || [];
    var user = null;

    for (var i = 0; i < users.length; i++) {
      var candidate = users[i];
      if (
        (candidate.role === 'admin' || candidate.role === 'supervisor') &&
        (candidate.email || '').toLowerCase() === email &&
        candidate.password === password
      ) {
        user = candidate;
        break;
      }
    }

    if (!user) {
      showAlert(t('errInvalidCredentials'), 'error');
      return;
    }

    if (user.status === 'suspended') {
      showAlert(t('errSuspended'), 'error');
      return;
    }

    user.lastActiveAt = new Date().toISOString();
    Store.saveDB(db);
    Store.setCurrentUser(user);
    Store.logActivity(user.name, user.role, t('activityLogin'));
    Store.showToast(t('toastLoginSuccess'), 'success');

    var target = user.role === 'admin' ? 'admin.html' : 'supervisor.html';
    setTimeout(function () {
      window.location.href = target;
    }, 650);
  }

  function handleForgotSubmit(e) {
    e.preventDefault();
    clearAlert();

    var email = (els.forgotEmail.value || '').trim();
    if (!email || !isValidEmail(email)) {
      showAlert(t('errInvalidEmail'), 'error');
      return;
    }

    els.forgotForm.classList.add('is-hidden');
    els.forgotSuccessBox.classList.remove('is-hidden');
  }

  function initEvents() {
    if (els.btnToggleTheme) {
      els.btnToggleTheme.addEventListener('click', function () {
        Store.toggleTheme();
      });
    }

    if (els.btnCycleFont) {
      els.btnCycleFont.addEventListener('click', function () {
        Store.cycleFontSize();
      });
    }

    if (els.btnToggleLang) {
      els.btnToggleLang.addEventListener('click', function () {
        Store.toggleLang();
        applyTranslations();
      });
    }

    if (els.btnGoForgot) {
      els.btnGoForgot.addEventListener('click', function () {
        switchView('forgot');
      });
    }

    if (els.btnBackToLogin) {
      els.btnBackToLogin.addEventListener('click', function () {
        switchView('login');
      });
    }

    if (els.btnForgotDoneBack) {
      els.btnForgotDoneBack.addEventListener('click', function () {
        switchView('login');
      });
    }

    if (els.loginForm) {
      els.loginForm.addEventListener('submit', handleLoginSubmit);
    }

    if (els.forgotForm) {
      els.forgotForm.addEventListener('submit', handleForgotSubmit);
    }
  }

  function init() {
    Store.initUI();
    applyTranslations();
    bindPasswordToggles();
    initEvents();
  }

  init();
})();
