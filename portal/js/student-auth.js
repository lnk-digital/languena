/* ==========================================================================
   Languena Language Academy — Student Authentication Controller
   ========================================================================== */

(function () {
  'use strict';

  var Store = window.LanguenaStore;
  if (!Store) return;

  var I18N = {
    ar: {
      pageTitle: 'بوابة الطالب — أكاديمية Languena للغات',
      brandTitle: 'أكاديمية Languena للغات',
      themeToggle: 'المظهر',
      fontToggle: 'الخط',
      backHome: 'العودة للرئيسية',
      portalHeading: 'بوابة الطالب التعليمية',
      portalSubheading: 'سجّل دخولك لمتابعة كورساتك، اختباراتك، وشهاداتك المعتمدة.',
      forgotHeading: 'استعادة كلمة المرور',
      forgotSubheading: 'أدخل بريدك الإلكتروني المسجل وسنرسل لك رابط الاستعادة.',
      tabLogin: 'تسجيل الدخول',
      tabRegister: 'حساب جديد',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'name@example.com',
      passwordLabel: 'كلمة المرور',
      confirmPasswordLabel: 'تأكيد كلمة المرور',
      passwordPlaceholder: '••••••••',
      fullNameLabel: 'الاسم الكامل',
      fullNamePlaceholder: 'مثال: سيف الدين محمد',
      phoneLabel: 'رقم الموبايل',
      phonePlaceholder: '01XXXXXXXXX',
      whatsappLabel: 'رقم الواتساب',
      whatsappPlaceholder: '01XXXXXXXXX',
      forgotLink: 'نسيت كلمة المرور؟',
      loginBtn: 'تسجيل الدخول',
      registerBtn: 'إنشاء حساب الطالب',
      forgotSubmitBtn: 'إرسال رابط الاستعادة',
      forgotSuccessMsg: 'تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني',
      backToLoginBtn: 'العودة إلى تسجيل الدخول',
      exploreCourses: 'تصفح الكورسات',
      explorePlacement: 'اختبار تحديد المستوى',
      brandHeadline: 'طريقك المنظم لإتقان اللغة الإنجليزية بثقة',
      brandDesc: 'منصة تعليمية متكاملة للبالغين تجمع بين الدراسة المنهجية، الممارسة التفاعلية، والمتابعة المستمرة.',
      bullet1: 'مستويات منظمة من A1 إلى C2',
      bullet2: 'اختبارات تحديد مستوى تلقائية',
      bullet3: 'شهادات إتمام معتمدة بكود تحقق',
      errRequired: 'يرجى تعبئة جميع الحقول المطلوبة.',
      errInvalidEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
      errInvalidCredentials: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
      errSuspended: 'هذا الحساب موقوف حالياً، يرجى التواصل مع إدارة الأكاديمية.',
      errPasswordLength: 'يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.',
      errPasswordMismatch: 'كلمتا المرور غير متطابقتين.',
      errEmailExists: 'هذا البريد الإلكتروني مسجل بالفعل. يمكنك تسجيل الدخول مباشرة.',
      toastLoginSuccess: 'تم تسجيل الدخول بنجاح، جاري نقلك إلى لوحة الطالب...',
      toastRegisterSuccess: 'مرحباً بك في أكاديمية Languena! تم إنشاء حسابك بنجاح.'
    },
    en: {
      pageTitle: 'Student Portal — Languena Language Academy',
      brandTitle: 'Languena Language Academy',
      themeToggle: 'Theme',
      fontToggle: 'Font',
      backHome: 'Back to Home',
      portalHeading: 'Student Learning Portal',
      portalSubheading: 'Sign in to access your courses, exams, and verified certificates.',
      forgotHeading: 'Reset Password',
      forgotSubheading: 'Enter your registered email address to receive a reset link.',
      tabLogin: 'Sign In',
      tabRegister: 'Create Account',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@example.com',
      passwordLabel: 'Password',
      confirmPasswordLabel: 'Confirm Password',
      passwordPlaceholder: '••••••••',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'e.g. Saif Eldin Mohamed',
      phoneLabel: 'Mobile Number',
      phonePlaceholder: '01XXXXXXXXX',
      whatsappLabel: 'WhatsApp Number',
      whatsappPlaceholder: '01XXXXXXXXX',
      forgotLink: 'Forgot password?',
      loginBtn: 'Sign In',
      registerBtn: 'Create Student Account',
      forgotSubmitBtn: 'Send Reset Link',
      forgotSuccessMsg: 'A password reset link has been sent to your email address.',
      backToLoginBtn: 'Back to Sign In',
      exploreCourses: 'Browse Courses',
      explorePlacement: 'Placement Test',
      brandHeadline: 'Your structured path to mastering English with confidence',
      brandDesc: 'A complete adult learning platform combining structured curricula, interactive practice, and continuous guidance.',
      bullet1: 'Structured levels from A1 to C2',
      bullet2: 'Automated placement level tests',
      bullet3: 'Verified completion certificates',
      errRequired: 'Please fill in all required fields.',
      errInvalidEmail: 'Please enter a valid email address.',
      errInvalidCredentials: 'Incorrect email or password.',
      errSuspended: 'This account is currently suspended. Please contact the academy.',
      errPasswordLength: 'Password must be at least 6 characters long.',
      errPasswordMismatch: 'Passwords do not match.',
      errEmailExists: 'This email is already registered. Please sign in instead.',
      toastLoginSuccess: 'Signed in successfully! Redirecting to your dashboard...',
      toastRegisterSuccess: 'Welcome to Languena Academy! Your account is ready.'
    }
  };

  var currentView = 'login';

  var els = {
    btnToggleTheme: document.getElementById('btnToggleTheme'),
    btnCycleFont: document.getElementById('btnCycleFont'),
    btnToggleLang: document.getElementById('btnToggleLang'),
    langLabel: document.getElementById('langLabel'),
    authHeading: document.getElementById('authHeading'),
    authSubheading: document.getElementById('authSubheading'),
    authTabs: document.getElementById('authTabs'),
    tabLogin: document.getElementById('tabLogin'),
    tabRegister: document.getElementById('tabRegister'),
    authAlert: document.getElementById('authAlert'),
    loginForm: document.getElementById('loginForm'),
    registerForm: document.getElementById('registerForm'),
    forgotView: document.getElementById('forgotView'),
    forgotForm: document.getElementById('forgotForm'),
    forgotSuccessBox: document.getElementById('forgotSuccessBox'),
    btnGoForgot: document.getElementById('btnGoForgot'),
    btnBackToLogin: document.getElementById('btnBackToLogin')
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

    var nodes = document.querySelectorAll('[data-i18n]');
    nodes.forEach(function (node) {
      var key = node.getAttribute('data-i18n');
      if (dict[key]) {
        node.textContent = dict[key];
      }
    });

    var placeholders = document.querySelectorAll('[data-i18n-placeholder]');
    placeholders.forEach(function (node) {
      var key = node.getAttribute('data-i18n-placeholder');
      if (dict[key]) {
        node.setAttribute('placeholder', dict[key]);
      }
    });

    if (currentView === 'forgot') {
      els.authHeading.textContent = dict.forgotHeading;
      els.authSubheading.textContent = dict.forgotSubheading;
    } else {
      els.authHeading.textContent = dict.portalHeading;
      els.authSubheading.textContent = dict.portalSubheading;
    }

    updateUtilityControls();
  }

  function switchView(view) {
    currentView = view;
    clearAlert();

    els.loginForm.classList.add('is-hidden');
    els.registerForm.classList.add('is-hidden');
    els.forgotView.classList.add('is-hidden');

    if (view === 'forgot') {
      els.authTabs.classList.add('is-hidden');
      els.forgotView.classList.remove('is-hidden');
      els.forgotForm.classList.remove('is-hidden');
      els.forgotSuccessBox.classList.add('is-hidden');
      els.forgotForm.reset();
    } else {
      els.authTabs.classList.remove('is-hidden');
      var isLogin = view === 'login';
      els.tabLogin.classList.toggle('active', isLogin);
      els.tabLogin.setAttribute('aria-selected', String(isLogin));
      els.tabRegister.classList.toggle('active', !isLogin);
      els.tabRegister.setAttribute('aria-selected', String(!isLogin));

      if (isLogin) {
        els.loginForm.classList.remove('is-hidden');
      } else {
        els.registerForm.classList.remove('is-hidden');
      }
    }

    applyTranslations();
  }

  function initPasswordToggles() {
    var buttons = document.querySelectorAll('[data-toggle-password]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-toggle-password');
        var input = document.getElementById(targetId);
        if (!input) return;

        var isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';

        btn.innerHTML = isPassword
          ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>'
          : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
      });
    });
  }

  function handleLoginSubmit(event) {
    event.preventDefault();
    clearAlert();

    var email = document.getElementById('loginEmail').value.trim();
    var password = document.getElementById('loginPassword').value;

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
    var student = null;

    for (var i = 0; i < users.length; i++) {
      var u = users[i];
      if (u.role === 'student' && u.email && u.email.toLowerCase() === email.toLowerCase() && u.password === password) {
        student = u;
        break;
      }
    }

    if (!student) {
      showAlert(t('errInvalidCredentials'), 'error');
      return;
    }

    if (student.status === 'suspended') {
      showAlert(t('errSuspended'), 'error');
      return;
    }

    student.lastActiveAt = new Date().toISOString();
    Store.saveDB(db);
    Store.setCurrentUser(student);
    Store.logActivity(student.name, 'student', 'تسجيل دخول الطالب إلى البوابة');
    Store.showToast(t('toastLoginSuccess'), 'success');

    setTimeout(function () {
      window.location.href = 'student.html';
    }, 600);
  }

  function handleRegisterSubmit(event) {
    event.preventDefault();
    clearAlert();

    var name = document.getElementById('regName').value.trim();
    var email = document.getElementById('regEmail').value.trim();
    var phone = document.getElementById('regPhone').value.trim();
    var whatsapp = document.getElementById('regWhatsapp').value.trim();
    var password = document.getElementById('regPassword').value;
    var confirmPassword = document.getElementById('regConfirmPassword').value;

    if (!name || !email || !phone || !whatsapp || !password || !confirmPassword) {
      showAlert(t('errRequired'), 'error');
      return;
    }

    if (!isValidEmail(email)) {
      showAlert(t('errInvalidEmail'), 'error');
      return;
    }

    if (password.length < 6) {
      showAlert(t('errPasswordLength'), 'error');
      return;
    }

    if (password !== confirmPassword) {
      showAlert(t('errPasswordMismatch'), 'error');
      return;
    }

    var db = Store.getDB();
    db.users = db.users || [];

    var emailExists = db.users.some(function (u) {
      return u.email && u.email.toLowerCase() === email.toLowerCase();
    });

    if (emailExists) {
      showAlert(t('errEmailExists'), 'error');
      return;
    }

    var now = new Date().toISOString();
    var newStudent = {
      id: 'u-stu-' + Date.now(),
      role: 'student',
      name: name,
      email: email,
      password: password,
      status: 'active',
      phone: phone,
      whatsapp: whatsapp,
      avatar: '../assets/images/ofr-avatar-b-a7844a10.png',
      level: 'A1',
      deviceLocked: false,
      deviceName: '',
      lastActiveAt: now,
      createdAt: now
    };

    db.users.push(newStudent);
    Store.saveDB(db);
    Store.setCurrentUser(newStudent);
    Store.logActivity(newStudent.name, 'student', 'إنشاء حساب طالب جديد');
    Store.showToast(t('toastRegisterSuccess'), 'success');

    setTimeout(function () {
      window.location.href = 'student.html';
    }, 650);
  }

  function handleForgotSubmit(event) {
    event.preventDefault();
    clearAlert();

    var email = document.getElementById('forgotEmail').value.trim();
    if (!email) {
      showAlert(t('errRequired'), 'error');
      return;
    }

    if (!isValidEmail(email)) {
      showAlert(t('errInvalidEmail'), 'error');
      return;
    }

    els.forgotForm.classList.add('is-hidden');
    els.forgotSuccessBox.classList.remove('is-hidden');
  }

  function init() {
    Store.initUI();
    applyTranslations();
    initPasswordToggles();

    els.btnToggleTheme.addEventListener('click', function () {
      Store.toggleTheme();
      updateUtilityControls();
    });

    els.btnCycleFont.addEventListener('click', function () {
      Store.cycleFontSize();
      updateUtilityControls();
    });

    els.btnToggleLang.addEventListener('click', function () {
      Store.toggleLang();
      clearAlert();
      applyTranslations();
    });

    els.tabLogin.addEventListener('click', function () {
      switchView('login');
    });

    els.tabRegister.addEventListener('click', function () {
      switchView('register');
    });

    els.btnGoForgot.addEventListener('click', function () {
      switchView('forgot');
    });

    els.btnBackToLogin.addEventListener('click', function () {
      switchView('login');
    });

    els.loginForm.addEventListener('submit', handleLoginSubmit);
    els.registerForm.addEventListener('submit', handleRegisterSubmit);
    els.forgotForm.addEventListener('submit', handleForgotSubmit);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
