/* ==========================================================================
   Languena Language Academy — Teacher Authentication Controller
   ========================================================================== */

(function () {
  'use strict';

  var Store = window.LanguenaStore;
  if (!Store) return;

  var I18N = {
    ar: {
      pageTitle: 'بوابة المعلمين — أكاديمية Languena للغات',
      brandTitle: 'أكاديمية Languena للغات — بوابة المعلمين',
      themeToggle: 'المظهر',
      fontToggle: 'الخط',
      backHome: 'العودة للرئيسية',
      portalHeading: 'بوابة المعلمين',
      portalSubheading: 'سجّل دخولك لإدارة مجموعاتك وطلابك، أو قدّم طلب انضمام لهيئة التدريس.',
      forgotHeading: 'استعادة كلمة المرور',
      forgotSubheading: 'أدخل بريدك الإلكتروني المسجل وسنرسل لك رابط الاستعادة.',
      pendingHeading: 'حالة طلب الانضمام',
      pendingSubheading: 'شكراً لتقديمك في أكاديمية Languena للغات.',
      tabLogin: 'تسجيل دخول المعلم',
      tabApply: 'تقديم طلب انضمام',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'teacher@example.com',
      passwordLabel: 'كلمة المرور',
      confirmPasswordLabel: 'تأكيد كلمة المرور',
      passwordPlaceholder: '••••••••',
      fullNameLabel: 'الاسم الكامل',
      fullNamePlaceholder: 'مثال: أ. كريم عادل',
      phoneLabel: 'رقم الهاتف',
      phonePlaceholder: '01XXXXXXXXX',
      whatsappLabel: 'رقم الواتساب',
      whatsappPlaceholder: '01XXXXXXXXX',
      specialtyLabel: 'الوظيفة / التخصص',
      specialtyPlaceholder: 'مثال: مدرس لغة إنجليزية معتمد',
      coursesLabel: 'الكورسات والمستويات التي ستدرّسها',
      coursesPlaceholder: 'مثال: A1–C2، المحادثة والنطق، الاستماع',
      forgotLink: 'نسيت كلمة المرور؟',
      loginBtn: 'تسجيل الدخول',
      applyBtn: 'إرسال طلب الانضمام',
      forgotSubmitBtn: 'إرسال رابط الاستعادة',
      forgotSuccessMsg: 'تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني',
      backToLoginBtn: 'العودة لتسجيل الدخول',
      pendingTitle: 'طلبك قيد المراجعة — بانتظار موافقة مدير الأكاديمية على الحساب',
      pendingNote: 'بمجرد اعتماد حسابك من إدارة الأكاديمية، يمكنك تسجيل الدخول والبدء في إنشاء مجموعاتك الدراسية وإدارة طلابك.',
      brandHeadline: 'بيئة تدريس احترافية مصممة لراحتك وتنظيم وقتك',
      brandDesc: 'انضم إلى نخبة معلمي Languena وأدر فصولك الدراسية وطلابك من مكان واحد بكل سلاسة ووضوح.',
      bullet1: 'إدارة المجموعات والطلاب بسهولة',
      bullet2: 'جدولة المحاضرات والامتحانات تلقائياً',
      bullet3: 'متابعة الحضور وتقييم التسجيلات الصوتية',
      errRequired: 'يرجى تعبئة جميع الحقول المطلوبة.',
      errInvalidEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
      errInvalidCredentials: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
      errRejected: 'تم رفض طلب الانضمام الخاص بهذا الحساب. يرجى التواصل مع إدارة الأكاديمية لمزيد من التفاصيل.',
      errSuspended: 'هذا الحساب موقوف حالياً، يرجى التواصل مع إدارة الأكاديمية.',
      errPasswordLength: 'يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.',
      errPasswordMismatch: 'كلمتا المرور غير متطابقتين.',
      errEmailExists: 'هذا البريد الإلكتروني مسجل بالفعل. يمكنك تسجيل الدخول أو استعادة كلمة المرور.',
      toastLoginSuccess: 'تم تسجيل الدخول بنجاح، جاري نقلك إلى لوحة المعلم...',
      toastApplySuccess: 'تم استلام طلب انضمامك بنجاح وهو قيد المراجعة.'
    },
    en: {
      pageTitle: 'Teachers Portal — Languena Language Academy',
      brandTitle: 'Languena Language Academy — Teachers Portal',
      themeToggle: 'Theme',
      fontToggle: 'Font',
      backHome: 'Back to Home',
      portalHeading: 'Teachers Portal',
      portalSubheading: 'Sign in to manage your groups and students, or apply to join our teaching faculty.',
      forgotHeading: 'Reset Password',
      forgotSubheading: 'Enter your registered email address to receive a password reset link.',
      pendingHeading: 'Application Status',
      pendingSubheading: 'Thank you for applying to Languena Language Academy.',
      tabLogin: 'Teacher Sign In',
      tabApply: 'Apply as Teacher',
      emailLabel: 'Email Address',
      emailPlaceholder: 'teacher@example.com',
      passwordLabel: 'Password',
      confirmPasswordLabel: 'Confirm Password',
      passwordPlaceholder: '••••••••',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'e.g. Karim Adel',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '01XXXXXXXXX',
      whatsappLabel: 'WhatsApp Number',
      whatsappPlaceholder: '01XXXXXXXXX',
      specialtyLabel: 'Job Title / Specialty',
      specialtyPlaceholder: 'e.g. Certified English Instructor',
      coursesLabel: 'Courses & Levels to Teach',
      coursesPlaceholder: 'e.g. A1–C2, Conversation & Pronunciation, Listening',
      forgotLink: 'Forgot password?',
      loginBtn: 'Sign In',
      applyBtn: 'Submit Application',
      forgotSubmitBtn: 'Send Reset Link',
      forgotSuccessMsg: 'A password reset link has been sent to your email address.',
      backToLoginBtn: 'Back to Sign In',
      pendingTitle: 'Your application is under review — awaiting Academy Director approval',
      pendingNote: 'Once your account is approved by the academy administration, you can sign in and start creating your study groups.',
      brandHeadline: 'A professional teaching workspace built for clarity and ease',
      brandDesc: 'Join Languena instructors and manage your classes, schedules, and students seamlessly in one place.',
      bullet1: 'Manage study groups and students with ease',
      bullet2: 'Schedule lectures and exams automatically',
      bullet3: 'Track attendance and grade voice recordings',
      errRequired: 'Please fill in all required fields.',
      errInvalidEmail: 'Please enter a valid email address.',
      errInvalidCredentials: 'Incorrect email or password.',
      errRejected: 'This teacher application was not approved. Please contact the academy administration for details.',
      errSuspended: 'This account is currently suspended. Please contact the academy administration.',
      errPasswordLength: 'Password must be at least 6 characters long.',
      errPasswordMismatch: 'Passwords do not match.',
      errEmailExists: 'This email is already registered. Please sign in or reset your password.',
      toastLoginSuccess: 'Signed in successfully! Redirecting to teacher dashboard...',
      toastApplySuccess: 'Your application has been submitted and is pending review.'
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
    tabApply: document.getElementById('tabApply'),
    authAlert: document.getElementById('authAlert'),
    loginForm: document.getElementById('loginForm'),
    applyForm: document.getElementById('applyForm'),
    forgotView: document.getElementById('forgotView'),
    forgotForm: document.getElementById('forgotForm'),
    forgotSuccessBox: document.getElementById('forgotSuccessBox'),
    pendingView: document.getElementById('pendingView'),
    btnGoForgot: document.getElementById('btnGoForgot'),
    btnBackToLogin: document.getElementById('btnBackToLogin'),
    btnPendingBack: document.getElementById('btnPendingBack')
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
    } else if (currentView === 'pending') {
      els.authHeading.textContent = dict.pendingHeading;
      els.authSubheading.textContent = dict.pendingSubheading;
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
    els.applyForm.classList.add('is-hidden');
    els.forgotView.classList.add('is-hidden');
    els.pendingView.classList.add('is-hidden');

    if (view === 'forgot') {
      els.authTabs.classList.add('is-hidden');
      els.forgotView.classList.remove('is-hidden');
      els.forgotForm.classList.remove('is-hidden');
      els.forgotSuccessBox.classList.add('is-hidden');
      els.forgotForm.reset();
    } else if (view === 'pending') {
      els.authTabs.classList.add('is-hidden');
      els.pendingView.classList.remove('is-hidden');
    } else {
      els.authTabs.classList.remove('is-hidden');
      var isLogin = view === 'login';
      els.tabLogin.classList.toggle('active', isLogin);
      els.tabLogin.setAttribute('aria-selected', String(isLogin));
      els.tabApply.classList.toggle('active', !isLogin);
      els.tabApply.setAttribute('aria-selected', String(!isLogin));

      if (isLogin) {
        els.loginForm.classList.remove('is-hidden');
      } else {
        els.applyForm.classList.remove('is-hidden');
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
    var teacher = null;

    for (var i = 0; i < users.length; i++) {
      var u = users[i];
      if (u.role === 'teacher' && u.email && u.email.toLowerCase() === email.toLowerCase() && u.password === password) {
        teacher = u;
        break;
      }
    }

    if (!teacher) {
      showAlert(t('errInvalidCredentials'), 'error');
      return;
    }

    if (teacher.status === 'pending') {
      switchView('pending');
      return;
    }

    if (teacher.status === 'rejected') {
      showAlert(t('errRejected'), 'error');
      return;
    }

    if (teacher.status === 'suspended') {
      showAlert(t('errSuspended'), 'error');
      return;
    }

    if (teacher.status === 'approved' || teacher.status === 'active') {
      teacher.lastActiveAt = new Date().toISOString();
      Store.saveDB(db);
      Store.setCurrentUser(teacher);
      Store.logActivity(teacher.name, 'teacher', 'تسجيل دخول المعلم إلى البوابة');
      Store.showToast(t('toastLoginSuccess'), 'success');

      setTimeout(function () {
        window.location.href = 'teacher.html';
      }, 600);
    }
  }

  function handleApplySubmit(event) {
    event.preventDefault();
    clearAlert();

    var name = document.getElementById('regName').value.trim();
    var email = document.getElementById('regEmail').value.trim();
    var phone = document.getElementById('regPhone').value.trim();
    var whatsapp = document.getElementById('regWhatsapp').value.trim();
    var specialty = document.getElementById('regSpecialty').value.trim();
    var coursesToTeach = document.getElementById('regCourses').value.trim();
    var password = document.getElementById('regPassword').value;
    var confirmPassword = document.getElementById('regConfirmPassword').value;

    if (!name || !email || !phone || !whatsapp || !specialty || !coursesToTeach || !password || !confirmPassword) {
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
    var newTeacher = {
      id: 'u-tch-' + Date.now(),
      role: 'teacher',
      name: name,
      email: email,
      password: password,
      status: 'pending',
      phone: phone,
      whatsapp: whatsapp,
      specialty: specialty,
      coursesToTeach: coursesToTeach,
      avatar: '../assets/images/ofr-avatar-i-9205034e.png',
      payoutModel: { type: 'percentage', value: 40 },
      createdAt: now
    };

    db.users.push(newTeacher);
    Store.saveDB(db);
    Store.logActivity(newTeacher.name, 'teacher', 'تقديم طلب انضمام معلم جديد (قيد المراجعة)');
    Store.showToast(t('toastApplySuccess'), 'info');

    els.applyForm.reset();
    switchView('pending');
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

    els.tabApply.addEventListener('click', function () {
      switchView('apply');
    });

    els.btnGoForgot.addEventListener('click', function () {
      switchView('forgot');
    });

    els.btnBackToLogin.addEventListener('click', function () {
      switchView('login');
    });

    els.btnPendingBack.addEventListener('click', function () {
      switchView('login');
    });

    els.loginForm.addEventListener('submit', handleLoginSubmit);
    els.applyForm.addEventListener('submit', handleApplySubmit);
    els.forgotForm.addEventListener('submit', handleForgotSubmit);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
