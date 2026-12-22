/* ==========================================================================
   Languena Language Academy — Admin Executive Dashboard Logic
   Pure Vanilla JS | Wired to window.LanguenaStore
   ========================================================================== */

(function () {
  'use strict';

  var Store = window.LanguenaStore;
  if (!Store) {
    window.location.href = 'admin-login.html';
    return;
  }

  var currentUser = Store.getCurrentUser();
  if (!currentUser || currentUser.role !== 'admin') {
    window.location.href = 'admin-login.html';
    return;
  }

  var currentSection = 'overview';
  var paymentFilter = 'pending';
  var studentSearchQuery = '';

  var I18N = {
    ar: {
      pageTitle: 'لوحة المدير — أكاديمية Languena للغات',
      navTitle: 'Languena — المدير',
      themeToggle: 'المظهر',
      fontToggle: 'الخط',
      notifications: 'الإشعارات',
      markAllRead: 'تحديد كمقروء',
      logout: 'تسجيل الخروج',
      navOverview: 'نظرة عامة والتقارير',
      navFinance: 'اللوحة المالية',
      navPayments: 'المدفوعات والكوبونات',
      navStaff: 'المعلمون والمشرفون',
      navStudents: 'الطلاب والمجموعات',
      navSupport: 'الدعم والتواصل',
      navSettings: 'إعدادات المنصة',
      welcomeGreeting: 'مرحباً، ',
      welcomeSub: 'متابعة الأداء المالي والتشغيلي للأكاديمية',
      adminBadge: 'الإدارة التنفيذية',
      kpiTotalRevenue: 'إجمالي الإيرادات',
      kpiNetProfit: 'صافي الأرباح',
      kpiActiveStudents: 'الطلاب النشطون',
      kpiPendingPayments: 'طلبات الدفع المعلقة',
      kpiPendingTeachers: 'طلبات المعلمين المعلقة',
      kpiOpenTickets: 'تذاكر الدعم المفتوحة',
      stripNewStudents: 'طلاب جدد (آخر 7 أيام)',
      stripInactiveStudents: 'طلاب منقطعون',
      stripTeacherEdits: 'تعديلات المعلمين لقوائم الطلاب',
      activityLogHeading: 'سجل النشاط',
      colDateTime: 'التاريخ والوقت',
      colActor: 'المستخدم',
      colRole: 'الدور',
      colActionDesc: 'الإجراء',
      financeHeading: 'اللوحة المالية',
      finTotalRevenue: 'إجمالي الإيرادات',
      finTotalExpenses: 'إجمالي المصروفات',
      finNetProfit: 'صافي الأرباح',
      payoutsHeading: 'مستحقات المعلمين',
      colTeacher: 'المعلم',
      colPayoutModel: 'نموذج الحساب',
      colAutoCalc: 'المستحق المحسوب',
      colManualOverride: 'تعديل يدوي (ج.م)',
      colFinalPayout: 'الصافي المستحق',
      colActions: 'الإجراءات',
      expensesHeading: 'المصروفات التشغيلية',
      expTitleLabel: 'البيان',
      expCategoryLabel: 'التصنيف',
      expAmountLabel: 'المبلغ (ج.م)',
      expDateLabel: 'التاريخ',
      catInfrastructure: 'بنية تحتية واستضافة',
      catMarketing: 'تسويق وإعلانات',
      catOperations: 'تشغيل وإدارة',
      catOther: 'أخرى',
      addExpenseBtn: 'إضافة مصروف',
      calcHeading: 'حاسبة الأرباح والتسعير',
      calcPriceLabel: 'سعر الكورس (ج.م)',
      calcStudentsLabel: 'الطلاب المتوقعون',
      calcTeacherPctLabel: 'نسبة المعلم (%)',
      calcFixedExpLabel: 'المصروفات الثابتة (ج.م)',
      calcProjectedLabel: 'صافي الربح المتوقع',
      exportBackupHeading: 'التصدير والنسخ الاحتياطي',
      exportStudentsBtn: 'تصدير الطلاب (CSV)',
      exportPaymentsBtn: 'تصدير المدفوعات (CSV)',
      exportExpensesBtn: 'تصدير المصروفات (CSV)',
      downloadBackupBtn: 'تحميل نسخة احتياطية (JSON)',
      restoreBackupBtn: 'استعادة نسخة احتياطية (JSON)',
      paymentsSectionHeading: 'مراجعة المدفوعات',
      filterPending: 'قيد الانتظار',
      filterApproved: 'مقبول',
      filterRejected: 'مرفوض',
      filterAll: 'الكل',
      colStudent: 'الطالب',
      colCourse: 'الكورس',
      colAmount: 'المبلغ',
      colMethod: 'طريقة الدفع',
      colSenderRef: 'المرجع',
      colStatus: 'الحالة',
      couponsHeading: 'كوبونات الخصم',
      cpnCodeLabel: 'كود الكوبون',
      cpnTypeLabel: 'النوع',
      cpnValueLabel: 'القيمة',
      cpnActiveLabel: 'تفعيل الكوبون فوراً',
      typePercentage: 'نسبة مئوية (%)',
      typeFixed: 'مبلغ ثابت (ج.م)',
      createCouponBtn: 'إنشاء كوبون',
      grantHeading: 'تفعيل منحة مجانية',
      selectStudentLabel: 'اختر الطالب',
      selectCourseLabel: 'اختر الكورس',
      activateGrantBtn: 'تفعيل المنحة الآن',
      staffHeading: 'المعلمون والمشرفون',
      pendingTeachersHeading: 'طلبات المعلمين الجدد',
      teachersMgmtHeading: 'إدارة المعلمين',
      addTeacherBtn: 'إضافة معلم',
      supervisorsMgmtHeading: 'إدارة المشرفين',
      addSupervisorBtn: 'إضافة مشرف',
      colName: 'الاسم',
      colEmail: 'البريد الإلكتروني',
      colSpecialty: 'التخصص',
      colPermissions: 'الصلاحيات',
      studentsSectionHeading: 'الطلاب والمجموعات',
      pendingGroupsHeading: 'اعتماد المجموعات الجديدة',
      bulkExtendHeading: 'التمديد الجماعي للاشتراكات',
      selectGroupLabel: 'المجموعة المعتمدة',
      extendDaysLabel: 'عدد الأيام',
      bulkExtendBtn: 'تمديد اشتراكات المجموعة',
      coursesPricingHeading: 'إدارة الكورسات والأسعار',
      colPrice: 'السعر (ج.م)',
      colBillingType: 'نظام الدفع',
      colWhatsapp: 'رابط واتساب',
      studentsMgmtHeading: 'إدارة الطلاب',
      addStudentBtn: 'إضافة طالب',
      colLevel: 'المستوى',
      colDevice: 'الجهاز المرتبط',
      searchStudentPlaceholder: 'بحث بالاسم أو البريد...',
      supportHeading: 'الدعم والتواصل الداخلي',
      ticketsHeading: 'تذاكر الدعم الفني',
      internalMsgHeading: 'الرسائل الداخلية',
      recipientLabel: 'إرسال إلى',
      messageLabel: 'نص الرسالة',
      sendMsgBtn: 'إرسال الرسالة',
      settingsHeading: 'إعدادات المنصة',
      setAcademyNameLabel: 'اسم الأكاديمية',
      setVodafoneLabel: 'رقم فودافون كاش',
      setInstaPayLabel: 'حساب إنستا باي',
      setInactivityLabel: 'حد تنبيه الخمول بالأيام',
      setMaintenanceLabel: 'وضع الصيانة',
      setMaintenanceHint: 'إيقاف وصول الطلاب مؤقتاً أثناء التحديثات',
      saveSettingsBtn: 'حفظ الإعدادات',
      receiptModalTitle: 'تفاصيل إيصال الدفع',
      rejectModalTitle: 'رفض طلب الدفع',
      rejectReasonLabel: 'سبب الرفض',
      confirmRejectBtn: 'تأكيد الرفض',
      teacherModalTitle: 'بيانات المعلم',
      supervisorModalTitle: 'بيانات المشرف',
      studentModalTitle: 'بيانات الطالب',
      ticketReplyModalTitle: 'الرد على التذكرة',
      replyLabel: 'نص الرد',
      sendReplyCloseBtn: 'إرسال وإغلاق التذكرة',
      passwordLabel: 'كلمة المرور',
      phoneLabel: 'رقم الهاتف',
      payoutPct: 'نسبة من الإيراد (%)',
      payoutPerStudent: 'لكل طالب (ج.م)',
      payoutPerLecture: 'لكل محاضرة (ج.م)',
      payoutValueLabel: 'القيمة',
      statusApproved: 'معتمد',
      statusPending: 'قيد الانتظار',
      statusRejected: 'مرفوض',
      statusActive: 'نشط',
      statusSuspended: 'موقوف',
      statusOpen: 'مفتوحة',
      statusClosed: 'مغلقة',
      permPayments: 'المدفوعات',
      permStudents: 'الطلاب',
      permGroups: 'المجموعات',
      permTickets: 'تذاكر الدعم',
      closeBtn: 'إغلاق',
      cancelBtn: 'إلغاء',
      saveBtn: 'حفظ',
      btnApprove: 'قبول',
      btnReject: 'رفض',
      btnPreview: 'معاينة',
      btnEdit: 'تعديل',
      btnDelete: 'حذف',
      btnSave: 'حفظ',
      btnUnlink: 'فك ارتباط الجهاز',
      btnReply: 'رد وإغلاق',
      btnCloseTicket: 'إغلاق',
      btnToggle: 'تبديل',
      currency: 'ج.م',
      noNotifs: 'لا توجد إشعارات حالياً.',
      noData: 'لا توجد بيانات للعرض.',
      noPendingTeachers: 'لا توجد طلبات معلمين معلقة.',
      noPendingGroups: 'لا توجد مجموعات بانتظار الاعتماد.',
      noTickets: 'لا توجد تذاكر دعم فني.',
      noMessages: 'لا توجد رسائل داخلية بعد.',
      deviceNone: 'غير مرتبط',
      billingMonthly: 'شهري',
      billingOneTime: 'دفعة واحدة',
      billingFree: 'مجاني'
    },
    en: {
      pageTitle: 'Admin Panel — Languena Language Academy',
      navTitle: 'Languena — Admin',
      themeToggle: 'Theme',
      fontToggle: 'Font',
      notifications: 'Notifications',
      markAllRead: 'Mark all read',
      logout: 'Logout',
      navOverview: 'Overview & Reports',
      navFinance: 'Finance',
      navPayments: 'Payments & Coupons',
      navStaff: 'Teachers & Supervisors',
      navStudents: 'Students & Groups',
      navSupport: 'Support & Messages',
      navSettings: 'Platform Settings',
      welcomeGreeting: 'Welcome, ',
      welcomeSub: 'Executive overview of academy operations and finance',
      adminBadge: 'Executive Admin',
      kpiTotalRevenue: 'Total Revenue',
      kpiNetProfit: 'Net Profit',
      kpiActiveStudents: 'Active Students',
      kpiPendingPayments: 'Pending Payments',
      kpiPendingTeachers: 'Pending Teachers',
      kpiOpenTickets: 'Open Tickets',
      stripNewStudents: 'New Students (7d)',
      stripInactiveStudents: 'Inactive Students',
      stripTeacherEdits: 'Teacher List Edits',
      activityLogHeading: 'Activity Log',
      colDateTime: 'Date & Time',
      colActor: 'Actor',
      colRole: 'Role',
      colActionDesc: 'Action',
      financeHeading: 'Finance Dashboard',
      finTotalRevenue: 'Total Revenue',
      finTotalExpenses: 'Total Expenses',
      finNetProfit: 'Net Profit',
      payoutsHeading: 'Teacher Payouts',
      colTeacher: 'Teacher',
      colPayoutModel: 'Payout Model',
      colAutoCalc: 'Calculated',
      colManualOverride: 'Manual Override (EGP)',
      colFinalPayout: 'Final Payout',
      colActions: 'Actions',
      expensesHeading: 'Operational Expenses',
      expTitleLabel: 'Title',
      expCategoryLabel: 'Category',
      expAmountLabel: 'Amount (EGP)',
      expDateLabel: 'Date',
      catInfrastructure: 'Infrastructure & Hosting',
      catMarketing: 'Marketing & Ads',
      catOperations: 'Operations',
      catOther: 'Other',
      addExpenseBtn: 'Add Expense',
      calcHeading: 'Profit & Pricing Calculator',
      calcPriceLabel: 'Course Price (EGP)',
      calcStudentsLabel: 'Expected Students',
      calcTeacherPctLabel: 'Teacher Share (%)',
      calcFixedExpLabel: 'Fixed Expenses (EGP)',
      calcProjectedLabel: 'Projected Net Profit',
      exportBackupHeading: 'Export & Backup',
      exportStudentsBtn: 'Export Students (CSV)',
      exportPaymentsBtn: 'Export Payments (CSV)',
      exportExpensesBtn: 'Export Expenses (CSV)',
      downloadBackupBtn: 'Download Backup (JSON)',
      restoreBackupBtn: 'Restore Backup (JSON)',
      paymentsSectionHeading: 'Payment Verification',
      filterPending: 'Pending',
      filterApproved: 'Approved',
      filterRejected: 'Rejected',
      filterAll: 'All',
      colStudent: 'Student',
      colCourse: 'Course',
      colAmount: 'Amount',
      colMethod: 'Method',
      colSenderRef: 'Reference',
      colStatus: 'Status',
      couponsHeading: 'Discount Coupons',
      cpnCodeLabel: 'Coupon Code',
      cpnTypeLabel: 'Type',
      cpnValueLabel: 'Value',
      cpnActiveLabel: 'Activate immediately',
      typePercentage: 'Percentage (%)',
      typeFixed: 'Fixed Amount (EGP)',
      createCouponBtn: 'Create Coupon',
      grantHeading: 'Activate Free Grant',
      selectStudentLabel: 'Select Student',
      selectCourseLabel: 'Select Course',
      activateGrantBtn: 'Activate Grant',
      staffHeading: 'Teachers & Supervisors',
      pendingTeachersHeading: 'Pending Teacher Requests',
      teachersMgmtHeading: 'Manage Teachers',
      addTeacherBtn: 'Add Teacher',
      supervisorsMgmtHeading: 'Manage Supervisors',
      addSupervisorBtn: 'Add Supervisor',
      colName: 'Name',
      colEmail: 'Email',
      colSpecialty: 'Specialty',
      colPermissions: 'Permissions',
      studentsSectionHeading: 'Students & Groups',
      pendingGroupsHeading: 'Pending Group Approvals',
      bulkExtendHeading: 'Bulk Group Extension',
      selectGroupLabel: 'Approved Group',
      extendDaysLabel: 'Days to Extend',
      bulkExtendBtn: 'Extend Group Subscriptions',
      coursesPricingHeading: 'Courses & Pricing',
      colPrice: 'Price (EGP)',
      colBillingType: 'Billing Type',
      colWhatsapp: 'WhatsApp Link',
      studentsMgmtHeading: 'Manage Students',
      addStudentBtn: 'Add Student',
      colLevel: 'Level',
      colDevice: 'Linked Device',
      searchStudentPlaceholder: 'Search by name or email...',
      supportHeading: 'Support & Internal Messages',
      ticketsHeading: 'Support Tickets',
      internalMsgHeading: 'Internal Messages',
      recipientLabel: 'Send To',
      messageLabel: 'Message',
      sendMsgBtn: 'Send Message',
      settingsHeading: 'Platform Settings',
      setAcademyNameLabel: 'Academy Name',
      setVodafoneLabel: 'Vodafone Cash Number',
      setInstaPayLabel: 'InstaPay Account',
      setInactivityLabel: 'Inactivity Threshold (Days)',
      setMaintenanceLabel: 'Maintenance Mode',
      setMaintenanceHint: 'Temporarily pause student access during updates',
      saveSettingsBtn: 'Save Settings',
      receiptModalTitle: 'Payment Receipt Details',
      rejectModalTitle: 'Reject Payment Request',
      rejectReasonLabel: 'Rejection Reason',
      confirmRejectBtn: 'Confirm Rejection',
      teacherModalTitle: 'Teacher Details',
      supervisorModalTitle: 'Supervisor Details',
      studentModalTitle: 'Student Details',
      ticketReplyModalTitle: 'Reply to Ticket',
      replyLabel: 'Reply Text',
      sendReplyCloseBtn: 'Send & Close Ticket',
      passwordLabel: 'Password',
      phoneLabel: 'Phone',
      payoutPct: 'Revenue Share (%)',
      payoutPerStudent: 'Per Student (EGP)',
      payoutPerLecture: 'Per Lecture (EGP)',
      payoutValueLabel: 'Value',
      statusApproved: 'Approved',
      statusPending: 'Pending',
      statusRejected: 'Rejected',
      statusActive: 'Active',
      statusSuspended: 'Suspended',
      statusOpen: 'Open',
      statusClosed: 'Closed',
      permPayments: 'Payments',
      permStudents: 'Students',
      permGroups: 'Groups',
      permTickets: 'Tickets',
      closeBtn: 'Close',
      cancelBtn: 'Cancel',
      saveBtn: 'Save',
      btnApprove: 'Approve',
      btnReject: 'Reject',
      btnPreview: 'Preview',
      btnEdit: 'Edit',
      btnDelete: 'Delete',
      btnSave: 'Save',
      btnUnlink: 'Unlink Device',
      btnReply: 'Reply & Close',
      btnCloseTicket: 'Close',
      btnToggle: 'Toggle',
      currency: 'EGP',
      noNotifs: 'No notifications at this time.',
      noData: 'No records available.',
      noPendingTeachers: 'No pending teacher requests.',
      noPendingGroups: 'No pending groups awaiting approval.',
      noTickets: 'No support tickets found.',
      noMessages: 'No internal messages yet.',
      deviceNone: 'Unlinked',
      billingMonthly: 'Monthly',
      billingOneTime: 'One-time',
      billingFree: 'Free'
    }
  };

  function getLang() {
    return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'ar';
  }

  function t(key) {
    var lang = getLang();
    return (I18N[lang] && I18N[lang][key]) || I18N.ar[key] || key;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatCurrency(amount) {
    var num = Number(amount) || 0;
    return num.toLocaleString(getLang() === 'en' ? 'en-US' : 'ar-EG') + ' ' + t('currency');
  }

  function formatDateTime(iso) {
    if (!iso) return '—';
    try {
      var d = new Date(iso);
      return d.toLocaleString(getLang() === 'en' ? 'en-US' : 'ar-EG', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return iso;
    }
  }

  function formatDateShort(iso) {
    if (!iso) return '—';
    try {
      var d = new Date(iso);
      return d.toLocaleDateString(getLang() === 'en' ? 'en-US' : 'ar-EG', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (e) {
      return iso;
    }
  }

  function roleLabel(role) {
    var lang = getLang();
    var map = {
      admin: lang === 'en' ? 'Admin' : 'المدير',
      supervisor: lang === 'en' ? 'Supervisor' : 'مشرف',
      teacher: lang === 'en' ? 'Teacher' : 'معلم',
      student: lang === 'en' ? 'Student' : 'طالب',
      system: lang === 'en' ? 'System' : 'النظام'
    };
    return map[role] || role;
  }

  function addNotification(db, userId, text) {
    db.notifications = db.notifications || [];
    db.notifications.unshift({
      id: 'notif-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      userId: userId,
      text: text,
      read: false,
      createdAt: new Date().toISOString()
    });
  }

  function openModal(id) {
    var el = document.getElementById(id);
    if (el) el.classList.add('open');
  }

  function closeModal(id) {
    var el = document.getElementById(id);
    if (el) el.classList.remove('open');
  }

  /* ------------------------------------------------------------------------
     Financial Calculations
     ------------------------------------------------------------------------ */
  function calculateTeacherAutoPayout(teacher, db) {
    var model = teacher.payoutModel || { type: 'percentage', value: 40 };
    var val = Number(model.value) || 0;
    var teacherCourses = (db.courses || []).filter(function (c) {
      return c.teacherId === teacher.id;
    });
    var courseIds = teacherCourses.map(function (c) { return c.id; });

    if (model.type === 'percentage') {
      var revenue = (db.payments || [])
        .filter(function (p) { return p.status === 'approved' && courseIds.indexOf(p.courseId) !== -1; })
        .reduce(function (sum, p) { return sum + (Number(p.amount) || 0); }, 0);
      return Math.round((revenue * val) / 100);
    }

    if (model.type === 'per_student') {
      var activeEnrollments = (db.enrollments || []).filter(function (e) {
        return e.status === 'active' && courseIds.indexOf(e.courseId) !== -1;
      }).length;
      return activeEnrollments * val;
    }

    if (model.type === 'per_lecture') {
      var totalLectures = teacherCourses.reduce(function (sum, c) {
        return sum + (Array.isArray(c.lectures) ? c.lectures.length : 0);
      }, 0);
      return totalLectures * val;
    }

    return 0;
  }

  function getFinanceTotals(db) {
    var totalRevenue = (db.payments || [])
      .filter(function (p) { return p.status === 'approved'; })
      .reduce(function (sum, p) { return sum + (Number(p.amount) || 0); }, 0);

    var totalExpenses = (db.expenses || [])
      .reduce(function (sum, e) { return sum + (Number(e.amount) || 0); }, 0);

    var approvedTeachers = (db.users || []).filter(function (u) {
      return u.role === 'teacher' && u.status === 'approved';
    });

    var totalPayouts = approvedTeachers.reduce(function (sum, tch) {
      var autoVal = calculateTeacherAutoPayout(tch, db);
      var overrideVal = tch.payoutOverride !== undefined && tch.payoutOverride !== null && tch.payoutOverride !== ''
        ? Number(tch.payoutOverride)
        : null;
      return sum + (overrideVal !== null ? overrideVal : autoVal);
    }, 0);

    var netProfit = totalRevenue - totalExpenses - totalPayouts;
    return {
      totalRevenue: totalRevenue,
      totalExpenses: totalExpenses,
      totalPayouts: totalPayouts,
      netProfit: netProfit
    };
  }

  /* ------------------------------------------------------------------------
     Language & UI Initialization
     ------------------------------------------------------------------------ */
  function applyLanguage() {
    var lang = getLang();
    document.title = t('pageTitle');
    document.getElementById('langLabel').textContent = lang === 'ar' ? 'EN' : 'AR';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (I18N[lang][key]) {
        el.textContent = I18N[lang][key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (I18N[lang][key]) {
        el.setAttribute('placeholder', I18N[lang][key]);
      }
    });

    var greetingEl = document.getElementById('welcomeGreeting');
    if (greetingEl) {
      greetingEl.textContent = t('welcomeGreeting') + (currentUser.name || '');
    }
  }

  /* ------------------------------------------------------------------------
     Render Functions
     ------------------------------------------------------------------------ */
  function renderNotifications() {
    var db = Store.getDB();
    var allNotifs = (db.notifications || []).filter(function (n) {
      return n.userId === currentUser.id || n.userId === 'admin';
    });
    var unreadCount = allNotifs.filter(function (n) { return !n.read; }).length;
    var badge = document.getElementById('notifBadge');
    if (unreadCount > 0) {
      badge.textContent = unreadCount;
      badge.style.display = 'inline-flex';
    } else {
      badge.style.display = 'none';
    }

    var list = document.getElementById('notifList');
    if (!allNotifs.length) {
      list.innerHTML = '<div class="empty-state">' + escapeHtml(t('noNotifs')) + '</div>';
      return;
    }

    list.innerHTML = allNotifs.slice(0, 12).map(function (n) {
      return '<div class="notif-item ' + (n.read ? '' : 'unread') + '">' +
        '<div>' + escapeHtml(n.text) + '</div>' +
        '<div class="notif-time">' + escapeHtml(formatDateTime(n.createdAt)) + '</div>' +
      '</div>';
    }).join('');
  }

  function renderOverview() {
    var db = Store.getDB();
    var fin = getFinanceTotals(db);
    var users = db.users || [];
    var students = users.filter(function (u) { return u.role === 'student'; });
    var activeStudents = students.filter(function (u) { return u.status === 'active'; }).length;
    var pendingPayments = (db.payments || []).filter(function (p) { return p.status === 'pending'; }).length;
    var pendingTeachers = users.filter(function (u) { return u.role === 'teacher' && u.status === 'pending'; }).length;
    var openTickets = (db.tickets || []).filter(function (tk) { return tk.status === 'open'; }).length;

    document.getElementById('kpiRevenue').textContent = formatCurrency(fin.totalRevenue);
    document.getElementById('kpiNetProfit').textContent = formatCurrency(fin.netProfit);
    document.getElementById('kpiActiveStudents').textContent = activeStudents;
    document.getElementById('kpiPendingPayments').textContent = pendingPayments;
    document.getElementById('kpiPendingTeachers').textContent = pendingTeachers;
    document.getElementById('kpiOpenTickets').textContent = openTickets;

    var now = Date.now();
    var sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    var newStudentsCount = students.filter(function (s) {
      return s.createdAt && (now - new Date(s.createdAt).getTime()) <= sevenDaysMs;
    }).length;

    var inactivityDays = Number((db.settings && db.settings.inactivityDays) || 7);
    var inactivityMs = inactivityDays * 24 * 60 * 60 * 1000;
    var inactiveStudentsCount = students.filter(function (s) {
      if (!s.lastActiveAt) return true;
      return (now - new Date(s.lastActiveAt).getTime()) > inactivityMs;
    }).length;

    var teacherEditsCount = (db.activityLog || []).filter(function (a) {
      return a.role === 'teacher';
    }).length;

    document.getElementById('stripNewStudentsVal').textContent = newStudentsCount;
    document.getElementById('stripInactiveVal').textContent = inactiveStudentsCount;
    document.getElementById('stripTeacherEditsVal').textContent = teacherEditsCount;

    var tbody = document.getElementById('activityLogBody');
    var logs = (db.activityLog || []).slice().sort(function (a, b) {
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    if (!logs.length) {
      tbody.innerHTML = '<tr><td colspan="4" class="empty-state">' + escapeHtml(t('noData')) + '</td></tr>';
      return;
    }

    tbody.innerHTML = logs.slice(0, 40).map(function (log) {
      return '<tr>' +
        '<td>' + escapeHtml(formatDateTime(log.createdAt)) + '</td>' +
        '<td>' + escapeHtml(log.actorName) + '</td>' +
        '<td><span class="badge badge-primary">' + escapeHtml(roleLabel(log.role)) + '</span></td>' +
        '<td>' + escapeHtml(log.message) + '</td>' +
      '</tr>';
    }).join('');
  }

  function renderFinance() {
    var db = Store.getDB();
    var fin = getFinanceTotals(db);
    document.getElementById('finRevenueVal').textContent = formatCurrency(fin.totalRevenue);
    document.getElementById('finExpensesVal').textContent = formatCurrency(fin.totalExpenses);
    document.getElementById('finNetProfitVal').textContent = formatCurrency(fin.netProfit);

    // Teacher Payouts
    var approvedTeachers = (db.users || []).filter(function (u) {
      return u.role === 'teacher' && u.status === 'approved';
    });
    var payoutsBody = document.getElementById('teacherPayoutsBody');

    if (!approvedTeachers.length) {
      payoutsBody.innerHTML = '<tr><td colspan="6" class="empty-state">' + escapeHtml(t('noData')) + '</td></tr>';
    } else {
      payoutsBody.innerHTML = approvedTeachers.map(function (tch) {
        var model = tch.payoutModel || { type: 'percentage', value: 40 };
        var modelText = model.type === 'percentage'
          ? model.value + '% ' + (getLang() === 'en' ? 'Revenue' : 'من الإيراد')
          : model.type === 'per_student'
            ? model.value + ' ' + t('currency') + ' / ' + (getLang() === 'en' ? 'Student' : 'طالب')
            : model.value + ' ' + t('currency') + ' / ' + (getLang() === 'en' ? 'Lecture' : 'محاضرة');

        var autoVal = calculateTeacherAutoPayout(tch, db);
        var overrideVal = tch.payoutOverride !== undefined && tch.payoutOverride !== null && tch.payoutOverride !== ''
          ? tch.payoutOverride
          : '';
        var finalVal = overrideVal !== '' ? Number(overrideVal) : autoVal;

        return '<tr>' +
          '<td><strong>' + escapeHtml(tch.name) + '</strong></td>' +
          '<td>' + escapeHtml(modelText) + '</td>' +
          '<td>' + escapeHtml(formatCurrency(autoVal)) + '</td>' +
          '<td><input type="number" class="form-input input-compact payout-override-input" data-teacher-id="' + escapeHtml(tch.id) + '" value="' + escapeHtml(overrideVal) + '" placeholder="' + escapeHtml(autoVal) + '"></td>' +
          '<td><strong>' + escapeHtml(formatCurrency(finalVal)) + '</strong></td>' +
          '<td><button type="button" class="btn btn-outline btn-sm btn-save-payout" data-teacher-id="' + escapeHtml(tch.id) + '">' + escapeHtml(t('btnSave')) + '</button></td>' +
        '</tr>';
      }).join('');
    }

    // Expenses Table
    var expBody = document.getElementById('expensesTableBody');
    var expenses = (db.expenses || []).slice().sort(function (a, b) {
      return new Date(b.date) - new Date(a.date);
    });
    var catMap = {
      infrastructure: t('catInfrastructure'),
      marketing: t('catMarketing'),
      operations: t('catOperations'),
      other: t('catOther')
    };

    if (!expenses.length) {
      expBody.innerHTML = '<tr><td colspan="5" class="empty-state">' + escapeHtml(t('noData')) + '</td></tr>';
    } else {
      expBody.innerHTML = expenses.map(function (exp) {
        return '<tr>' +
          '<td>' + escapeHtml(exp.title) + '</td>' +
          '<td>' + escapeHtml(catMap[exp.category] || exp.category) + '</td>' +
          '<td>' + escapeHtml(formatCurrency(exp.amount)) + '</td>' +
          '<td>' + escapeHtml(formatDateShort(exp.date)) + '</td>' +
          '<td><button type="button" class="btn btn-danger btn-sm btn-delete-expense" data-id="' + escapeHtml(exp.id) + '">' + escapeHtml(t('btnDelete')) + '</button></td>' +
        '</tr>';
      }).join('');
    }

    updateProfitCalculator();
  }

  function updateProfitCalculator() {
    var price = Number(document.getElementById('calcPrice').value) || 0;
    var students = Number(document.getElementById('calcStudents').value) || 0;
    var teacherPct = Number(document.getElementById('calcTeacherPct').value) || 0;
    var fixedExp = Number(document.getElementById('calcFixedExp').value) || 0;

    var gross = price * students;
    var teacherShare = (gross * teacherPct) / 100;
    var projected = gross - teacherShare - fixedExp;

    document.getElementById('calcProjectedProfit').textContent = formatCurrency(Math.round(projected));
    var lang = getLang();
    document.getElementById('calcBreakdownText').textContent = lang === 'en'
      ? 'Gross: ' + formatCurrency(gross) + ' | Teacher: ' + formatCurrency(Math.round(teacherShare))
      : 'إجمالي الدخل: ' + formatCurrency(gross) + ' | حصة المعلم: ' + formatCurrency(Math.round(teacherShare));
  }

  function renderPaymentsAndCoupons() {
    var db = Store.getDB();
    var users = db.users || [];
    var courses = db.courses || [];
    var payments = (db.payments || []).slice().sort(function (a, b) {
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    if (paymentFilter !== 'all') {
      payments = payments.filter(function (p) { return p.status === paymentFilter; });
    }

    var tbody = document.getElementById('paymentsTableBody');
    if (!payments.length) {
      tbody.innerHTML = '<tr><td colspan="7" class="empty-state">' + escapeHtml(t('noData')) + '</td></tr>';
    } else {
      tbody.innerHTML = payments.map(function (p) {
        var stu = users.find(function (u) { return u.id === p.studentId; });
        var crs = courses.find(function (c) { return c.id === p.courseId; });
        var badgeClass = p.status === 'approved' ? 'badge-success' : p.status === 'rejected' ? 'badge-danger' : 'badge-warning';
        var statusText = p.status === 'approved' ? t('statusApproved') : p.status === 'rejected' ? t('statusRejected') : t('statusPending');

        var actionsHtml = '<div class="action-group">' +
          '<button type="button" class="btn btn-outline btn-sm btn-preview-pay" data-id="' + escapeHtml(p.id) + '">' + escapeHtml(t('btnPreview')) + '</button>';
        if (p.status === 'pending') {
          actionsHtml += '<button type="button" class="btn btn-success btn-sm btn-approve-pay" data-id="' + escapeHtml(p.id) + '">' + escapeHtml(t('btnApprove')) + '</button>' +
            '<button type="button" class="btn btn-danger btn-sm btn-reject-pay" data-id="' + escapeHtml(p.id) + '">' + escapeHtml(t('btnReject')) + '</button>';
        }
        actionsHtml += '</div>';

        return '<tr>' +
          '<td>' + escapeHtml(stu ? stu.name : p.studentId) + '</td>' +
          '<td>' + escapeHtml(crs ? crs.title : p.courseId) + '</td>' +
          '<td><strong>' + escapeHtml(formatCurrency(p.amount)) + '</strong></td>' +
          '<td>' + escapeHtml(p.method === 'instapay' ? 'InstaPay' : 'Vodafone Cash') + '</td>' +
          '<td><code>' + escapeHtml(p.reference || '—') + '</code></td>' +
          '<td><span class="badge ' + badgeClass + '">' + escapeHtml(statusText) + '</span></td>' +
          '<td>' + actionsHtml + '</td>' +
        '</tr>';
      }).join('');
    }

    // Coupons Table
    var cpnBody = document.getElementById('couponsTableBody');
    var coupons = db.coupons || [];
    if (!coupons.length) {
      cpnBody.innerHTML = '<tr><td colspan="5" class="empty-state">' + escapeHtml(t('noData')) + '</td></tr>';
    } else {
      cpnBody.innerHTML = coupons.map(function (c) {
        var valText = c.type === 'percentage' ? c.value + '%' : formatCurrency(c.value);
        return '<tr>' +
          '<td><strong>' + escapeHtml(c.code) + '</strong></td>' +
          '<td>' + escapeHtml(c.type === 'percentage' ? t('typePercentage') : t('typeFixed')) + '</td>' +
          '<td>' + escapeHtml(valText) + '</td>' +
          '<td><span class="badge ' + (c.active ? 'badge-success' : 'badge-danger') + '">' + escapeHtml(c.active ? t('statusActive') : t('statusSuspended')) + '</span></td>' +
          '<td><div class="action-group">' +
            '<button type="button" class="btn btn-outline btn-sm btn-toggle-coupon" data-id="' + escapeHtml(c.id) + '">' + escapeHtml(t('btnToggle')) + '</button>' +
            '<button type="button" class="btn btn-danger btn-sm btn-delete-coupon" data-id="' + escapeHtml(c.id) + '">' + escapeHtml(t('btnDelete')) + '</button>' +
          '</div></td>' +
        '</tr>';
      }).join('');
    }

    // Populate Grant Dropdowns
    var stuSel = document.getElementById('grantStudentSelect');
    var crsSel = document.getElementById('grantCourseSelect');
    var students = users.filter(function (u) { return u.role === 'student'; });
    stuSel.innerHTML = students.map(function (s) {
      return '<option value="' + escapeHtml(s.id) + '">' + escapeHtml(s.name) + ' (' + escapeHtml(s.email) + ')</option>';
    }).join('');
    crsSel.innerHTML = courses.map(function (c) {
      return '<option value="' + escapeHtml(c.id) + '">' + escapeHtml(c.title) + '</option>';
    }).join('');
  }

  function renderStaff() {
    var db = Store.getDB();
    var users = db.users || [];

    // Pending Teachers
    var pendingTeachers = users.filter(function (u) {
      return u.role === 'teacher' && u.status === 'pending';
    });
    var pendingContainer = document.getElementById('pendingTeachersContainer');
    if (!pendingTeachers.length) {
      pendingContainer.innerHTML = '<div class="empty-state">' + escapeHtml(t('noPendingTeachers')) + '</div>';
    } else {
      pendingContainer.innerHTML = '<div class="table-responsive"><table class="data-table"><thead><tr>' +
        '<th>' + escapeHtml(t('colName')) + '</th>' +
        '<th>' + escapeHtml(t('colEmail')) + '</th>' +
        '<th>' + escapeHtml(t('colSpecialty')) + '</th>' +
        '<th>' + escapeHtml(t('colActions')) + '</th>' +
      '</tr></thead><tbody>' +
      pendingTeachers.map(function (tch) {
        return '<tr>' +
          '<td><strong>' + escapeHtml(tch.name) + '</strong></td>' +
          '<td>' + escapeHtml(tch.email) + '</td>' +
          '<td>' + escapeHtml(tch.specialty || '—') + '</td>' +
          '<td><div class="action-group">' +
            '<button type="button" class="btn btn-success btn-sm btn-approve-teacher" data-id="' + escapeHtml(tch.id) + '">' + escapeHtml(t('btnApprove')) + '</button>' +
            '<button type="button" class="btn btn-danger btn-sm btn-reject-teacher" data-id="' + escapeHtml(tch.id) + '">' + escapeHtml(t('btnReject')) + '</button>' +
          '</div></td>' +
        '</tr>';
      }).join('') +
      '</tbody></table></div>';
    }

    // All Teachers
    var teachers = users.filter(function (u) { return u.role === 'teacher'; });
    var tchBody = document.getElementById('teachersTableBody');
    if (!teachers.length) {
      tchBody.innerHTML = '<tr><td colspan="6" class="empty-state">' + escapeHtml(t('noData')) + '</td></tr>';
    } else {
      tchBody.innerHTML = teachers.map(function (tch) {
        var model = tch.payoutModel || { type: 'percentage', value: 40 };
        var modelLabel = model.type + ': ' + model.value;
        var badgeClass = tch.status === 'approved' ? 'badge-success' : tch.status === 'rejected' ? 'badge-danger' : 'badge-warning';
        var statusTxt = tch.status === 'approved' ? t('statusApproved') : tch.status === 'rejected' ? t('statusRejected') : t('statusPending');

        return '<tr>' +
          '<td><strong>' + escapeHtml(tch.name) + '</strong></td>' +
          '<td>' + escapeHtml(tch.email) + '</td>' +
          '<td>' + escapeHtml(tch.specialty || '—') + '</td>' +
          '<td>' + escapeHtml(modelLabel) + '</td>' +
          '<td><span class="badge ' + badgeClass + '">' + escapeHtml(statusTxt) + '</span></td>' +
          '<td><div class="action-group">' +
            '<button type="button" class="btn btn-outline btn-sm btn-edit-teacher" data-id="' + escapeHtml(tch.id) + '">' + escapeHtml(t('btnEdit')) + '</button>' +
            '<button type="button" class="btn btn-danger btn-sm btn-delete-user" data-id="' + escapeHtml(tch.id) + '">' + escapeHtml(t('btnDelete')) + '</button>' +
          '</div></td>' +
        '</tr>';
      }).join('');
    }

    // Supervisors
    var supervisors = users.filter(function (u) { return u.role === 'supervisor'; });
    var supBody = document.getElementById('supervisorsTableBody');
    if (!supervisors.length) {
      supBody.innerHTML = '<tr><td colspan="5" class="empty-state">' + escapeHtml(t('noData')) + '</td></tr>';
    } else {
      supBody.innerHTML = supervisors.map(function (sup) {
        var perms = sup.permissions || {};
        var permBadges = ['payments', 'students', 'groups', 'tickets'].filter(function (k) {
          return perms[k];
        }).map(function (k) {
          var key = 'perm' + k.charAt(0).toUpperCase() + k.slice(1);
          return '<span class="badge badge-info">' + escapeHtml(t(key)) + '</span>';
        }).join(' ');

        return '<tr>' +
          '<td><strong>' + escapeHtml(sup.name) + '</strong></td>' +
          '<td>' + escapeHtml(sup.email) + '</td>' +
          '<td>' + (permBadges || '—') + '</td>' +
          '<td><span class="badge badge-success">' + escapeHtml(t('statusActive')) + '</span></td>' +
          '<td><div class="action-group">' +
            '<button type="button" class="btn btn-outline btn-sm btn-edit-supervisor" data-id="' + escapeHtml(sup.id) + '">' + escapeHtml(t('btnEdit')) + '</button>' +
            '<button type="button" class="btn btn-danger btn-sm btn-delete-user" data-id="' + escapeHtml(sup.id) + '">' + escapeHtml(t('btnDelete')) + '</button>' +
          '</div></td>' +
        '</tr>';
      }).join('');
    }
  }

  function renderStudentsAndGroups() {
    var db = Store.getDB();
    var groups = db.groups || [];
    var courses = db.courses || [];
    var users = db.users || [];

    // Pending Groups
    var pendingGroups = groups.filter(function (g) { return g.status === 'pending'; });
    var pgContainer = document.getElementById('pendingGroupsContainer');
    if (!pendingGroups.length) {
      pgContainer.innerHTML = '<div class="empty-state">' + escapeHtml(t('noPendingGroups')) + '</div>';
    } else {
      pgContainer.innerHTML = pendingGroups.map(function (g) {
        var crs = courses.find(function (c) { return c.id === g.courseId; });
        var tch = users.find(function (u) { return u.id === g.teacherId; });
        return '<div class="ticket-card">' +
          '<div class="ticket-meta"><strong>' + escapeHtml(g.name) + '</strong><span class="badge badge-warning">' + escapeHtml(t('statusPending')) + '</span></div>' +
          '<div style="font-size:0.85rem;color:var(--text-muted);margin-bottom:10px;">' +
            escapeHtml((crs ? crs.title : g.courseId) + ' | ' + (tch ? tch.name : g.teacherId) + ' | ' + (g.schedule || '')) +
          '</div>' +
          '<div class="action-group">' +
            '<button type="button" class="btn btn-success btn-sm btn-approve-group" data-id="' + escapeHtml(g.id) + '">' + escapeHtml(t('btnApprove')) + '</button>' +
            '<button type="button" class="btn btn-danger btn-sm btn-reject-group" data-id="' + escapeHtml(g.id) + '">' + escapeHtml(t('btnReject')) + '</button>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    // Bulk Group Select
    var approvedGroups = groups.filter(function (g) { return g.status === 'approved'; });
    var bulkSel = document.getElementById('bulkGroupSelect');
    bulkSel.innerHTML = approvedGroups.length
      ? approvedGroups.map(function (g) {
          return '<option value="' + escapeHtml(g.id) + '">' + escapeHtml(g.name) + ' (' + (g.studentIds ? g.studentIds.length : 0) + ')</option>';
        }).join('')
      : '<option value="">' + escapeHtml(t('noData')) + '</option>';

    // Courses & Pricing
    var crsBody = document.getElementById('coursesPricingBody');
    crsBody.innerHTML = courses.map(function (c) {
      return '<tr>' +
        '<td><strong>' + escapeHtml(c.title) + '</strong></td>' +
        '<td><input type="number" class="form-input input-compact crs-price-input" data-id="' + escapeHtml(c.id) + '" value="' + escapeHtml(c.price) + '" min="0"></td>' +
        '<td><select class="form-select input-compact crs-billing-input" data-id="' + escapeHtml(c.id) + '">' +
          '<option value="monthly"' + (c.billingType === 'monthly' ? ' selected' : '') + '>' + escapeHtml(t('billingMonthly')) + '</option>' +
          '<option value="one_time"' + (c.billingType === 'one_time' ? ' selected' : '') + '>' + escapeHtml(t('billingOneTime')) + '</option>' +
          '<option value="free"' + (c.billingType === 'free' ? ' selected' : '') + '>' + escapeHtml(t('billingFree')) + '</option>' +
        '</select></td>' +
        '<td><input type="url" class="form-input input-compact crs-wa-input" data-id="' + escapeHtml(c.id) + '" value="' + escapeHtml(c.whatsappLink || '') + '"></td>' +
        '<td><button type="button" class="btn btn-primary btn-sm btn-save-course" data-id="' + escapeHtml(c.id) + '">' + escapeHtml(t('btnSave')) + '</button></td>' +
      '</tr>';
    }).join('');

    // Students List
    var students = users.filter(function (u) { return u.role === 'student'; });
    if (studentSearchQuery) {
      var q = studentSearchQuery.toLowerCase();
      students = students.filter(function (s) {
        return (s.name && s.name.toLowerCase().indexOf(q) !== -1) ||
               (s.email && s.email.toLowerCase().indexOf(q) !== -1);
      });
    }

    var stuBody = document.getElementById('studentsTableBody');
    if (!students.length) {
      stuBody.innerHTML = '<tr><td colspan="6" class="empty-state">' + escapeHtml(t('noData')) + '</td></tr>';
    } else {
      stuBody.innerHTML = students.map(function (s) {
        var devText = s.deviceLocked ? (s.deviceName || 'Locked') : t('deviceNone');
        var badgeClass = s.status === 'active' ? 'badge-success' : 'badge-danger';
        var statusTxt = s.status === 'active' ? t('statusActive') : t('statusSuspended');

        return '<tr>' +
          '<td><strong>' + escapeHtml(s.name) + '</strong></td>' +
          '<td>' + escapeHtml(s.email) + '</td>' +
          '<td><span class="badge badge-primary">' + escapeHtml(s.level || 'A1') + '</span></td>' +
          '<td>' + escapeHtml(devText) + '</td>' +
          '<td><span class="badge ' + badgeClass + '">' + escapeHtml(statusTxt) + '</span></td>' +
          '<td><div class="action-group">' +
            (s.deviceLocked ? '<button type="button" class="btn btn-outline btn-sm btn-unlink-device" data-id="' + escapeHtml(s.id) + '">' + escapeHtml(t('btnUnlink')) + '</button>' : '') +
            '<button type="button" class="btn btn-outline btn-sm btn-edit-student" data-id="' + escapeHtml(s.id) + '">' + escapeHtml(t('btnEdit')) + '</button>' +
            '<button type="button" class="btn btn-danger btn-sm btn-delete-user" data-id="' + escapeHtml(s.id) + '">' + escapeHtml(t('btnDelete')) + '</button>' +
          '</div></td>' +
        '</tr>';
      }).join('');
    }
  }

  function renderSupportAndMessages() {
    var db = Store.getDB();
    var users = db.users || [];
    var tickets = (db.tickets || []).slice().sort(function (a, b) {
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    var tktContainer = document.getElementById('ticketsContainer');
    if (!tickets.length) {
      tktContainer.innerHTML = '<div class="empty-state">' + escapeHtml(t('noTickets')) + '</div>';
    } else {
      tktContainer.innerHTML = tickets.map(function (tk) {
        var u = users.find(function (x) { return x.id === tk.userId; });
        var badgeClass = tk.status === 'open' ? 'badge-warning' : 'badge-success';
        var statusTxt = tk.status === 'open' ? t('statusOpen') : t('statusClosed');

        return '<div class="ticket-card">' +
          '<div class="ticket-meta">' +
            '<strong>' + escapeHtml(tk.subject) + '</strong>' +
            '<span class="badge ' + badgeClass + '">' + escapeHtml(statusTxt) + '</span>' +
          '</div>' +
          '<div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:6px;">' +
            escapeHtml((u ? u.name : tk.userId) + ' | ' + formatDateTime(tk.createdAt)) +
          '</div>' +
          '<p style="font-size:0.9rem;margin-bottom:10px;">' + escapeHtml(tk.message) + '</p>' +
          (tk.reply ? '<div style="padding:8px 12px;background:var(--bg-soft);border-radius:10px;font-size:0.85rem;margin-bottom:10px;"><strong>' + escapeHtml(t('replyLabel')) + ':</strong> ' + escapeHtml(tk.reply) + '</div>' : '') +
          (tk.status === 'open'
            ? '<div class="action-group">' +
                '<button type="button" class="btn btn-primary btn-sm btn-reply-ticket" data-id="' + escapeHtml(tk.id) + '">' + escapeHtml(t('btnReply')) + '</button>' +
                '<button type="button" class="btn btn-outline btn-sm btn-close-ticket" data-id="' + escapeHtml(tk.id) + '">' + escapeHtml(t('btnCloseTicket')) + '</button>' +
              '</div>'
            : '') +
        '</div>';
      }).join('');
    }

    // Internal Messages
    var staffUsers = users.filter(function (u) {
      return u.role === 'teacher' || u.role === 'supervisor';
    });
    var recSel = document.getElementById('msgRecipientSelect');
    recSel.innerHTML = staffUsers.map(function (u) {
      return '<option value="' + escapeHtml(u.id) + '">' + escapeHtml(u.name) + ' (' + escapeHtml(roleLabel(u.role)) + ')</option>';
    }).join('');

    var thread = document.getElementById('internalMsgThread');
    var msgs = (db.internalMessages || []).slice().sort(function (a, b) {
      return new Date(a.createdAt) - new Date(b.createdAt);
    });

    if (!msgs.length) {
      thread.innerHTML = '<div class="empty-state">' + escapeHtml(t('noMessages')) + '</div>';
    } else {
      thread.innerHTML = msgs.map(function (m) {
        var sender = users.find(function (u) { return u.id === m.fromId; });
        var receiver = users.find(function (u) { return u.id === m.toId; });
        var isMine = m.fromId === currentUser.id;
        return '<div class="msg-bubble ' + (isMine ? 'mine' : '') + '">' +
          '<div class="msg-bubble-header">' +
            '<span><strong>' + escapeHtml(sender ? sender.name : m.fromId) + '</strong> -> ' + escapeHtml(receiver ? receiver.name : m.toId) + '</span>' +
            '<span>' + escapeHtml(formatDateTime(m.createdAt)) + '</span>' +
          '</div>' +
          '<div>' + escapeHtml(m.text) + '</div>' +
        '</div>';
      }).join('');
    }
  }

  function renderSettings() {
    var db = Store.getDB();
    var s = db.settings || {};
    document.getElementById('setAcademyName').value = s.academyName || '';
    document.getElementById('setVodafoneCash').value = s.vodafoneCash || '';
    document.getElementById('setInstaPay').value = s.instaPay || '';
    document.getElementById('setInactivityDays').value = s.inactivityDays || 7;
    document.getElementById('setMaintenanceMode').checked = Boolean(s.maintenanceMode);
  }

  function renderActiveSection() {
    renderNotifications();
    if (currentSection === 'overview') renderOverview();
    else if (currentSection === 'finance') renderFinance();
    else if (currentSection === 'payments') renderPaymentsAndCoupons();
    else if (currentSection === 'staff') renderStaff();
    else if (currentSection === 'students') renderStudentsAndGroups();
    else if (currentSection === 'support') renderSupportAndMessages();
    else if (currentSection === 'settings') renderSettings();
  }

  /* ------------------------------------------------------------------------
     CSV Export & JSON Backup Helpers
     ------------------------------------------------------------------------ */
  function downloadCSV(filename, headers, rows) {
    var csvLines = [headers.join(',')];
    rows.forEach(function (row) {
      var escaped = row.map(function (cell) {
        var str = String(cell == null ? '' : cell).replace(/"/g, '""');
        return '"' + str + '"';
      });
      csvLines.push(escaped.join(','));
    });
    var bom = '\uFEFF';
    var blob = new Blob([bom + csvLines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  /* ------------------------------------------------------------------------
     Event Listeners
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Top Navbar Controls
    document.getElementById('btnToggleTheme').addEventListener('click', function () {
      Store.toggleTheme();
    });

    document.getElementById('btnCycleFont').addEventListener('click', function () {
      Store.cycleFontSize();
    });

    document.getElementById('btnToggleLang').addEventListener('click', function () {
      Store.toggleLang();
      applyLanguage();
      renderActiveSection();
    });

    document.getElementById('btnLogout').addEventListener('click', function () {
      Store.logout();
      window.location.href = 'admin-login.html';
    });

    // Notifications Dropdown
    var btnNotif = document.getElementById('btnNotif');
    var notifDropdown = document.getElementById('notifDropdown');
    btnNotif.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = notifDropdown.classList.toggle('open');
      btnNotif.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    document.addEventListener('click', function (e) {
      if (!notifDropdown.contains(e.target) && e.target !== btnNotif) {
        notifDropdown.classList.remove('open');
        btnNotif.setAttribute('aria-expanded', 'false');
      }
    });

    document.getElementById('btnMarkAllNotif').addEventListener('click', function () {
      var db = Store.getDB();
      (db.notifications || []).forEach(function (n) {
        if (n.userId === currentUser.id || n.userId === 'admin') {
          n.read = true;
        }
      });
      Store.saveDB(db);
      renderNotifications();
    });

    // Sidebar Navigation
    document.querySelectorAll('.sidebar-link').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-section');
        currentSection = target;

        document.querySelectorAll('.sidebar-link').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        document.querySelectorAll('.dashboard-section').forEach(function (sec) {
          sec.style.display = sec.id === 'section-' + target ? 'block' : 'none';
        });
        renderActiveSection();
      });
    });

    // Modal Close Buttons
    document.querySelectorAll('.modal-close').forEach(function (btn) {
      btn.addEventListener('click', function () {
        closeModal(btn.getAttribute('data-modal'));
      });
    });

    document.querySelectorAll('.modal-backdrop').forEach(function (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) {
          backdrop.classList.remove('open');
        }
      });
    });

    // Profit Calculator Live Inputs
    ['calcPrice', 'calcStudents', 'calcTeacherPct', 'calcFixedExp'].forEach(function (id) {
      document.getElementById(id).addEventListener('input', updateProfitCalculator);
    });

    // Finance: Save Teacher Payout Override
    document.getElementById('teacherPayoutsBody').addEventListener('click', function (e) {
      var btn = e.target.closest('.btn-save-payout');
      if (!btn) return;
      var tchId = btn.getAttribute('data-teacher-id');
      var input = document.querySelector('.payout-override-input[data-teacher-id="' + tchId + '"]');
      var db = Store.getDB();
      var tch = (db.users || []).find(function (u) { return u.id === tchId; });
      if (!tch) return;
      tch.payoutOverride = input.value.trim() === '' ? null : Number(input.value);
      Store.saveDB(db);
      Store.logActivity(currentUser.name, 'admin', 'تم تحديث مستحقات المعلم ' + tch.name);
      Store.showToast(getLang() === 'en' ? 'Teacher payout updated' : 'تم حفظ تعديل مستحقات المعلم', 'success');
      renderFinance();
    });

    // Finance: Add Expense
    document.getElementById('expenseForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var db = Store.getDB();
      var title = document.getElementById('expTitle').value.trim();
      var category = document.getElementById('expCategory').value;
      var amount = Number(document.getElementById('expAmount').value);
      var date = document.getElementById('expDate').value;

      db.expenses = db.expenses || [];
      db.expenses.unshift({
        id: 'exp-' + Date.now(),
        title: title,
        category: category,
        amount: amount,
        date: new Date(date).toISOString()
      });
      Store.saveDB(db);
      Store.logActivity(currentUser.name, 'admin', 'تمت إضافة مصروف تشغيلي: ' + title);
      Store.showToast(getLang() === 'en' ? 'Expense added' : 'تمت إضافة المصروف بنجاح', 'success');
      e.target.reset();
      document.getElementById('expDate').valueAsDate = new Date();
      renderFinance();
    });

    // Finance: Delete Expense
    document.getElementById('expensesTableBody').addEventListener('click', function (e) {
      var btn = e.target.closest('.btn-delete-expense');
      if (!btn) return;
      var id = btn.getAttribute('data-id');
      var db = Store.getDB();
      db.expenses = (db.expenses || []).filter(function (exp) { return exp.id !== id; });
      Store.saveDB(db);
      Store.logActivity(currentUser.name, 'admin', 'تم حذف مصروف تشغيلي');
      Store.showToast(getLang() === 'en' ? 'Expense deleted' : 'تم حذف المصروف', 'info');
      renderFinance();
    });

    // Export CSV & JSON Backup
    document.getElementById('btnExportStudents').addEventListener('click', function () {
      var db = Store.getDB();
      var students = (db.users || []).filter(function (u) { return u.role === 'student'; });
      downloadCSV('languena-students.csv', ['ID', 'Name', 'Email', 'Phone', 'Level', 'Status'], students.map(function (s) {
        return [s.id, s.name, s.email, s.phone || '', s.level || '', s.status];
      }));
    });

    document.getElementById('btnExportPayments').addEventListener('click', function () {
      var db = Store.getDB();
      downloadCSV('languena-payments.csv', ['ID', 'StudentID', 'CourseID', 'Amount', 'Method', 'Reference', 'Status', 'Date'], (db.payments || []).map(function (p) {
        return [p.id, p.studentId, p.courseId, p.amount, p.method, p.reference || '', p.status, p.createdAt];
      }));
    });

    document.getElementById('btnExportExpenses').addEventListener('click', function () {
      var db = Store.getDB();
      downloadCSV('languena-expenses.csv', ['ID', 'Title', 'Category', 'Amount', 'Date'], (db.expenses || []).map(function (exp) {
        return [exp.id, exp.title, exp.category, exp.amount, exp.date];
      }));
    });

    document.getElementById('btnDownloadBackup').addEventListener('click', function () {
      var db = Store.getDB();
      var blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'languena-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      Store.showToast(getLang() === 'en' ? 'Backup downloaded' : 'تم تحميل النسخة الاحتياطية', 'success');
    });

    var restoreInput = document.getElementById('restoreBackupInput');
    document.getElementById('btnRestoreBackup').addEventListener('click', function () {
      restoreInput.click();
    });

    restoreInput.addEventListener('change', function (e) {
      var file = e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        try {
          var parsed = JSON.parse(ev.target.result);
          if (!parsed || !Array.isArray(parsed.users) || !Array.isArray(parsed.courses)) {
            throw new Error('Invalid schema');
          }
          Store.saveDB(parsed);
          Store.logActivity(currentUser.name, 'admin', 'تمت استعادة نسخة احتياطية كاملة للمنصة');
          Store.showToast(getLang() === 'en' ? 'Backup restored successfully' : 'تمت استعادة النسخة الاحتياطية بنجاح', 'success');
          renderActiveSection();
        } catch (err) {
          Store.showToast(getLang() === 'en' ? 'Invalid backup file' : 'ملف النسخة الاحتياطية غير صالح', 'danger');
        }
        restoreInput.value = '';
      };
      reader.readAsText(file);
    });

    // Payment Filter Tabs
    document.getElementById('paymentFilterTabs').addEventListener('click', function (e) {
      var btn = e.target.closest('.tab-btn');
      if (!btn) return;
      paymentFilter = btn.getAttribute('data-filter');
      document.querySelectorAll('#paymentFilterTabs .tab-btn').forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      renderPaymentsAndCoupons();
    });

    // Payments Table Actions
    document.getElementById('paymentsTableBody').addEventListener('click', function (e) {
      var previewBtn = e.target.closest('.btn-preview-pay');
      var approveBtn = e.target.closest('.btn-approve-pay');
      var rejectBtn = e.target.closest('.btn-reject-pay');
      var db = Store.getDB();

      if (previewBtn) {
        var p = (db.payments || []).find(function (x) { return x.id === previewBtn.getAttribute('data-id'); });
        if (!p) return;
        var stu = (db.users || []).find(function (u) { return u.id === p.studentId; });
        var crs = (db.courses || []).find(function (c) { return c.id === p.courseId; });
        document.getElementById('receiptModalBody').innerHTML =
          '<div class="receipt-detail-row"><span>' + escapeHtml(t('colStudent')) + '</span><strong>' + escapeHtml(stu ? stu.name : p.studentId) + '</strong></div>' +
          '<div class="receipt-detail-row"><span>' + escapeHtml(t('colCourse')) + '</span><strong>' + escapeHtml(crs ? crs.title : p.courseId) + '</strong></div>' +
          '<div class="receipt-detail-row"><span>' + escapeHtml(t('colAmount')) + '</span><strong>' + escapeHtml(formatCurrency(p.amount)) + '</strong></div>' +
          '<div class="receipt-detail-row"><span>' + escapeHtml(t('colMethod')) + '</span><strong>' + escapeHtml(p.method === 'instapay' ? 'InstaPay' : 'Vodafone Cash') + '</strong></div>' +
          '<div class="receipt-detail-row"><span>' + escapeHtml(t('colSenderRef')) + '</span><code>' + escapeHtml(p.reference || '—') + '</code></div>' +
          '<div class="receipt-detail-row"><span>' + escapeHtml(t('colDateTime')) + '</span><span>' + escapeHtml(formatDateTime(p.createdAt)) + '</span></div>' +
          (p.reason ? '<div class="receipt-detail-row"><span>' + escapeHtml(t('rejectReasonLabel')) + '</span><span style="color:var(--danger);">' + escapeHtml(p.reason) + '</span></div>' : '');
        openModal('receiptModal');
      }

      if (approveBtn) {
        var pay = (db.payments || []).find(function (x) { return x.id === approveBtn.getAttribute('data-id'); });
        if (!pay) return;
        pay.status = 'approved';

        var existingEnr = (db.enrollments || []).find(function (en) {
          return en.studentId === pay.studentId && en.courseId === pay.courseId;
        });
        var expDate = new Date();
        expDate.setDate(expDate.getDate() + 30);

        if (existingEnr) {
          existingEnr.status = 'active';
          existingEnr.expiresAt = expDate.toISOString();
        } else {
          db.enrollments = db.enrollments || [];
          db.enrollments.push({
            id: 'enr-' + Date.now(),
            studentId: pay.studentId,
            courseId: pay.courseId,
            progress: 0,
            status: 'active',
            enrolledAt: new Date().toISOString(),
            expiresAt: expDate.toISOString(),
            whatsappOpened: false
          });
        }

        var crsObj = (db.courses || []).find(function (c) { return c.id === pay.courseId; });
        addNotification(db, pay.studentId, 'تم قبول دفعتك وتفعيل اشتراكك في ' + (crsObj ? crsObj.title : pay.courseId));
        Store.saveDB(db);
        Store.logActivity(currentUser.name, 'admin', 'تم قبول طلب الدفع ' + (pay.reference || pay.id));
        Store.showToast(getLang() === 'en' ? 'Payment approved & enrollment activated' : 'تم قبول الدفع وتفعيل الاشتراك', 'success');
        renderPaymentsAndCoupons();
      }

      if (rejectBtn) {
        document.getElementById('rejectPaymentId').value = rejectBtn.getAttribute('data-id');
        document.getElementById('rejectReasonInput').value = '';
        openModal('rejectPaymentModal');
      }
    });

    // Reject Payment Submit
    document.getElementById('rejectPaymentForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var payId = document.getElementById('rejectPaymentId').value;
      var reason = document.getElementById('rejectReasonInput').value.trim();
      var db = Store.getDB();
      var pay = (db.payments || []).find(function (x) { return x.id === payId; });
      if (!pay) return;
      pay.status = 'rejected';
      pay.reason = reason;
      addNotification(db, pay.studentId, 'تم رفض طلب الدفع: ' + reason);
      Store.saveDB(db);
      Store.logActivity(currentUser.name, 'admin', 'تم رفض طلب الدفع ' + (pay.reference || pay.id));
      closeModal('rejectPaymentModal');
      Store.showToast(getLang() === 'en' ? 'Payment rejected' : 'تم رفض طلب الدفع', 'warning');
      renderPaymentsAndCoupons();
    });

    // Coupons Form & Actions
    document.getElementById('couponForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var db = Store.getDB();
      var code = document.getElementById('cpnCode').value.trim().toUpperCase();
      var type = document.getElementById('cpnType').value;
      var value = Number(document.getElementById('cpnValue').value);
      var active = document.getElementById('cpnActive').checked;

      db.coupons = db.coupons || [];
      db.coupons.unshift({
        id: 'cpn-' + Date.now(),
        code: code,
        type: type,
        value: value,
        active: active,
        usageCount: 0
      });
      Store.saveDB(db);
      Store.logActivity(currentUser.name, 'admin', 'تم إنشاء كوبون خصم: ' + code);
      Store.showToast(getLang() === 'en' ? 'Coupon created' : 'تم إنشاء الكوبون', 'success');
      e.target.reset();
      document.getElementById('cpnActive').checked = true;
      renderPaymentsAndCoupons();
    });

    document.getElementById('couponsTableBody').addEventListener('click', function (e) {
      var toggleBtn = e.target.closest('.btn-toggle-coupon');
      var delBtn = e.target.closest('.btn-delete-coupon');
      var db = Store.getDB();

      if (toggleBtn) {
        var cpn = (db.coupons || []).find(function (c) { return c.id === toggleBtn.getAttribute('data-id'); });
        if (cpn) {
          cpn.active = !cpn.active;
          Store.saveDB(db);
          renderPaymentsAndCoupons();
        }
      }

      if (delBtn) {
        var id = delBtn.getAttribute('data-id');
        db.coupons = (db.coupons || []).filter(function (c) { return c.id !== id; });
        Store.saveDB(db);
        Store.logActivity(currentUser.name, 'admin', 'تم حذف كوبون خصم');
        renderPaymentsAndCoupons();
      }
    });

    // Free Grant Form
    document.getElementById('grantForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var studentId = document.getElementById('grantStudentSelect').value;
      var courseId = document.getElementById('grantCourseSelect').value;
      var db = Store.getDB();

      var expDate = new Date();
      expDate.setDate(expDate.getDate() + 30);

      var existing = (db.enrollments || []).find(function (en) {
        return en.studentId === studentId && en.courseId === courseId;
      });
      if (existing) {
        existing.status = 'active';
        existing.expiresAt = expDate.toISOString();
        existing.isGrant = true;
      } else {
        db.enrollments = db.enrollments || [];
        db.enrollments.push({
          id: 'enr-grant-' + Date.now(),
          studentId: studentId,
          courseId: courseId,
          progress: 0,
          status: 'active',
          isGrant: true,
          enrolledAt: new Date().toISOString(),
          expiresAt: expDate.toISOString(),
          whatsappOpened: false
        });
      }

      var stu = (db.users || []).find(function (u) { return u.id === studentId; });
      var crs = (db.courses || []).find(function (c) { return c.id === courseId; });
      addNotification(db, studentId, 'تم تفعيل منحة مجانية لك في كورس ' + (crs ? crs.title : courseId));
      Store.saveDB(db);
      Store.logActivity(currentUser.name, 'admin', 'تم تفعيل منحة مجانية للطالب ' + (stu ? stu.name : studentId));
      Store.showToast(getLang() === 'en' ? 'Free grant activated' : 'تم تفعيل المنحة المجانية بنجاح', 'success');
    });

    // Pending Teachers Actions
    document.getElementById('pendingTeachersContainer').addEventListener('click', function (e) {
      var approveBtn = e.target.closest('.btn-approve-teacher');
      var rejectBtn = e.target.closest('.btn-reject-teacher');
      if (!approveBtn && !rejectBtn) return;

      var id = (approveBtn || rejectBtn).getAttribute('data-id');
      var db = Store.getDB();
      var tch = (db.users || []).find(function (u) { return u.id === id; });
      if (!tch) return;

      tch.status = approveBtn ? 'approved' : 'rejected';
      addNotification(db, tch.id, approveBtn ? 'تم اعتماد حسابك كمعلم في منصة Languena.' : 'تم رفض طلب الانضمام كمعلم.');
      Store.saveDB(db);
      Store.logActivity(currentUser.name, 'admin', (approveBtn ? 'تم اعتماد المعلم ' : 'تم رفض المعلم ') + tch.name);
      Store.showToast(approveBtn ? (getLang() === 'en' ? 'Teacher approved' : 'تم اعتماد المعلم') : (getLang() === 'en' ? 'Teacher rejected' : 'تم رفض المعلم'), approveBtn ? 'success' : 'warning');
      renderStaff();
    });

    // Add/Edit Teacher Modal
    document.getElementById('btnAddTeacher').addEventListener('click', function () {
      document.getElementById('teacherEditId').value = '';
      document.getElementById('teacherForm').reset();
      document.getElementById('tchPayoutValue').value = '40';
      document.getElementById('tchStatus').value = 'approved';
      openModal('teacherModal');
    });

    document.getElementById('teachersTableBody').addEventListener('click', function (e) {
      var editBtn = e.target.closest('.btn-edit-teacher');
      var delBtn = e.target.closest('.btn-delete-user');
      var db = Store.getDB();

      if (editBtn) {
        var tch = (db.users || []).find(function (u) { return u.id === editBtn.getAttribute('data-id'); });
        if (!tch) return;
        document.getElementById('teacherEditId').value = tch.id;
        document.getElementById('tchName').value = tch.name || '';
        document.getElementById('tchEmail').value = tch.email || '';
        document.getElementById('tchPassword').value = tch.password || '';
        document.getElementById('tchPhone').value = tch.phone || '';
        document.getElementById('tchSpecialty').value = tch.specialty || '';
        var model = tch.payoutModel || { type: 'percentage', value: 40 };
        document.getElementById('tchPayoutType').value = model.type;
        document.getElementById('tchPayoutValue').value = model.value;
        document.getElementById('tchStatus').value = tch.status || 'approved';
        openModal('teacherModal');
      }

      if (delBtn) {
        var id = delBtn.getAttribute('data-id');
        db.users = (db.users || []).filter(function (u) { return u.id !== id; });
        Store.saveDB(db);
        Store.logActivity(currentUser.name, 'admin', 'تم حذف حساب معلم');
        renderStaff();
      }
    });

    document.getElementById('teacherForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var editId = document.getElementById('teacherEditId').value;
      var db = Store.getDB();
      var payload = {
        name: document.getElementById('tchName').value.trim(),
        email: document.getElementById('tchEmail').value.trim(),
        password: document.getElementById('tchPassword').value,
        phone: document.getElementById('tchPhone').value.trim(),
        specialty: document.getElementById('tchSpecialty').value.trim(),
        payoutModel: {
          type: document.getElementById('tchPayoutType').value,
          value: Number(document.getElementById('tchPayoutValue').value) || 0
        },
        status: document.getElementById('tchStatus').value
      };

      if (editId) {
        var tch = (db.users || []).find(function (u) { return u.id === editId; });
        if (tch) Object.assign(tch, payload);
        Store.logActivity(currentUser.name, 'admin', 'تم تعديل بيانات المعلم ' + payload.name);
      } else {
        db.users.push(Object.assign({
          id: 'u-tch-' + Date.now(),
          role: 'teacher',
          avatar: '../assets/images/ofr-avatar-r-84a998b1.png',
          createdAt: new Date().toISOString()
        }, payload));
        Store.logActivity(currentUser.name, 'admin', 'تمت إضافة معلم جديد: ' + payload.name);
      }

      Store.saveDB(db);
      closeModal('teacherModal');
      Store.showToast(getLang() === 'en' ? 'Teacher saved' : 'تم حفظ بيانات المعلم', 'success');
      renderStaff();
    });

    // Add/Edit Supervisor Modal
    document.getElementById('btnAddSupervisor').addEventListener('click', function () {
      document.getElementById('supervisorEditId').value = '';
      document.getElementById('supervisorForm').reset();
      ['permPayments', 'permStudents', 'permGroups', 'permTickets'].forEach(function (id) {
        document.getElementById(id).checked = true;
      });
      openModal('supervisorModal');
    });

    document.getElementById('supervisorsTableBody').addEventListener('click', function (e) {
      var editBtn = e.target.closest('.btn-edit-supervisor');
      var delBtn = e.target.closest('.btn-delete-user');
      var db = Store.getDB();

      if (editBtn) {
        var sup = (db.users || []).find(function (u) { return u.id === editBtn.getAttribute('data-id'); });
        if (!sup) return;
        document.getElementById('supervisorEditId').value = sup.id;
        document.getElementById('supName').value = sup.name || '';
        document.getElementById('supEmail').value = sup.email || '';
        document.getElementById('supPassword').value = sup.password || '';
        var perms = sup.permissions || {};
        document.getElementById('permPayments').checked = Boolean(perms.payments);
        document.getElementById('permStudents').checked = Boolean(perms.students);
        document.getElementById('permGroups').checked = Boolean(perms.groups);
        document.getElementById('permTickets').checked = Boolean(perms.tickets);
        openModal('supervisorModal');
      }

      if (delBtn) {
        var id = delBtn.getAttribute('data-id');
        db.users = (db.users || []).filter(function (u) { return u.id !== id; });
        Store.saveDB(db);
        Store.logActivity(currentUser.name, 'admin', 'تم حذف حساب مشرف');
        renderStaff();
      }
    });

    document.getElementById('supervisorForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var editId = document.getElementById('supervisorEditId').value;
      var db = Store.getDB();
      var payload = {
        name: document.getElementById('supName').value.trim(),
        email: document.getElementById('supEmail').value.trim(),
        password: document.getElementById('supPassword').value,
        permissions: {
          payments: document.getElementById('permPayments').checked,
          students: document.getElementById('permStudents').checked,
          groups: document.getElementById('permGroups').checked,
          tickets: document.getElementById('permTickets').checked
        }
      };

      if (editId) {
        var sup = (db.users || []).find(function (u) { return u.id === editId; });
        if (sup) Object.assign(sup, payload);
        Store.logActivity(currentUser.name, 'admin', 'تم تعديل صلاحيات المشرف ' + payload.name);
      } else {
        db.users.push(Object.assign({
          id: 'u-sup-' + Date.now(),
          role: 'supervisor',
          status: 'active',
          avatar: '../assets/images/ofr-avatar-n-589645d6.png',
          createdAt: new Date().toISOString()
        }, payload));
        Store.logActivity(currentUser.name, 'admin', 'تمت إضافة مشرف جديد: ' + payload.name);
      }

      Store.saveDB(db);
      closeModal('supervisorModal');
      Store.showToast(getLang() === 'en' ? 'Supervisor saved' : 'تم حفظ بيانات المشرف', 'success');
      renderStaff();
    });

    // Pending Groups Approval
    document.getElementById('pendingGroupsContainer').addEventListener('click', function (e) {
      var approveBtn = e.target.closest('.btn-approve-group');
      var rejectBtn = e.target.closest('.btn-reject-group');
      if (!approveBtn && !rejectBtn) return;

      var id = (approveBtn || rejectBtn).getAttribute('data-id');
      var db = Store.getDB();
      var grp = (db.groups || []).find(function (g) { return g.id === id; });
      if (!grp) return;

      grp.status = approveBtn ? 'approved' : 'rejected';
      Store.saveDB(db);
      Store.logActivity(currentUser.name, 'admin', (approveBtn ? 'تم اعتماد المجموعة: ' : 'تم رفض المجموعة: ') + grp.name);
      Store.showToast(approveBtn ? (getLang() === 'en' ? 'Group approved' : 'تم اعتماد المجموعة') : (getLang() === 'en' ? 'Group rejected' : 'تم رفض المجموعة'), approveBtn ? 'success' : 'warning');
      renderStudentsAndGroups();
    });

    // Bulk Group Extension
    document.getElementById('bulkExtendForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var groupId = document.getElementById('bulkGroupSelect').value;
      var days = Number(document.getElementById('bulkExtendDays').value) || 30;
      if (!groupId) return;

      var db = Store.getDB();
      var grp = (db.groups || []).find(function (g) { return g.id === groupId; });
      if (!grp) return;

      var studentIds = grp.studentIds || [];
      var updatedCount = 0;

      (db.enrollments || []).forEach(function (enr) {
        if (studentIds.indexOf(enr.studentId) !== -1 && enr.status === 'active') {
          var baseDate = enr.expiresAt ? new Date(enr.expiresAt) : new Date();
          if (baseDate.getTime() < Date.now()) baseDate = new Date();
          baseDate.setDate(baseDate.getDate() + days);
          enr.expiresAt = baseDate.toISOString();
          updatedCount++;
        }
      });

      Store.saveDB(db);
      Store.logActivity(currentUser.name, 'admin', 'تم تمديد اشتراكات مجموعة ' + grp.name + ' لمدة ' + days + ' يوم (' + updatedCount + ' اشتراك)');
      Store.showToast(getLang() === 'en' ? 'Extended ' + updatedCount + ' subscriptions' : 'تم تمديد ' + updatedCount + ' اشتراك بنجاح', 'success');
    });

    // Courses & Pricing Save
    document.getElementById('coursesPricingBody').addEventListener('click', function (e) {
      var btn = e.target.closest('.btn-save-course');
      if (!btn) return;
      var id = btn.getAttribute('data-id');
      var db = Store.getDB();
      var crs = (db.courses || []).find(function (c) { return c.id === id; });
      if (!crs) return;

      crs.price = Number(document.querySelector('.crs-price-input[data-id="' + id + '"]').value) || 0;
      crs.billingType = document.querySelector('.crs-billing-input[data-id="' + id + '"]').value;
      crs.whatsappLink = document.querySelector('.crs-wa-input[data-id="' + id + '"]').value.trim();

      Store.saveDB(db);
      Store.logActivity(currentUser.name, 'admin', 'تم تحديث تسعير ورابط كورس: ' + crs.title);
      Store.showToast(getLang() === 'en' ? 'Course updated' : 'تم تحديث بيانات الكورس', 'success');
    });

    // Students Search & Actions
    document.getElementById('studentSearchInput').addEventListener('input', function (e) {
      studentSearchQuery = e.target.value.trim();
      renderStudentsAndGroups();
    });

    document.getElementById('btnAddStudent').addEventListener('click', function () {
      document.getElementById('studentEditId').value = '';
      document.getElementById('studentForm').reset();
      document.getElementById('stuLevel').value = 'A1';
      document.getElementById('stuStatus').value = 'active';
      openModal('studentModal');
    });

    document.getElementById('studentsTableBody').addEventListener('click', function (e) {
      var unlinkBtn = e.target.closest('.btn-unlink-device');
      var editBtn = e.target.closest('.btn-edit-student');
      var delBtn = e.target.closest('.btn-delete-user');
      var db = Store.getDB();

      if (unlinkBtn) {
        var stu = (db.users || []).find(function (u) { return u.id === unlinkBtn.getAttribute('data-id'); });
        if (!stu) return;
        stu.deviceLocked = false;
        stu.deviceName = '';
        Store.saveDB(db);
        Store.logActivity(currentUser.name, 'admin', 'تم فك ارتباط الجهاز للطالب ' + stu.name);
        Store.showToast(getLang() === 'en' ? 'Device unlinked' : 'تم فك ارتباط الجهاز', 'success');
        renderStudentsAndGroups();
      }

      if (editBtn) {
        var s = (db.users || []).find(function (u) { return u.id === editBtn.getAttribute('data-id'); });
        if (!s) return;
        document.getElementById('studentEditId').value = s.id;
        document.getElementById('stuName').value = s.name || '';
        document.getElementById('stuEmail').value = s.email || '';
        document.getElementById('stuPassword').value = s.password || '';
        document.getElementById('stuPhone').value = s.phone || '';
        document.getElementById('stuLevel').value = s.level || 'A1';
        document.getElementById('stuStatus').value = s.status || 'active';
        openModal('studentModal');
      }

      if (delBtn) {
        var id = delBtn.getAttribute('data-id');
        db.users = (db.users || []).filter(function (u) { return u.id !== id; });
        Store.saveDB(db);
        Store.logActivity(currentUser.name, 'admin', 'تم حذف حساب طالب');
        renderStudentsAndGroups();
      }
    });

    document.getElementById('studentForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var editId = document.getElementById('studentEditId').value;
      var db = Store.getDB();
      var payload = {
        name: document.getElementById('stuName').value.trim(),
        email: document.getElementById('stuEmail').value.trim(),
        password: document.getElementById('stuPassword').value,
        phone: document.getElementById('stuPhone').value.trim(),
        whatsapp: document.getElementById('stuPhone').value.trim(),
        level: document.getElementById('stuLevel').value,
        status: document.getElementById('stuStatus').value
      };

      if (editId) {
        var stu = (db.users || []).find(function (u) { return u.id === editId; });
        if (stu) Object.assign(stu, payload);
        Store.logActivity(currentUser.name, 'admin', 'تم تعديل بيانات الطالب ' + payload.name);
      } else {
        db.users.push(Object.assign({
          id: 'u-stu-' + Date.now(),
          role: 'student',
          avatar: '../assets/images/ofr-avatar-b-a7844a10.png',
          deviceLocked: false,
          deviceName: '',
          lastActiveAt: new Date().toISOString(),
          createdAt: new Date().toISOString()
        }, payload));
        Store.logActivity(currentUser.name, 'admin', 'تمت إضافة طالب جديد: ' + payload.name);
      }

      Store.saveDB(db);
      closeModal('studentModal');
      Store.showToast(getLang() === 'en' ? 'Student saved' : 'تم حفظ بيانات الطالب', 'success');
      renderStudentsAndGroups();
    });

    // Support Tickets Actions
    document.getElementById('ticketsContainer').addEventListener('click', function (e) {
      var replyBtn = e.target.closest('.btn-reply-ticket');
      var closeBtn = e.target.closest('.btn-close-ticket');
      var db = Store.getDB();

      if (replyBtn) {
        var tk = (db.tickets || []).find(function (x) { return x.id === replyBtn.getAttribute('data-id'); });
        if (!tk) return;
        document.getElementById('ticketReplyId').value = tk.id;
        document.getElementById('ticketReplySubject').textContent = tk.subject;
        document.getElementById('ticketReplyText').value = tk.reply || '';
        openModal('ticketReplyModal');
      }

      if (closeBtn) {
        var tkt = (db.tickets || []).find(function (x) { return x.id === closeBtn.getAttribute('data-id'); });
        if (!tkt) return;
        tkt.status = 'closed';
        Store.saveDB(db);
        Store.logActivity(currentUser.name, 'admin', 'تم إغلاق تذكرة دعم فني: ' + tkt.subject);
        renderSupportAndMessages();
      }
    });

    document.getElementById('ticketReplyForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var id = document.getElementById('ticketReplyId').value;
      var reply = document.getElementById('ticketReplyText').value.trim();
      var db = Store.getDB();
      var tk = (db.tickets || []).find(function (x) { return x.id === id; });
      if (!tk) return;
      tk.reply = reply;
      tk.status = 'closed';
      addNotification(db, tk.userId, 'تم الرد على تذكرتك (' + tk.subject + '): ' + reply);
      Store.saveDB(db);
      Store.logActivity(currentUser.name, 'admin', 'تم الرد وإغلاق التذكرة: ' + tk.subject);
      closeModal('ticketReplyModal');
      Store.showToast(getLang() === 'en' ? 'Reply sent & ticket closed' : 'تم إرسال الرد وإغلاق التذكرة', 'success');
      renderSupportAndMessages();
    });

    // Internal Messages Form
    document.getElementById('internalMsgForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var toId = document.getElementById('msgRecipientSelect').value;
      var text = document.getElementById('msgTextInput').value.trim();
      if (!toId || !text) return;

      var db = Store.getDB();
      db.internalMessages = db.internalMessages || [];
      db.internalMessages.push({
        id: 'msg-' + Date.now(),
        fromId: currentUser.id,
        toId: toId,
        text: text,
        createdAt: new Date().toISOString()
      });
      addNotification(db, toId, 'رسالة داخلية جديدة من ' + currentUser.name);
      Store.saveDB(db);
      document.getElementById('msgTextInput').value = '';
      Store.showToast(getLang() === 'en' ? 'Message sent' : 'تم إرسال الرسالة', 'success');
      renderSupportAndMessages();
    });

    // Platform Settings Form
    document.getElementById('settingsForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var db = Store.getDB();
      db.settings = {
        academyName: document.getElementById('setAcademyName').value.trim(),
        vodafoneCash: document.getElementById('setVodafoneCash').value.trim(),
        instaPay: document.getElementById('setInstaPay').value.trim(),
        inactivityDays: Number(document.getElementById('setInactivityDays').value) || 7,
        maintenanceMode: document.getElementById('setMaintenanceMode').checked
      };
      Store.saveDB(db);
      Store.logActivity(currentUser.name, 'admin', 'تم تحديث إعدادات المنصة');
      Store.showToast(getLang() === 'en' ? 'Settings saved' : 'تم حفظ إعدادات المنصة', 'success');
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  function init() {
    var avatarEl = document.getElementById('adminAvatar');
    if (avatarEl) {
      avatarEl.src = currentUser.avatar || '../assets/images/ofr-avatar-m-c4250c78.png';
    }
    var expDateEl = document.getElementById('expDate');
    if (expDateEl) {
      expDateEl.valueAsDate = new Date();
    }

    applyLanguage();
    bindEvents();
    renderActiveSection();
  }

  init();
})();
