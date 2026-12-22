/* ==========================================================================
   Languena Language Academy — Courses Catalog & Payment Modal
   ========================================================================== */

(function () {
  'use strict';

  const Store = window.LanguenaStore;
  if (!Store) return;

  const I18N = {
    ar: {
      pageTitle: 'الكورسات — أكاديمية Languena للغات',
      navTitle: 'Languena — الكورسات',
      themeToggle: 'المظهر',
      fontToggle: 'الخط',
      navHome: 'الرئيسية',
      navStudentLogin: 'دخول الطلاب',
      navDashboard: 'لوحة التحكم',
      heroTitle: 'مستويات اللغة الإنجليزية من (A1 – C2)',
      heroSubtitle: 'اختر المستوى المناسب لك واستعرض تفاصيل المنهج أو اشترك مباشرة لتفعيل حسابك.',
      placementTitle: 'غير متأكد من مستواك الحالي؟',
      placementDesc: 'أجب عن 10 أسئلة سريعة لتحديد مستواك الدقيق وفق الإطار الأوروبي CEFR.',
      placementBtn: 'اختبار تحديد المستوى المجاني',
      openBtn: 'فتح',
      subscribeBtn: 'اشتراك',
      enrolledBadge: 'مشترك',
      pendingBadge: 'قيد المراجعة',
      billingMonthly: 'شهري',
      billingOneTime: 'مرة واحدة',
      billingFree: 'مجاني',
      currency: 'ج.م',
      teacherPrefix: 'المعلم:',
      lecturesCount: 'محاضرة',
      freeLectureTag: 'مجانية',
      modalTitle: 'الاشتراك في الكورس',
      loginRequiredTitle: 'تسجيل الدخول مطلوب',
      loginRequiredDesc: 'يرجى تسجيل الدخول بحساب الطالب أولاً لإتمام الاشتراك ورفع إيصال التحويل.',
      goToLoginBtn: 'الذهاب لتسجيل دخول الطلاب',
      chooseMethodLabel: 'اختر وسيلة التحويل وانسخ الحساب:',
      vodafoneLabel: 'فودافون كاش',
      instapayLabel: 'إنستا باي',
      copyBtn: 'نسخ',
      copiedToast: 'تم نسخ بيانات التحويل',
      couponLabel: 'كوبون الخصم (اختياري)',
      couponPlaceholder: 'مثال: LANGUENA20',
      applyCouponBtn: 'تطبيق',
      couponApplied: 'تم تطبيق الخصم:',
      couponInvalid: 'كود الخصم غير صالح أو غير نشط',
      senderLabel: 'الرقم أو الحساب المحوّل منه *',
      senderPlaceholder: '010xxxxxxxx أو user@instapay',
      receiptLabel: 'صورة إيصال التحويل *',
      receiptReady: 'تم إرفاق صورة الإيصال بنجاح',
      cancelBtn: 'إلغاء',
      submitPaymentBtn: 'تأكيد وإرسال الإيصال',
      confirmTitle: 'تم استلام طلب الاشتراك',
      confirmMessage: 'جاري التحقق من الدفع، قد يستغرق ذلك من 5 دقائق إلى 12 ساعة',
      doneBtn: 'حسناً',
      errSenderRequired: 'يرجى إدخال الرقم أو الحساب المحوّل منه.',
      errReceiptRequired: 'يرجى رفع صورة إيصال التحويل.',
      emptyCourses: 'لا توجد كورسات متاحة حالياً.'
    },
    en: {
      pageTitle: 'Courses — Languena Language Academy',
      navTitle: 'Languena — Courses',
      themeToggle: 'Theme',
      fontToggle: 'Font',
      navHome: 'Home',
      navStudentLogin: 'Student Login',
      navDashboard: 'Dashboard',
      heroTitle: 'English Levels (A1 – C2)',
      heroSubtitle: 'Pick your level, preview the free lecture, or subscribe directly to activate access.',
      placementTitle: 'Not sure about your current level?',
      placementDesc: 'Answer 10 quick questions to pinpoint your CEFR English level.',
      placementBtn: 'Free Placement Test',
      openBtn: 'Open',
      subscribeBtn: 'Subscribe',
      enrolledBadge: 'Enrolled',
      pendingBadge: 'Under Review',
      billingMonthly: 'Monthly',
      billingOneTime: 'One-time',
      billingFree: 'Free',
      currency: 'EGP',
      teacherPrefix: 'Instructor:',
      lecturesCount: 'Lectures',
      freeLectureTag: 'Free',
      modalTitle: 'Course Subscription',
      loginRequiredTitle: 'Login Required',
      loginRequiredDesc: 'Please sign in with a student account first to subscribe and upload your transfer receipt.',
      goToLoginBtn: 'Go to Student Login',
      chooseMethodLabel: 'Choose a transfer method and copy the account:',
      vodafoneLabel: 'Vodafone Cash',
      instapayLabel: 'InstaPay',
      copyBtn: 'Copy',
      copiedToast: 'Transfer details copied',
      couponLabel: 'Discount Coupon (Optional)',
      couponPlaceholder: 'e.g. LANGUENA20',
      applyCouponBtn: 'Apply',
      couponApplied: 'Discount applied:',
      couponInvalid: 'Invalid or inactive coupon code',
      senderLabel: 'Sender Phone or Account *',
      senderPlaceholder: '010xxxxxxxx or user@instapay',
      receiptLabel: 'Transfer Receipt Image *',
      receiptReady: 'Receipt image attached',
      cancelBtn: 'Cancel',
      submitPaymentBtn: 'Confirm & Submit Receipt',
      confirmTitle: 'Subscription Request Received',
      confirmMessage: 'Verifying payment, this may take from 5 minutes up to 12 hours',
      doneBtn: 'OK',
      errSenderRequired: 'Please enter the sender phone number or account.',
      errReceiptRequired: 'Please upload the transfer receipt image.',
      emptyCourses: 'No courses available right now.'
    }
  };

  const COURSE_EN = {
    'c-a1': {
      title: 'Level A1 — Beginner Foundation',
      description: 'Comprehensive foundation in core grammar, everyday vocabulary, and building simple sentences with confidence.'
    },
    'c-a2': {
      title: 'Level A2 — Pre-Intermediate',
      description: 'Expand vocabulary, talk about past and future events, and handle everyday life and travel situations.'
    },
    'c-b1': {
      title: 'Level B1 — Intermediate',
      description: 'Build fluency in speaking and writing, understand intermediate texts, and express opinions clearly.'
    },
    'c-b2': {
      title: 'Level B2 — Upper-Intermediate',
      description: 'Advance toward fluent expression, complex structures, and understanding debates and analytical articles.'
    },
    'c-c1': {
      title: 'Level C1 — Advanced',
      description: 'Master nuanced idioms, advanced rhetoric, and follow complex contexts with natural fluency.'
    },
    'c-c2': {
      title: 'Level C2 — Mastery & Proficiency',
      description: 'Reach near-native precision in comprehension, eloquence, and spontaneous expression.'
    }
  };

  const state = {
    selectedCourse: null,
    appliedCoupon: null,
    discountAmount: 0,
    receiptDataUrl: '',
    receiptFileName: ''
  };

  function getLang() {
    return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'ar';
  }

  function t(key) {
    const lang = getLang();
    return (I18N[lang] && I18N[lang][key]) || I18N.ar[key] || key;
  }

  function applyTranslations() {
    const lang = getLang();
    document.title = t('pageTitle');

    const langLabel = document.getElementById('langLabel');
    if (langLabel) {
      langLabel.textContent = lang === 'ar' ? 'EN' : 'AR';
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    updateNavbarAuth();
    renderCourses();
    if (state.selectedCourse) {
      updateModalPricing();
    }
  }

  function updateNavbarAuth() {
    const btn = document.getElementById('navAuthBtn');
    if (!btn) return;
    const user = Store.getCurrentUser();
    if (user && user.role === 'student') {
      btn.href = 'student.html';
      btn.textContent = t('navDashboard');
    } else {
      btn.href = 'student-login.html';
      btn.textContent = t('navStudentLogin');
    }
  }

  function getCourseDisplay(course) {
    const lang = getLang();
    if (lang === 'en' && COURSE_EN[course.id]) {
      return COURSE_EN[course.id];
    }
    return {
      title: course.title,
      description: course.description
    };
  }

  function getBillingLabel(billingType) {
    if (billingType === 'monthly') return t('billingMonthly');
    if (billingType === 'one_time') return t('billingOneTime');
    return t('billingFree');
  }

  function getStudentCourseStatus(db, user, courseId) {
    if (!user || user.role !== 'student') return 'none';
    const enrolled = (db.enrollments || []).some(function (enr) {
      return enr.studentId === user.id && enr.courseId === courseId && enr.status === 'active';
    });
    if (enrolled) return 'enrolled';

    const pending = (db.payments || []).some(function (pay) {
      return pay.studentId === user.id && pay.courseId === courseId && pay.status === 'pending';
    });
    if (pending) return 'pending';

    return 'none';
  }

  function escapeHTML(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderCourses() {
    const container = document.getElementById('coursesList');
    if (!container) return;

    const db = Store.getDB();
    const user = Store.getCurrentUser();
    const courses = db.courses || [];
    const users = db.users || [];

    if (!courses.length) {
      container.innerHTML = '<div class="card">' + escapeHTML(t('emptyCourses')) + '</div>';
      return;
    }

    const html = courses.map(function (course) {
      const display = getCourseDisplay(course);
      const teacher = users.find(function (u) { return u.id === course.teacherId; });
      const teacherName = course.teacherName || (teacher ? teacher.name : 'Languena');
      const lectures = course.lectures || [];
      const status = getStudentCourseStatus(db, user, course.id);

      let subscribeControl = '';
      if (status === 'enrolled') {
        subscribeControl = '<span class="badge badge-success">' + escapeHTML(t('enrolledBadge')) + '</span>';
      } else if (status === 'pending') {
        subscribeControl = '<span class="badge badge-warning">' + escapeHTML(t('pendingBadge')) + '</span>';
      } else {
        subscribeControl =
          '<button type="button" class="btn btn-primary btn-sm" data-subscribe-id="' + escapeHTML(course.id) + '">' +
          escapeHTML(t('subscribeBtn')) +
          '</button>';
      }

      const priceText = course.price > 0
        ? course.price + ' ' + t('currency')
        : t('billingFree');

      return (
        '<article class="course-row-card">' +
          '<img class="course-row-thumb" src="' + escapeHTML(course.image) + '" alt="' + escapeHTML(display.title) + '">' +
          '<div class="course-row-body">' +
            '<div class="course-row-top">' +
              '<div class="course-row-title-wrap">' +
                '<span class="course-level-badge">' + escapeHTML(course.level) + '</span>' +
                '<h2 class="course-row-title">' + escapeHTML(display.title) + '</h2>' +
              '</div>' +
              '<div class="course-row-price">' +
                '<span class="course-price-amount">' + escapeHTML(priceText) + '</span>' +
                '<span class="course-price-billing">' + escapeHTML(getBillingLabel(course.billingType)) + '</span>' +
              '</div>' +
            '</div>' +
            '<p class="course-row-desc">' + escapeHTML(display.description) + '</p>' +
            '<div class="course-row-bottom">' +
              '<div class="course-meta-list">' +
                '<span class="course-meta-item">' + escapeHTML(t('teacherPrefix')) + ' <strong>' + escapeHTML(teacherName) + '</strong></span>' +
                '<span class="course-meta-item">' + lectures.length + ' ' + escapeHTML(t('lecturesCount')) + '</span>' +
              '</div>' +
              '<div class="course-row-actions">' +
                '<a href="course-details.html?id=' + encodeURIComponent(course.id) + '" class="btn btn-outline btn-sm">' +
                  escapeHTML(t('openBtn')) +
                '</a>' +
                subscribeControl +
              '</div>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    container.innerHTML = html;

    container.querySelectorAll('[data-subscribe-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openPaymentModal(btn.getAttribute('data-subscribe-id'));
      });
    });
  }

  function openPaymentModal(courseId) {
    const db = Store.getDB();
    const course = (db.courses || []).find(function (c) { return c.id === courseId; });
    if (!course) return;

    state.selectedCourse = course;
    state.appliedCoupon = null;
    state.discountAmount = 0;
    state.receiptDataUrl = '';
    state.receiptFileName = '';

    const backdrop = document.getElementById('paymentModalBackdrop');
    const loginPrompt = document.getElementById('modalLoginPrompt');
    const form = document.getElementById('paymentForm');
    const confirmBox = document.getElementById('modalConfirmation');

    loginPrompt.style.display = 'none';
    form.style.display = 'none';
    confirmBox.style.display = 'none';

    const user = Store.getCurrentUser();
    if (!user || user.role !== 'student') {
      loginPrompt.style.display = 'block';
      backdrop.classList.add('open');
      return;
    }

    const settings = db.settings || {};
    document.getElementById('vodafoneNumberText').textContent = settings.vodafoneCash || '01098765432';
    document.getElementById('instapayHandleText').textContent = settings.instaPay || 'languena@instapay';

    document.getElementById('couponInput').value = '';
    document.getElementById('couponFeedback').textContent = '';
    document.getElementById('couponFeedback').className = 'coupon-feedback';
    document.getElementById('senderAccountInput').value = '';
    document.getElementById('receiptFileInput').value = '';
    document.getElementById('receiptPreviewWrap').classList.remove('visible');

    selectMethodCard('vodafone_cash');
    updateModalPricing();

    form.style.display = 'block';
    backdrop.classList.add('open');
  }

  function closePaymentModal() {
    document.getElementById('paymentModalBackdrop').classList.remove('open');
    state.selectedCourse = null;
  }

  function updateModalPricing() {
    if (!state.selectedCourse) return;
    const course = state.selectedCourse;
    const display = getCourseDisplay(course);

    document.getElementById('modalCourseTitle').textContent = display.title;

    const original = Number(course.price) || 0;
    const finalPrice = Math.max(0, original - state.discountAmount);

    const origEl = document.getElementById('modalOriginalPrice');
    const finalEl = document.getElementById('modalFinalPrice');
    const discEl = document.getElementById('modalDiscountLine');

    finalEl.textContent = finalPrice + ' ' + t('currency');

    if (state.discountAmount > 0 && state.appliedCoupon) {
      origEl.textContent = original + ' ' + t('currency');
      origEl.style.display = 'block';
      discEl.textContent = t('couponApplied') + ' -' + state.discountAmount + ' ' + t('currency') + ' (' + state.appliedCoupon.code + ')';
      discEl.style.display = 'block';
    } else {
      origEl.style.display = 'none';
      discEl.style.display = 'none';
    }
  }

  function selectMethodCard(method) {
    const vfCard = document.getElementById('methodCardVodafone');
    const ipCard = document.getElementById('methodCardInstapay');
    vfCard.classList.toggle('selected', method === 'vodafone_cash');
    ipCard.classList.toggle('selected', method === 'instapay');

    const radio = document.querySelector('input[name="paymentMethod"][value="' + method + '"]');
    if (radio) radio.checked = true;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        Store.showToast(t('copiedToast'), 'success');
      }).catch(function () {
        Store.showToast(text, 'info');
      });
    } else {
      Store.showToast(text, 'info');
    }
  }

  function applyCoupon() {
    if (!state.selectedCourse) return;
    const code = (document.getElementById('couponInput').value || '').trim().toUpperCase();
    const feedback = document.getElementById('couponFeedback');

    if (!code) {
      state.appliedCoupon = null;
      state.discountAmount = 0;
      feedback.textContent = '';
      feedback.className = 'coupon-feedback';
      updateModalPricing();
      return;
    }

    const db = Store.getDB();
    const coupon = (db.coupons || []).find(function (c) {
      return c.active && String(c.code || '').toUpperCase() === code;
    });

    if (!coupon) {
      state.appliedCoupon = null;
      state.discountAmount = 0;
      feedback.textContent = t('couponInvalid');
      feedback.className = 'coupon-feedback invalid';
      updateModalPricing();
      return;
    }

    const price = Number(state.selectedCourse.price) || 0;
    let discount = 0;
    if (coupon.type === 'percentage') {
      discount = Math.round((price * Number(coupon.value)) / 100);
    } else {
      discount = Number(coupon.value) || 0;
    }
    discount = Math.min(price, Math.max(0, discount));

    state.appliedCoupon = coupon;
    state.discountAmount = discount;
    feedback.textContent = t('couponApplied') + ' -' + discount + ' ' + t('currency');
    feedback.className = 'coupon-feedback valid';
    updateModalPricing();
  }

  function handleReceiptChange(e) {
    const file = e.target.files && e.target.files[0];
    const previewWrap = document.getElementById('receiptPreviewWrap');
    const previewImg = document.getElementById('receiptPreviewImg');
    const nameEl = document.getElementById('receiptFileName');

    if (!file) {
      state.receiptDataUrl = '';
      state.receiptFileName = '';
      previewWrap.classList.remove('visible');
      return;
    }

    state.receiptFileName = file.name;
    nameEl.textContent = file.name;

    const reader = new FileReader();
    reader.onload = function (ev) {
      const result = ev.target && ev.target.result ? String(ev.target.result) : '';
      // Keep localStorage lightweight: store data URL only if under 120KB, else store filename marker
      state.receiptDataUrl = result.length <= 120000 ? result : file.name;
      previewImg.src = result;
      previewWrap.classList.add('visible');
    };
    reader.readAsDataURL(file);
  }

  function handlePaymentSubmit(e) {
    e.preventDefault();
    if (!state.selectedCourse) return;

    const user = Store.getCurrentUser();
    if (!user || user.role !== 'student') return;

    const sender = (document.getElementById('senderAccountInput').value || '').trim();
    if (!sender) {
      Store.showToast(t('errSenderRequired'), 'danger');
      return;
    }

    if (!state.receiptFileName) {
      Store.showToast(t('errReceiptRequired'), 'danger');
      return;
    }

    const methodEl = document.querySelector('input[name="paymentMethod"]:checked');
    const method = methodEl ? methodEl.value : 'vodafone_cash';

    const db = Store.getDB();
    const originalPrice = Number(state.selectedCourse.price) || 0;
    const finalAmount = Math.max(0, originalPrice - state.discountAmount);

    const paymentRecord = {
      id: 'pay-' + Date.now(),
      studentId: user.id,
      courseId: state.selectedCourse.id,
      amount: finalAmount,
      discount: state.discountAmount,
      couponCode: state.appliedCoupon ? state.appliedCoupon.code : '',
      method: method,
      reference: sender,
      receiptImage: state.receiptDataUrl || state.receiptFileName,
      status: 'pending',
      reason: '',
      createdAt: new Date().toISOString()
    };

    db.payments = db.payments || [];
    db.payments.unshift(paymentRecord);

    if (state.appliedCoupon) {
      const idx = (db.coupons || []).findIndex(function (c) { return c.id === state.appliedCoupon.id; });
      if (idx !== -1) {
        db.coupons[idx].usageCount = (db.coupons[idx].usageCount || 0) + 1;
      }
    }

    Store.saveDB(db);
    Store.logActivity(
      user.name,
      user.role,
      'إرسال طلب اشتراك في كورس ' + state.selectedCourse.title
    );

    document.getElementById('paymentForm').style.display = 'none';
    document.getElementById('modalConfirmation').style.display = 'block';

    renderCourses();
  }

  function bindEvents() {
    const btnTheme = document.getElementById('btnToggleTheme');
    if (btnTheme) {
      btnTheme.addEventListener('click', function () {
        Store.toggleTheme();
      });
    }

    const btnFont = document.getElementById('btnCycleFont');
    if (btnFont) {
      btnFont.addEventListener('click', function () {
        Store.cycleFontSize();
      });
    }

    const btnLang = document.getElementById('btnToggleLang');
    if (btnLang) {
      btnLang.addEventListener('click', function () {
        Store.toggleLang();
        applyTranslations();
      });
    }

    document.getElementById('btnCloseModal').addEventListener('click', closePaymentModal);
    document.getElementById('btnCancelPayment').addEventListener('click', closePaymentModal);
    document.getElementById('btnDoneModal').addEventListener('click', closePaymentModal);

    document.getElementById('paymentModalBackdrop').addEventListener('click', function (e) {
      if (e.target === this) closePaymentModal();
    });

    document.getElementById('methodCardVodafone').addEventListener('click', function (e) {
      if (e.target.id === 'btnCopyVodafone') return;
      selectMethodCard('vodafone_cash');
    });

    document.getElementById('methodCardInstapay').addEventListener('click', function (e) {
      if (e.target.id === 'btnCopyInstapay') return;
      selectMethodCard('instapay');
    });

    document.getElementById('btnCopyVodafone').addEventListener('click', function (e) {
      e.stopPropagation();
      copyText(document.getElementById('vodafoneNumberText').textContent);
    });

    document.getElementById('btnCopyInstapay').addEventListener('click', function (e) {
      e.stopPropagation();
      copyText(document.getElementById('instapayHandleText').textContent);
    });

    document.getElementById('btnApplyCoupon').addEventListener('click', applyCoupon);
    document.getElementById('receiptFileInput').addEventListener('change', handleReceiptChange);
    document.getElementById('paymentForm').addEventListener('submit', handlePaymentSubmit);
  }

  document.addEventListener('DOMContentLoaded', function () {
    bindEvents();
    applyTranslations();
  });
})();
