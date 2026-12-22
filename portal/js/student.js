/* ==========================================================================
   Languena Language Academy — Student Dashboard Logic
   ========================================================================== */

(function () {
  'use strict';

  var Store = window.LanguenaStore;
  if (!Store) return;

  // 1. Auth Guard
  var sessionUser = Store.getCurrentUser();
  if (!sessionUser || sessionUser.role !== 'student') {
    window.location.href = 'student-login.html';
    return;
  }

  var activeSection = 'courses';
  var activeExamId = null;

  var I18N = {
    ar: {
      pageTitle: 'لوحة الطالب — أكاديمية Languena للغات',
      navTitle: 'Languena — الطالب',
      themeToggle: 'المظهر',
      fontToggle: 'الخط',
      notifications: 'الإشعارات',
      downloadApp: 'تحميل التطبيق',
      logout: 'تسجيل الخروج',
      navCourses: 'كورساتي',
      navExams: 'الامتحانات والشهادات',
      navSubmissions: 'المهام والتسجيلات',
      navPayments: 'المدفوعات',
      navSupport: 'الدعم الفني',
      navProfile: 'حسابي',
      welcomeGreetingPrefix: 'أهلاً، ',
      welcomeSub: 'تابع محاضراتك ومهامك الدراسية من هنا.',
      statActiveCourses: 'الكورسات النشطة',
      statAvgProgress: 'نسبة الإنجاز',
      statCertificates: 'الشهادات',
      myCoursesHeading: 'الكورسات المسجل بها',
      placementTestBtn: 'اختبار تحديد المستوى',
      browseCoursesBtn: 'تصفح الكورسات',
      openCourseBtn: 'فتح',
      whatsappGroupBtn: 'جروب المجموعة',
      expiresLabel: 'ينتهي في: ',
      progressLabel: 'نسبة الإنجاز: ',
      noEnrolledCourses: 'لم تشترك في أي كورس بعد. تصفح الكورسات المتاحة للبدء.',
      renewalPrefix: 'اشتراكك في ',
      renewalDaysPrefix: ' ينتهي خلال ',
      renewalDayUnit: ' يوم — جدّد الآن لتجنب إغلاق المحتوى',
      renewalToday: ' ينتهي اليوم — جدّد الآن لتجنب إغلاق المحتوى',
      renewNowBtn: 'تجديد الاشتراك',
      examsHeading: 'الامتحانات المتاحة',
      certsHeading: 'الشهادات المعتمدة',
      noExams: 'لا توجد امتحانات متاحة لكورساتك الحالية.',
      noCerts: 'لم تحصل على شهادات بعد.',
      startExamBtn: 'بدء الامتحان',
      passingScoreLabel: 'درجة النجاح: ',
      durationLabel: 'المدة: ',
      minutesUnit: ' دقيقة',
      viewPrintCertBtn: 'عرض / طباعة الشهادة',
      issuedOnLabel: 'تاريخ الإصدار: ',
      submitTaskTitle: 'إرسال مهمة أو تسجيل صوتي',
      labelCourse: 'الكورس',
      labelTaskType: 'نوع المهمة',
      typeSpeaking: 'تسجيل صوتي (تحدث)',
      typeAssignment: 'واجب عملي / كتابي',
      labelTaskTitle: 'عنوان المهمة',
      labelAttachment: 'ملف صوتي أو مرفق (اختياري)',
      labelNote: 'ملاحظات للمدرس',
      submitTaskBtn: 'إرسال للتقييم',
      pastSubmissionsTitle: 'سجل التسليمات',
      noSubmissions: 'لا توجد مهام مسلّمة حتى الآن.',
      statusPendingReview: 'قيد المراجعة',
      statusGraded: 'تم التقييم',
      gradeLabel: 'الدرجة: ',
      feedbackLabel: 'ملاحظات المدرس: ',
      paymentsHeading: 'الاشتراكات والمدفوعات',
      newSubscriptionBtn: 'اشتراك جديد',
      noPayments: 'لا توجد طلبات دفع مسجلة.',
      colCourse: 'الكورس',
      colAmount: 'المبلغ',
      colMethod: 'الطريقة',
      colDate: 'التاريخ',
      colStatus: 'الحالة',
      colActions: 'إجراءات',
      currency: 'ج.م',
      methodVodafone: 'فودافون كاش',
      methodInstapay: 'إنستا باي',
      statusApproved: 'مقبول',
      statusPending: 'قيد المراجعة',
      statusRejected: 'مرفوض',
      rejectionReasonPrefix: 'سبب الرفض: ',
      reuploadReceiptBtn: 'إعادة رفع الإيصال',
      contactSupportBtn: 'تواصل مع الدعم',
      newTicketTitle: 'فتح تذكرة دعم فني',
      labelSubject: 'الموضوع',
      labelMessage: 'تفاصيل الطلب',
      sendTicketBtn: 'إرسال التذكرة',
      myTicketsTitle: 'تذاكري السابقة',
      noTickets: 'لا توجد تذاكر دعم فني.',
      ticketOpen: 'مفتوحة',
      ticketInProgress: 'قيد المعالجة',
      ticketClosed: 'مغلقة',
      supportReplyLabel: 'رد الدعم: ',
      labelPhone: 'رقم الهاتف',
      labelWhatsapp: 'رقم الواتساب',
      saveProfileBtn: 'حفظ التغييرات',
      deviceLockedText: 'مرتبط بجهاز واحد',
      deviceUnlinkedText: 'غير مرتبط بجهاز',
      levelPrefix: 'المستوى: ',
      appModalTitle: 'تطبيق Languena للأندرويد',
      appModalIntro: 'لتثبيت التطبيق على هاتفك الأندرويد ومتابعة المحاضرات بسهولة:',
      appStep1: 'حمّل ملف التثبيت (Languena-Student.apk) من رابط الأكاديمية الرسمي.',
      appStep2: 'افتح الملف من مدير الملفات واسمح بالتثبيت من هذا المصدر عند الطلب.',
      appStep3: 'سجّل الدخول ببريدك الإلكتروني وكلمة المرور لربط جهازك.',
      closeBtn: 'إغلاق',
      submitExamBtn: 'تسليم الإجابات',
      certModalTitle: 'شهادة إتمام الكورس',
      printCertBtn: 'طباعة / حفظ PDF',
      reuploadTitle: 'إعادة رفع إيصال الدفع',
      labelNewRef: 'رقم العملية / المرجع الجديد',
      labelNewReceipt: 'صورة الإيصال',
      cancelBtn: 'إلغاء',
      confirmReuploadBtn: 'إرسال للمراجعة',
      noNotifications: 'لا توجد إشعارات جديدة.',
      toastTaskSent: 'تم إرسال المهمة للمراجعة.',
      toastTicketSent: 'تم فتح التذكرة بنجاح.',
      toastProfileSaved: 'تم حفظ بيانات الحساب.',
      toastReceiptReuploaded: 'تم إعادة إرسال الإيصال للمراجعة.',
      toastExamAnswerAll: 'يرجى الإجابة عن جميع الأسئلة قبل التسليم.',
      examPassedMsg: 'نتيجتك: {score}% — اجتزت الامتحان بنجاح.',
      examFailedMsg: 'نتيجتك: {score}% — لم تصل لدرجة النجاح المطلوبة ({pass}%).',
      certAcademyHeading: 'أكاديمية Languena للغات',
      certBodyText: 'تشهد الأكاديمية بأن الطالب',
      certCompletedText: 'قد أتم بنجاح متطلبات كورس',
      certCodePrefix: 'كود التحقق: '
    },
    en: {
      pageTitle: 'Student Dashboard — Languena Language Academy',
      navTitle: 'Languena — Student',
      themeToggle: 'Theme',
      fontToggle: 'Font',
      notifications: 'Notifications',
      downloadApp: 'Download App',
      logout: 'Logout',
      navCourses: 'My Courses',
      navExams: 'Exams & Certificates',
      navSubmissions: 'Tasks & Recordings',
      navPayments: 'Payments',
      navSupport: 'Support',
      navProfile: 'Profile',
      welcomeGreetingPrefix: 'Hello, ',
      welcomeSub: 'Follow your lectures and assignments from here.',
      statActiveCourses: 'Active Courses',
      statAvgProgress: 'Average Progress',
      statCertificates: 'Certificates',
      myCoursesHeading: 'Enrolled Courses',
      placementTestBtn: 'Placement Test',
      browseCoursesBtn: 'Browse Courses',
      openCourseBtn: 'Open',
      whatsappGroupBtn: 'Group WhatsApp',
      expiresLabel: 'Expires: ',
      progressLabel: 'Progress: ',
      noEnrolledCourses: 'You are not enrolled in any course yet. Browse available courses to start.',
      renewalPrefix: 'Your subscription for ',
      renewalDaysPrefix: ' expires in ',
      renewalDayUnit: ' day(s) — renew now to keep access',
      renewalToday: ' expires today — renew now to keep access',
      renewNowBtn: 'Renew Subscription',
      examsHeading: 'Available Exams',
      certsHeading: 'Certificates',
      noExams: 'No exams available for your current courses.',
      noCerts: 'No certificates earned yet.',
      startExamBtn: 'Start Exam',
      passingScoreLabel: 'Passing Score: ',
      durationLabel: 'Duration: ',
      minutesUnit: ' min',
      viewPrintCertBtn: 'View / Print Certificate',
      issuedOnLabel: 'Issued on: ',
      submitTaskTitle: 'Submit Task or Voice Recording',
      labelCourse: 'Course',
      labelTaskType: 'Task Type',
      typeSpeaking: 'Voice Recording (Speaking)',
      typeAssignment: 'Practical / Written Assignment',
      labelTaskTitle: 'Task Title',
      labelAttachment: 'Audio or File Attachment (Optional)',
      labelNote: 'Notes for Teacher',
      submitTaskBtn: 'Submit for Review',
      pastSubmissionsTitle: 'Submission History',
      noSubmissions: 'No submissions yet.',
      statusPendingReview: 'Pending Review',
      statusGraded: 'Graded',
      gradeLabel: 'Grade: ',
      feedbackLabel: 'Teacher Feedback: ',
      paymentsHeading: 'Subscriptions & Payments',
      newSubscriptionBtn: 'New Subscription',
      noPayments: 'No payment requests found.',
      colCourse: 'Course',
      colAmount: 'Amount',
      colMethod: 'Method',
      colDate: 'Date',
      colStatus: 'Status',
      colActions: 'Actions',
      currency: 'EGP',
      methodVodafone: 'Vodafone Cash',
      methodInstapay: 'InstaPay',
      statusApproved: 'Approved',
      statusPending: 'Pending',
      statusRejected: 'Rejected',
      rejectionReasonPrefix: 'Rejection reason: ',
      reuploadReceiptBtn: 'Re-upload Receipt',
      contactSupportBtn: 'Contact Support',
      newTicketTitle: 'Open Support Ticket',
      labelSubject: 'Subject',
      labelMessage: 'Message',
      sendTicketBtn: 'Send Ticket',
      myTicketsTitle: 'My Tickets',
      noTickets: 'No support tickets found.',
      ticketOpen: 'Open',
      ticketInProgress: 'In Progress',
      ticketClosed: 'Closed',
      supportReplyLabel: 'Support Reply: ',
      labelPhone: 'Phone Number',
      labelWhatsapp: 'WhatsApp Number',
      saveProfileBtn: 'Save Changes',
      deviceLockedText: 'Linked to 1 device',
      deviceUnlinkedText: 'No device linked',
      levelPrefix: 'Level: ',
      appModalTitle: 'Languena Android App',
      appModalIntro: 'To install the app on your Android phone:',
      appStep1: 'Download Languena-Student.apk from the official academy link.',
      appStep2: 'Open the file from your file manager and allow installation if prompted.',
      appStep3: 'Sign in with your email and password to link your device.',
      closeBtn: 'Close',
      submitExamBtn: 'Submit Answers',
      certModalTitle: 'Course Completion Certificate',
      printCertBtn: 'Print / Save PDF',
      reuploadTitle: 'Re-upload Payment Receipt',
      labelNewRef: 'New Transaction Reference',
      labelNewReceipt: 'Receipt Image',
      cancelBtn: 'Cancel',
      confirmReuploadBtn: 'Send for Review',
      noNotifications: 'No notifications.',
      toastTaskSent: 'Task submitted for review.',
      toastTicketSent: 'Support ticket created.',
      toastProfileSaved: 'Profile updated.',
      toastReceiptReuploaded: 'Receipt re-submitted for review.',
      toastExamAnswerAll: 'Please answer all questions before submitting.',
      examPassedMsg: 'Your score: {score}% — You passed.',
      examFailedMsg: 'Your score: {score}% — Minimum passing score is {pass}%.',
      certAcademyHeading: 'Languena Language Academy',
      certBodyText: 'This certifies that',
      certCompletedText: 'has successfully completed',
      certCodePrefix: 'Verification Code: '
    }
  };

  function getLang() {
    var lang = document.documentElement.getAttribute('lang');
    return lang === 'en' ? 'en' : 'ar';
  }

  function t(key) {
    var lang = getLang();
    return (I18N[lang] && I18N[lang][key]) || I18N.ar[key] || key;
  }

  function getFreshStudent(db) {
    var found = (db.users || []).find(function (u) {
      return u.id === sessionUser.id;
    });
    return found || sessionUser;
  }

  function formatDate(iso) {
    if (!iso) return '—';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '—';
    return d.toLocaleDateString(getLang() === 'en' ? 'en-GB' : 'ar-EG', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  function getCourseById(db, courseId) {
    return (db.courses || []).find(function (c) { return c.id === courseId; }) || null;
  }

  function escapeHTML(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function openModal(id) {
    var el = document.getElementById(id);
    if (el) el.classList.add('open');
  }

  function closeModal(id) {
    var el = document.getElementById(id);
    if (el) el.classList.remove('open');
  }

  function switchSection(sectionName) {
    activeSection = sectionName;
    var sections = document.querySelectorAll('.dashboard-section');
    sections.forEach(function (sec) {
      sec.style.display = sec.id === 'section-' + sectionName ? 'block' : 'none';
    });
    var links = document.querySelectorAll('.sidebar-link');
    links.forEach(function (btn) {
      if (btn.getAttribute('data-section') === sectionName) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  function applyStaticTranslations() {
    document.title = t('pageTitle');
    document.getElementById('langLabel').textContent = getLang() === 'ar' ? 'EN' : 'AR';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });
  }

  function getDefaultQuestionsForCourse(course) {
    var level = course ? course.level : 'B1';
    return [
      {
        question: '[' + level + '] Choose the correct sentence:',
        options: [
          'She have been studying English for two years.',
          'She has been studying English for two years.',
          'She is study English for two years.'
        ],
        correctIndex: 1
      },
      {
        question: 'Complete: "If I ___ more time, I would practice speaking daily."',
        options: ['have', 'had', 'will have'],
        correctIndex: 1
      },
      {
        question: 'Which word is closest in meaning to "confident"?',
        options: ['uncertain', 'self-assured', 'hesitant'],
        correctIndex: 1
      },
      {
        question: 'Choose the right preposition: "We agreed ___ the schedule."',
        options: ['on', 'at', 'into'],
        correctIndex: 0
      },
      {
        question: 'Complete: "By the time we arrived, the session ___."',
        options: ['has started', 'had started', 'starts'],
        correctIndex: 1
      }
    ];
  }

  function renderNotifications(db, student) {
    var list = (db.notifications || []).filter(function (n) {
      return n.userId === student.id;
    });
    var unreadCount = list.filter(function (n) { return !n.read; }).length;
    var badge = document.getElementById('notifBadge');
    if (unreadCount > 0) {
      badge.textContent = unreadCount;
      badge.style.display = 'inline-flex';
    } else {
      badge.style.display = 'none';
    }

    var container = document.getElementById('notifList');
    if (!list.length) {
      container.innerHTML = '<div class="empty-state" style="padding:16px;">' + escapeHTML(t('noNotifications')) + '</div>';
      return;
    }

    container.innerHTML = list.map(function (n) {
      return (
        '<div class="notif-item ' + (n.read ? '' : 'unread') + '">' +
          '<div>' + escapeHTML(n.text) + '</div>' +
          '<div class="notif-time">' + escapeHTML(formatDate(n.createdAt)) + '</div>' +
        '</div>'
      );
    }).join('');
  }

  function renderRenewalBanner(db, activeEnrollments) {
    var container = document.getElementById('renewalAlertContainer');
    var now = new Date();
    var expiring = [];

    activeEnrollments.forEach(function (enr) {
      var course = getCourseById(db, enr.courseId);
      if (!course || course.billingType !== 'monthly' || !enr.expiresAt) return;
      var diffMs = new Date(enr.expiresAt).getTime() - now.getTime();
      var daysLeft = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
      if (daysLeft <= 3) {
        expiring.push({ course: course, daysLeft: daysLeft });
      }
    });

    if (!expiring.length) {
      container.innerHTML = '';
      return;
    }

    container.innerHTML = expiring.map(function (item) {
      var msg = item.daysLeft <= 0
        ? t('renewalPrefix') + item.course.title + t('renewalToday')
        : t('renewalPrefix') + item.course.title + t('renewalDaysPrefix') + item.daysLeft + t('renewalDayUnit');
      return (
        '<div class="renewal-banner" role="alert">' +
          '<div class="renewal-banner-text">' + escapeHTML(msg) + '</div>' +
          '<a href="courses.html" class="btn btn-primary btn-sm">' + escapeHTML(t('renewNowBtn')) + '</a>' +
        '</div>'
      );
    }).join('');
  }

  function renderCoursesSection(db, student, activeEnrollments) {
    var firstName = (student.name || '').split(' ')[0] || student.name;
    document.getElementById('welcomeGreeting').textContent = t('welcomeGreetingPrefix') + firstName;
    document.getElementById('welcomeAvatar').src = student.avatar || '../assets/images/ofr-avatar-b-a7844a10.png';
    document.getElementById('welcomeLevelBadge').textContent = student.level || 'A1';

    var certs = (db.certificates || []).filter(function (c) { return c.studentId === student.id; });
    var avgProgress = 0;
    if (activeEnrollments.length > 0) {
      var sum = activeEnrollments.reduce(function (acc, e) { return acc + (Number(e.progress) || 0); }, 0);
      avgProgress = Math.round(sum / activeEnrollments.length);
    }

    document.getElementById('statActiveCount').textContent = activeEnrollments.length;
    document.getElementById('statAvgProgress').textContent = avgProgress + '%';
    document.getElementById('statCertCount').textContent = certs.length;

    var grid = document.getElementById('enrolledCoursesGrid');
    if (!activeEnrollments.length) {
      grid.innerHTML = '<div class="card empty-state" style="grid-column: 1 / -1;">' + escapeHTML(t('noEnrolledCourses')) + '</div>';
      return;
    }

    grid.innerHTML = activeEnrollments.map(function (enr) {
      var course = getCourseById(db, enr.courseId);
      if (!course) return '';
      var pct = Math.max(0, Math.min(100, Number(enr.progress) || 0));
      var whatsappBtn = (course.whatsappLink && enr.whatsappOpened === false)
        ? '<button type="button" class="btn btn-outline btn-sm btn-whatsapp-once" data-enr-id="' + escapeHTML(enr.id) + '" data-wa-link="' + escapeHTML(course.whatsappLink) + '">' + escapeHTML(t('whatsappGroupBtn')) + '</button>'
        : '';

      return (
        '<article class="card card-hover enrolled-card">' +
          '<img class="enrolled-thumb" src="' + escapeHTML(course.image) + '" alt="' + escapeHTML(course.title) + '">' +
          '<div class="enrolled-body">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
              '<h3 style="font-size:1.05rem;">' + escapeHTML(course.title) + '</h3>' +
              '<span class="badge badge-primary">' + escapeHTML(course.level) + '</span>' +
            '</div>' +
            '<div class="enrolled-meta">' +
              '<span>' + escapeHTML(t('progressLabel')) + pct + '%</span>' +
              '<span>' + escapeHTML(t('expiresLabel')) + escapeHTML(formatDate(enr.expiresAt)) + '</span>' +
            '</div>' +
            '<div class="progress-bar"><div class="progress-bar-fill" style="width:' + pct + '%;"></div></div>' +
            '<div class="enrolled-actions">' +
              '<a href="course-details.html?id=' + encodeURIComponent(course.id) + '" class="btn btn-primary btn-sm">' + escapeHTML(t('openCourseBtn')) + '</a>' +
              whatsappBtn +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    grid.querySelectorAll('.btn-whatsapp-once').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var enrId = btn.getAttribute('data-enr-id');
        var waLink = btn.getAttribute('data-wa-link');
        var latestDb = Store.getDB();
        var target = (latestDb.enrollments || []).find(function (e) { return e.id === enrId; });
        if (target && !target.whatsappOpened) {
          target.whatsappOpened = true;
          Store.saveDB(latestDb);
          Store.logActivity(student.name, 'student', 'فتح رابط جروب الواتساب لمرة واحدة');
        }
        if (waLink) {
          window.open(waLink, '_blank', 'noopener');
        }
        renderAll();
      });
    });
  }

  function renderExamsAndCerts(db, student, activeEnrollments) {
    var enrolledIds = activeEnrollments.map(function (e) { return e.courseId; });
    var exams = (db.exams || []).filter(function (ex) {
      return enrolledIds.indexOf(ex.courseId) !== -1;
    });

    var examsContainer = document.getElementById('examsListContainer');
    if (!exams.length) {
      examsContainer.innerHTML = '<div class="card empty-state" style="grid-column: 1 / -1;">' + escapeHTML(t('noExams')) + '</div>';
    } else {
      examsContainer.innerHTML = exams.map(function (ex) {
        var course = getCourseById(db, ex.courseId);
        return (
          '<div class="card">' +
            '<div style="display:flex;justify-content:space-between;align-items:start;gap:8px;margin-bottom:10px;">' +
              '<h3 style="font-size:1.05rem;">' + escapeHTML(ex.title) + '</h3>' +
              (course ? '<span class="badge badge-primary">' + escapeHTML(course.level) + '</span>' : '') +
            '</div>' +
            '<p style="font-size:0.875rem;color:var(--text-muted);margin-bottom:14px;">' +
              escapeHTML(t('durationLabel')) + (ex.durationMinutes || 20) + escapeHTML(t('minutesUnit')) + ' • ' +
              escapeHTML(t('passingScoreLabel')) + (ex.passingScore || 70) + '%' +
            '</p>' +
            '<button type="button" class="btn btn-primary btn-sm btn-start-exam" data-exam-id="' + escapeHTML(ex.id) + '">' + escapeHTML(t('startExamBtn')) + '</button>' +
          '</div>'
        );
      }).join('');

      examsContainer.querySelectorAll('.btn-start-exam').forEach(function (btn) {
        btn.addEventListener('click', function () {
          openExamModal(btn.getAttribute('data-exam-id'));
        });
      });
    }

    var certs = (db.certificates || []).filter(function (c) { return c.studentId === student.id; });
    var certsContainer = document.getElementById('certificatesListContainer');
    if (!certs.length) {
      certsContainer.innerHTML = '<div class="card empty-state" style="grid-column: 1 / -1;">' + escapeHTML(t('noCerts')) + '</div>';
    } else {
      certsContainer.innerHTML = certs.map(function (cert) {
        return (
          '<div class="card">' +
            '<h3 style="font-size:1.05rem;margin-bottom:6px;">' + escapeHTML(cert.courseTitle) + '</h3>' +
            '<p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:10px;">' +
              escapeHTML(t('issuedOnLabel')) + escapeHTML(formatDate(cert.issuedAt)) +
            '</p>' +
            '<div style="margin-bottom:14px;"><span class="badge badge-success">' + escapeHTML(cert.serial) + '</span></div>' +
            '<button type="button" class="btn btn-outline btn-sm btn-view-cert" data-cert-id="' + escapeHTML(cert.id) + '">' + escapeHTML(t('viewPrintCertBtn')) + '</button>' +
          '</div>'
        );
      }).join('');

      certsContainer.querySelectorAll('.btn-view-cert').forEach(function (btn) {
        btn.addEventListener('click', function () {
          openCertificateModal(btn.getAttribute('data-cert-id'));
        });
      });
    }
  }

  function openExamModal(examId) {
    var db = Store.getDB();
    var exam = (db.exams || []).find(function (e) { return e.id === examId; });
    if (!exam) return;
    activeExamId = examId;

    var course = getCourseById(db, exam.courseId);
    var questions = (Array.isArray(exam.questions) && exam.questions.length)
      ? exam.questions
      : getDefaultQuestionsForCourse(course);

    document.getElementById('examModalTitle').textContent = exam.title;
    document.getElementById('examResultBox').style.display = 'none';
    document.getElementById('examResultBox').innerHTML = '';
    document.getElementById('btnSubmitExam').style.display = 'inline-flex';

    var qContainer = document.getElementById('examQuestionsContainer');
    qContainer.innerHTML = questions.map(function (q, idx) {
      var optsHtml = (q.options || []).map(function (opt, oIdx) {
        return (
          '<label class="exam-option-label">' +
            '<input type="radio" name="exam_q_' + idx + '" value="' + oIdx + '">' +
            '<span>' + escapeHTML(opt) + '</span>' +
          '</label>'
        );
      }).join('');
      return (
        '<div class="exam-question-box">' +
          '<div style="font-weight:600;margin-bottom:8px;">' + (idx + 1) + '. ' + escapeHTML(q.question) + '</div>' +
          optsHtml +
        '</div>'
      );
    }).join('');

    openModal('examModalBackdrop');
  }

  function openCertificateModal(certId) {
    var db = Store.getDB();
    var student = getFreshStudent(db);
    var cert = (db.certificates || []).find(function (c) { return c.id === certId; });
    if (!cert) return;

    var container = document.getElementById('certPreviewContainer');
    container.innerHTML =
      '<div class="certificate-preview">' +
        '<img src="../assets/images/cropped-logo-1-1-192x192-5ab104f9.png" alt="Languena" style="width:52px;height:52px;margin:0 auto 10px;border-radius:10px;">' +
        '<h3 style="font-size:1.25rem;margin-bottom:8px;">' + escapeHTML(t('certAcademyHeading')) + '</h3>' +
        '<p style="font-size:0.9rem;margin-bottom:8px;">' + escapeHTML(t('certBodyText')) + '</p>' +
        '<div style="font-size:1.35rem;font-weight:700;color:#4A357A;margin-bottom:8px;">' + escapeHTML(student.name) + '</div>' +
        '<p style="font-size:0.9rem;margin-bottom:6px;">' + escapeHTML(t('certCompletedText')) + '</p>' +
        '<div style="font-size:1.1rem;font-weight:700;margin-bottom:10px;">' + escapeHTML(cert.courseTitle) + '</div>' +
        '<p style="font-size:0.85rem;">' + escapeHTML(t('issuedOnLabel')) + escapeHTML(formatDate(cert.issuedAt)) + '</p>' +
        '<div class="certificate-serial">' + escapeHTML(t('certCodePrefix')) + escapeHTML(cert.serial) + '</div>' +
      '</div>';

    openModal('certModalBackdrop');
  }

  function renderSubmissionsSection(db, student, activeEnrollments) {
    var select = document.getElementById('subCourseId');
    var availableCourses = activeEnrollments.map(function (e) {
      return getCourseById(db, e.courseId);
    }).filter(Boolean);

    if (!availableCourses.length) {
      availableCourses = db.courses || [];
    }

    select.innerHTML = availableCourses.map(function (c) {
      return '<option value="' + escapeHTML(c.id) + '">' + escapeHTML(c.title) + '</option>';
    }).join('');

    var subs = (db.submissions || []).filter(function (s) {
      return s.studentId === student.id;
    });

    var container = document.getElementById('submissionsListContainer');
    if (!subs.length) {
      container.innerHTML = '<div class="empty-state">' + escapeHTML(t('noSubmissions')) + '</div>';
      return;
    }

    container.innerHTML = subs.map(function (s) {
      var course = getCourseById(db, s.courseId);
      var isGraded = s.status === 'graded';
      var badgeClass = isGraded ? 'badge-success' : 'badge-warning';
      var statusText = isGraded ? t('statusGraded') : t('statusPendingReview');

      return (
        '<div class="ticket-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">' +
            '<strong>' + escapeHTML(s.title) + '</strong>' +
            '<span class="badge ' + badgeClass + '">' + escapeHTML(statusText) + '</span>' +
          '</div>' +
          '<div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:6px;">' +
            (course ? escapeHTML(course.title) + ' • ' : '') +
            escapeHTML(formatDate(s.submittedAt)) +
          '</div>' +
          (s.audioNote ? '<p style="font-size:0.875rem;">' + escapeHTML(s.audioNote) + '</p>' : '') +
          (s.score !== null && s.score !== undefined
            ? '<div style="margin-top:8px;font-weight:700;color:var(--primary);">' + escapeHTML(t('gradeLabel')) + s.score + '%</div>'
            : '') +
          (s.feedback
            ? '<div class="ticket-reply-box"><strong>' + escapeHTML(t('feedbackLabel')) + '</strong>' + escapeHTML(s.feedback) + '</div>'
            : '') +
        '</div>'
      );
    }).join('');
  }

  function renderPaymentsSection(db, student) {
    var payments = (db.payments || []).filter(function (p) {
      return p.studentId === student.id;
    });
    var container = document.getElementById('paymentsTableContainer');

    if (!payments.length) {
      container.innerHTML = '<div class="empty-state">' + escapeHTML(t('noPayments')) + '</div>';
      return;
    }

    var rows = payments.map(function (p) {
      var course = getCourseById(db, p.courseId);
      var courseTitle = course ? course.title : p.courseId;
      var methodLabel = p.method === 'instapay' ? t('methodInstapay') : t('methodVodafone');

      var badgeClass = 'badge-warning';
      var statusLabel = t('statusPending');
      if (p.status === 'approved') {
        badgeClass = 'badge-success';
        statusLabel = t('statusApproved');
      } else if (p.status === 'rejected') {
        badgeClass = 'badge-danger';
        statusLabel = t('statusRejected');
      }

      var rejectionText = p.rejectionReason || p.reason || '';
      var rejectedBlock = (p.status === 'rejected')
        ? (rejectionText
            ? '<div class="rejection-box">' + escapeHTML(t('rejectionReasonPrefix')) + escapeHTML(rejectionText) + '</div>'
            : '') +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">' +
            '<button type="button" class="btn btn-outline btn-sm btn-reupload" data-pay-id="' + escapeHTML(p.id) + '">' + escapeHTML(t('reuploadReceiptBtn')) + '</button>' +
            '<button type="button" class="btn btn-ghost btn-sm btn-go-support">' + escapeHTML(t('contactSupportBtn')) + '</button>' +
          '</div>'
        : '';

      return (
        '<tr>' +
          '<td>' +
            '<div style="font-weight:600;">' + escapeHTML(courseTitle) + '</div>' +
            '<div style="font-size:0.78rem;color:var(--text-muted);">' + escapeHTML(p.reference || '') + '</div>' +
            rejectedBlock +
          '</td>' +
          '<td>' + escapeHTML(p.amount) + ' ' + escapeHTML(t('currency')) + '</td>' +
          '<td>' + escapeHTML(methodLabel) + '</td>' +
          '<td>' + escapeHTML(formatDate(p.createdAt)) + '</td>' +
          '<td><span class="badge ' + badgeClass + '">' + escapeHTML(statusLabel) + '</span></td>' +
        '</tr>'
      );
    }).join('');

    container.innerHTML =
      '<table class="data-table">' +
        '<thead><tr>' +
          '<th>' + escapeHTML(t('colCourse')) + '</th>' +
          '<th>' + escapeHTML(t('colAmount')) + '</th>' +
          '<th>' + escapeHTML(t('colMethod')) + '</th>' +
          '<th>' + escapeHTML(t('colDate')) + '</th>' +
          '<th>' + escapeHTML(t('colStatus')) + '</th>' +
        '</tr></thead>' +
        '<tbody>' + rows + '</tbody>' +
      '</table>';

    container.querySelectorAll('.btn-reupload').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.getElementById('reuploadPaymentId').value = btn.getAttribute('data-pay-id');
        document.getElementById('reuploadRef').value = '';
        document.getElementById('reuploadFile').value = '';
        openModal('reuploadModalBackdrop');
      });
    });

    container.querySelectorAll('.btn-go-support').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchSection('support');
      });
    });
  }

  function renderSupportSection(db, student) {
    var tickets = (db.tickets || []).filter(function (tk) {
      return tk.userId === student.id;
    });
    var container = document.getElementById('ticketsListContainer');

    if (!tickets.length) {
      container.innerHTML = '<div class="empty-state">' + escapeHTML(t('noTickets')) + '</div>';
      return;
    }

    container.innerHTML = tickets.map(function (tk) {
      var badgeClass = 'badge-info';
      var statusText = t('ticketOpen');
      if (tk.status === 'in_progress') {
        badgeClass = 'badge-warning';
        statusText = t('ticketInProgress');
      } else if (tk.status === 'closed') {
        badgeClass = 'badge-success';
        statusText = t('ticketClosed');
      }

      var repliesHtml = '';
      if (tk.reply) {
        repliesHtml += '<div class="ticket-reply-box"><strong>' + escapeHTML(t('supportReplyLabel')) + '</strong>' + escapeHTML(tk.reply) + '</div>';
      }
      if (Array.isArray(tk.replies)) {
        tk.replies.forEach(function (rep) {
          repliesHtml += '<div class="ticket-reply-box"><strong>' + escapeHTML(rep.author || t('supportReplyLabel')) + ': </strong>' + escapeHTML(rep.text) + '</div>';
        });
      }

      return (
        '<div class="ticket-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">' +
            '<strong>' + escapeHTML(tk.subject) + '</strong>' +
            '<span class="badge ' + badgeClass + '">' + escapeHTML(statusText) + '</span>' +
          '</div>' +
          '<p style="font-size:0.875rem;margin-bottom:6px;">' + escapeHTML(tk.message) + '</p>' +
          '<div style="font-size:0.78rem;color:var(--text-muted);">' + escapeHTML(formatDate(tk.createdAt)) + '</div>' +
          repliesHtml +
        '</div>'
      );
    }).join('');
  }

  function renderProfileSection(student) {
    document.getElementById('profileAvatar').src = student.avatar || '../assets/images/ofr-avatar-b-a7844a10.png';
    document.getElementById('profileName').textContent = student.name || '';
    document.getElementById('profileEmail').textContent = student.email || '';
    document.getElementById('profileLevelBadge').textContent = t('levelPrefix') + (student.level || 'A1');
    document.getElementById('profileDeviceBadge').textContent = student.deviceLocked
      ? (student.deviceName || t('deviceLockedText'))
      : t('deviceUnlinkedText');

    document.getElementById('profilePhone').value = student.phone || '';
    document.getElementById('profileWhatsapp').value = student.whatsapp || '';
  }

  function renderAll() {
    var db = Store.getDB();
    var student = getFreshStudent(db);
    var activeEnrollments = (db.enrollments || []).filter(function (e) {
      return e.studentId === student.id && e.status === 'active';
    });

    applyStaticTranslations();

    // Download App button visible only if student has >= 1 active enrollment
    var btnDownloadApp = document.getElementById('btnDownloadApp');
    btnDownloadApp.style.display = activeEnrollments.length > 0 ? 'inline-flex' : 'none';

    renderNotifications(db, student);
    renderRenewalBanner(db, activeEnrollments);
    renderCoursesSection(db, student, activeEnrollments);
    renderExamsAndCerts(db, student, activeEnrollments);
    renderSubmissionsSection(db, student, activeEnrollments);
    renderPaymentsSection(db, student);
    renderSupportSection(db, student);
    renderProfileSection(student);
    switchSection(activeSection);
  }

  function bindEvents() {
    // Sidebar navigation
    document.querySelectorAll('.sidebar-link').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchSection(btn.getAttribute('data-section'));
      });
    });

    // Top bar utilities
    document.getElementById('btnToggleTheme').addEventListener('click', function () {
      Store.toggleTheme();
    });

    document.getElementById('btnCycleFont').addEventListener('click', function () {
      Store.cycleFontSize();
    });

    document.getElementById('btnToggleLang').addEventListener('click', function () {
      Store.toggleLang();
      renderAll();
    });

    function handleLogout() {
      Store.logout();
      window.location.href = 'student-login.html';
    }

    document.getElementById('btnLogout').addEventListener('click', handleLogout);
    document.getElementById('btnProfileLogout').addEventListener('click', handleLogout);

    // Download App Modal
    document.getElementById('btnDownloadApp').addEventListener('click', function () {
      openModal('appModalBackdrop');
    });

    // Notifications Dropdown (mark as read on open)
    var btnNotif = document.getElementById('btnNotif');
    var notifDropdown = document.getElementById('notifDropdown');

    btnNotif.addEventListener('click', function (e) {
      e.stopPropagation();
      var willOpen = !notifDropdown.classList.contains('open');
      notifDropdown.classList.toggle('open', willOpen);
      btnNotif.setAttribute('aria-expanded', willOpen ? 'true' : 'false');

      if (willOpen) {
        var db = Store.getDB();
        var student = getFreshStudent(db);
        var changed = false;
        (db.notifications || []).forEach(function (n) {
          if (n.userId === student.id && !n.read) {
            n.read = true;
            changed = true;
          }
        });
        if (changed) {
          Store.saveDB(db);
          renderNotifications(db, student);
        }
      }
    });

    document.addEventListener('click', function (e) {
      if (!notifDropdown.contains(e.target) && !btnNotif.contains(e.target)) {
        notifDropdown.classList.remove('open');
        btnNotif.setAttribute('aria-expanded', 'false');
      }
    });

    // Modal close buttons & backdrop click
    document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        closeModal(btn.getAttribute('data-close-modal'));
      });
    });

    document.querySelectorAll('.modal-backdrop').forEach(function (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) {
          backdrop.classList.remove('open');
        }
      });
    });

    // Print Certificate
    document.getElementById('btnPrintCert').addEventListener('click', function () {
      window.print();
    });

    // Exam Submit
    document.getElementById('examForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var db = Store.getDB();
      var student = getFreshStudent(db);
      var exam = (db.exams || []).find(function (ex) { return ex.id === activeExamId; });
      if (!exam) return;

      var course = getCourseById(db, exam.courseId);
      var questions = (Array.isArray(exam.questions) && exam.questions.length)
        ? exam.questions
        : getDefaultQuestionsForCourse(course);

      var answers = [];
      for (var i = 0; i < questions.length; i++) {
        var checked = document.querySelector('input[name="exam_q_' + i + '"]:checked');
        if (!checked) {
          Store.showToast(t('toastExamAnswerAll'), 'warning');
          return;
        }
        answers.push(Number(checked.value));
      }

      var correctCount = 0;
      questions.forEach(function (q, idx) {
        if (answers[idx] === q.correctIndex) correctCount++;
      });

      var score = Math.round((correctCount / questions.length) * 100);
      var passing = Number(exam.passingScore) || 70;
      var passed = score >= passing;

      db.submissions = db.submissions || [];
      db.submissions.unshift({
        id: 'sub-' + Date.now(),
        studentId: student.id,
        courseId: exam.courseId,
        type: 'exam',
        title: exam.title,
        status: 'graded',
        score: score,
        feedback: passed ? 'اجتاز الطالب الاختبار بنجاح.' : 'لم يصل إلى درجة النجاح المطلوبة.',
        submittedAt: new Date().toISOString()
      });

      // Auto-issue certificate if passed and course is completed or final exam
      var enr = (db.enrollments || []).find(function (item) {
        return item.studentId === student.id && item.courseId === exam.courseId;
      });
      var hasCert = (db.certificates || []).some(function (c) {
        return c.studentId === student.id && c.courseId === exam.courseId;
      });
      if (passed && !hasCert && (exam.isFinal || (enr && Number(enr.progress) >= 100))) {
        db.certificates = db.certificates || [];
        db.certificates.unshift({
          id: 'cert-' + Date.now(),
          studentId: student.id,
          courseId: exam.courseId,
          courseTitle: course ? course.title : exam.title,
          serial: 'LNG-' + new Date().getFullYear() + '-' + (course ? course.level : 'GEN') + '-' + String(Date.now()).slice(-4),
          issuedAt: new Date().toISOString(),
          image: '../assets/images/img-·-certificates-placeholder-from-reference-1-974a2766.webp'
        });
      }

      Store.saveDB(db);
      Store.logActivity(student.name, 'student', 'أنهى امتحان: ' + exam.title + ' بنتيجة ' + score + '%');

      var resultBox = document.getElementById('examResultBox');
      resultBox.style.display = 'block';
      resultBox.innerHTML =
        '<div class="badge ' + (passed ? 'badge-success' : 'badge-danger') + '" style="font-size:0.9rem;padding:10px 16px;">' +
          escapeHTML((passed ? t('examPassedMsg') : t('examFailedMsg')).replace('{score}', score).replace('{pass}', passing)) +
        '</div>';
      document.getElementById('btnSubmitExam').style.display = 'none';

      renderAll();
    });

    // Task / Voice Submission Form
    document.getElementById('submissionForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var db = Store.getDB();
      var student = getFreshStudent(db);

      var courseId = document.getElementById('subCourseId').value;
      var type = document.getElementById('subType').value;
      var title = document.getElementById('subTitle').value.trim();
      var note = document.getElementById('subNote').value.trim();
      var fileInput = document.getElementById('subFile');
      var fileName = fileInput.files && fileInput.files[0] ? fileInput.files[0].name : '';

      if (!title) return;

      db.submissions = db.submissions || [];
      db.submissions.unshift({
        id: 'sub-' + Date.now(),
        studentId: student.id,
        courseId: courseId,
        type: type,
        title: title,
        audioNote: note + (fileName ? ' (' + fileName + ')' : ''),
        status: 'pending_review',
        score: null,
        feedback: '',
        submittedAt: new Date().toISOString()
      });

      Store.saveDB(db);
      Store.logActivity(student.name, 'student', 'أرسل مهمة جديدة: ' + title);
      Store.showToast(t('toastTaskSent'), 'success');

      document.getElementById('submissionForm').reset();
      renderAll();
    });

    // Re-upload Receipt Form
    document.getElementById('reuploadForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var payId = document.getElementById('reuploadPaymentId').value;
      var newRef = document.getElementById('reuploadRef').value.trim();
      if (!payId || !newRef) return;

      var db = Store.getDB();
      var student = getFreshStudent(db);
      var payment = (db.payments || []).find(function (p) {
        return p.id === payId && p.studentId === student.id;
      });
      if (!payment) return;

      payment.reference = newRef;
      payment.status = 'pending';
      payment.reason = '';
      payment.rejectionReason = '';
      Store.saveDB(db);
      Store.logActivity(student.name, 'student', 'أعاد رفع إيصال الدفع برقم مرجع ' + newRef);
      Store.showToast(t('toastReceiptReuploaded'), 'success');
      closeModal('reuploadModalBackdrop');
      renderAll();
    });

    // Support Ticket Form
    document.getElementById('ticketForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var subject = document.getElementById('ticketSubject').value.trim();
      var message = document.getElementById('ticketMessage').value.trim();
      if (!subject || !message) return;

      var db = Store.getDB();
      var student = getFreshStudent(db);
      db.tickets = db.tickets || [];
      db.tickets.unshift({
        id: 'tkt-' + Date.now(),
        userId: student.id,
        subject: subject,
        message: message,
        status: 'open',
        reply: '',
        createdAt: new Date().toISOString()
      });

      Store.saveDB(db);
      Store.logActivity(student.name, 'student', 'فتح تذكرة دعم: ' + subject);
      Store.showToast(t('toastTicketSent'), 'success');

      document.getElementById('ticketForm').reset();
      renderAll();
    });

    // Profile Update Form
    document.getElementById('profileForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var phone = document.getElementById('profilePhone').value.trim();
      var whatsapp = document.getElementById('profileWhatsapp').value.trim();

      var db = Store.getDB();
      var student = getFreshStudent(db);
      student.phone = phone;
      student.whatsapp = whatsapp;
      Store.saveDB(db);
      Store.setCurrentUser(student);
      Store.showToast(t('toastProfileSaved'), 'success');
      renderAll();
    });
  }

  bindEvents();
  renderAll();
})();
