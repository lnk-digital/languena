/* ==========================================================================
   Languena Language Academy — Supervisor Dashboard Logic
   Pure Vanilla JS | Extends LanguenaStore
   ========================================================================== */

(function () {
  'use strict';

  const Store = window.LanguenaStore;
  if (!Store) return;

  // 1. Auth Guard
  const sessionUser = Store.getCurrentUser();
  if (!sessionUser || sessionUser.role !== 'supervisor') {
    window.location.replace('admin-login.html');
    return;
  }

  let currentUser = sessionUser;
  let activeSection = '';
  let defaultSection = 'payments';
  let paymentFilter = 'pending';
  let ticketFilter = 'open';
  let messageRoleFilter = 'all';

  const FALLBACK_AVATAR = '../assets/images/ofr-avatar-n-589645d6.png';
  const FALLBACK_STU_AVATAR = '../assets/images/ofr-avatar-b-a7844a10.png';

  // 2. Bilingual Dictionary (AR / EN)
  const I18N = {
    ar: {
      pageTitle: 'لوحة المشرف — أكاديمية Languena للغات',
      navTitle: 'Languena — المشرف',
      themeToggle: 'المظهر',
      fontToggle: 'الخط',
      notifications: 'الإشعارات',
      logout: 'تسجيل الخروج',
      navPayments: 'المدفوعات والاشتراكات',
      navStudents: 'الطلاب',
      navGroups: 'المجموعات والمحتوى',
      navTickets: 'تذاكر الدعم الفني',
      navReports: 'المتابعة والتقارير',
      navMessages: 'التواصل الداخلي',
      welcomeSub: 'متابعة العمليات اليومية والطلاب والمجموعات',
      supervisorBadge: 'مشرف العمليات',
      statPendingPayments: 'طلبات معلقة',
      statOpenTickets: 'تذاكر مفتوحة',
      statInactiveStudents: 'طلاب منقطعين',
      statActiveSubs: 'اشتراكات نشطة',
      paymentsHeading: 'مراجعة المدفوعات',
      filterPending: 'قيد الانتظار',
      filterApproved: 'مقبول',
      filterRejected: 'مرفوض',
      filterAll: 'الكل',
      colStudent: 'الطالب',
      colCourse: 'الكورس',
      colAmount: 'المبلغ',
      colMethod: 'طريقة الدفع',
      colSenderRef: 'رقم المرسل / المرجع',
      colCoupon: 'الكوبون',
      colStatus: 'الحالة',
      colActions: 'الإجراءات',
      subsHeading: 'الاشتراكات النشطة والمجموعات',
      colGroup: 'المجموعة',
      colExpires: 'تاريخ الانتهاء',
      studentsHeading: 'إدارة الطلاب',
      phSearchStudents: 'بحث بالاسم، البريد، أو الهاتف...',
      addStudentBtn: 'إضافة طالب',
      editStudentTitle: 'تعديل بيانات الطالب',
      colEmail: 'البريد الإلكتروني',
      colPhone: 'الهاتف / واتساب',
      colLevel: 'المستوى',
      colDevice: 'الجهاز المرتبط',
      groupsHeading: 'المجموعات الدراسية',
      createGroupBtn: 'إنشاء مجموعة جديدة',
      coursesContentHeading: 'الكورسات وروابط المجموعات والمحاضرات',
      ticketsHeading: 'تذاكر الدعم الفني',
      ticketOpen: 'مفتوحة',
      ticketInProgress: 'قيد المعالجة',
      ticketClosed: 'مغلقة',
      reportsHeading: 'المتابعة والتقارير',
      repNewStudents: 'طلاب جدد (آخر 7 أيام)',
      repApprovedPayments: 'مدفوعات مقبولة / معلقة',
      repTeacherChanges: 'تحديثات المعلمين للطلاب',
      repResolvedTickets: 'تذاكر تم حلها',
      inactiveAlertTitle: 'الطلاب المنقطعون',
      stalledGroupsTitle: 'المجموعات المتوقفة',
      recentActivityTitle: 'سجل النشاط الأخير',
      messagesHeading: 'التواصل الداخلي',
      roleAdmin: 'الإدارة',
      roleTeachers: 'المعلمون',
      labelRecipient: 'المستلم',
      labelMessage: 'نص الرسالة',
      phMessage: 'اكتب رسالتك هنا...',
      sendMsgBtn: 'إرسال',
      receiptModalTitle: 'تفاصيل إيصال الدفع',
      closeBtn: 'إغلاق',
      rejectModalTitle: 'رفض طلب الدفع',
      labelRejectReason: 'سبب الرفض',
      phRejectReason: 'اكتب سبب الرفض ليظهر للطالب...',
      cancelBtn: 'إلغاء',
      confirmRejectBtn: 'تأكيد الرفض',
      transferModalTitle: 'نقل الطالب إلى مجموعة أخرى',
      labelNewGroup: 'المجموعة الجديدة',
      saveBtn: 'حفظ',
      labelName: 'الاسم',
      labelPhone: 'رقم الهاتف',
      labelWhatsapp: 'رقم الواتساب',
      labelPassword: 'كلمة المرور',
      statusActive: 'نشط',
      statusSuspended: 'موقوف',
      statusCancelled: 'ملغي',
      statusExpired: 'منتهي',
      deleteStudentTitle: 'تأكيد حذف الطالب',
      deleteBtn: 'حذف',
      labelGroupName: 'اسم المجموعة',
      phGroupName: 'مثال: المستوى B1 — مجموعة 3',
      labelTeacher: 'المعلم',
      labelSchedule: 'المواعيد',
      phSchedule: 'مثال: السبت والثلاثاء — 8:00 م',
      lecturesModalTitle: 'إدارة محاضرات الكورس',
      addLectureHeading: 'إضافة محاضرة جديدة',
      labelLecTitle: 'عنوان المحاضرة',
      labelDuration: 'المدة',
      labelScheduleDate: 'تاريخ الجدولة',
      labelPdfUrl: 'رابط الملف (PDF)',
      addBtn: 'إضافة',
      viewReceipt: 'عرض الإيصال',
      approveBtn: 'قبول',
      rejectBtn: 'رفض',
      cancelSubBtn: 'إلغاء الاشتراك',
      reactivateSubBtn: 'إعادة تفعيل',
      transferGroupBtn: 'نقل لمجموعة',
      editBtn: 'تعديل',
      unlinkDeviceBtn: 'فك الجهاز',
      unlinkedDevice: 'غير مقيد',
      claimTicketBtn: 'استلام التذكرة',
      claimedBy: 'مستلمة بواسطة:',
      sendReplyBtn: 'إرسال الرد',
      sendAndCloseBtn: 'إرسال وإغلاق التذكرة',
      phTicketReply: 'اكتب ردك للطالب...',
      noPayments: 'لا توجد مدفوعات مطابقة للتصفية الحالية.',
      noEnrollments: 'لا توجد اشتراكات مسجلة.',
      noStudents: 'لا يوجد طلاب مطابقون للبحث.',
      noGroups: 'لا توجد مجموعات مسجلة.',
      noTickets: 'لا توجد تذاكر في هذا التصنيف.',
      noInactive: 'لا يوجد طلاب منقطعون حالياً.',
      noStalled: 'جميع الكورسات والمجموعات محدثة.',
      noActivity: 'لا يوجد نشاط مسجل بعد.',
      noMessages: 'لا توجد رسائل بعد.',
      noNotifs: 'لا توجد إشعارات جديدة.',
      noLectures: 'لا توجد محاضرات مسجلة لهذا الكورس.',
      vodafoneCash: 'فودافون كاش',
      instaPay: 'إنستا باي',
      egp: 'ج.م',
      daysInactive: 'يوم انقطاع',
      contactWhatsapp: 'تواصل واتساب',
      saveLinkBtn: 'حفظ الرابط',
      manageLecturesBtn: 'إدارة المحاضرات',
      whatsappLinkLabel: 'رابط جروب الواتساب / التيليجرام',
      lecturesCountLabel: 'محاضرة',
      studentsCountLabel: 'طالب',
      unassignedGroup: 'غير معين',
      toastApproved: 'تم قبول الدفع وتفعيل اشتراك الطالب بنجاح.',
      toastRejected: 'تم رفض طلب الدفع وإشعار الطالب.',
      toastSubUpdated: 'تم تحديث حالة الاشتراك.',
      toastTransferred: 'تم نقل الطالب إلى المجموعة الجديدة.',
      toastStudentSaved: 'تم حفظ بيانات الطالب.',
      toastStudentDeleted: 'تم حذف الطالب.',
      toastDeviceUnlinked: 'تم فك ارتباط جهاز الطالب.',
      toastGroupCreated: 'تم إنشاء المجموعة بنجاح.',
      toastLinkSaved: 'تم تحديث رابط الجروب.',
      toastLectureAdded: 'تمت إضافة المحاضرة.',
      toastLectureDeleted: 'تم حذف المحاضرة.',
      toastTicketClaimed: 'تم استلام التذكرة بنجاح.',
      toastReplySent: 'تم إرسال الرد للطالب.',
      toastMsgSent: 'تم إرسال الرسالة.',
      toastNoPermission: 'ليس لديك صلاحية تنفيذ هذا الإجراء.',
      confirmDeleteMsg: 'هل أنت متأكد من حذف الطالب:',
      thresholdDays: 'أكثر من {n} أيام',
      stalledNoRecent: 'لا توجد محاضرات مجدولة حديثاً'
    },
    en: {
      pageTitle: 'Supervisor Dashboard — Languena Language Academy',
      navTitle: 'Languena — Supervisor',
      themeToggle: 'Theme',
      fontToggle: 'Font',
      notifications: 'Notifications',
      logout: 'Logout',
      navPayments: 'Payments & Subscriptions',
      navStudents: 'Students',
      navGroups: 'Groups & Content',
      navTickets: 'Support Tickets',
      navReports: 'Follow-up & Reports',
      navMessages: 'Internal Messages',
      welcomeSub: 'Daily operations, student follow-up, and groups control',
      supervisorBadge: 'Operations Supervisor',
      statPendingPayments: 'Pending Payments',
      statOpenTickets: 'Open Tickets',
      statInactiveStudents: 'Inactive Students',
      statActiveSubs: 'Active Subscriptions',
      paymentsHeading: 'Payment Verification',
      filterPending: 'Pending',
      filterApproved: 'Approved',
      filterRejected: 'Rejected',
      filterAll: 'All',
      colStudent: 'Student',
      colCourse: 'Course',
      colAmount: 'Amount',
      colMethod: 'Method',
      colSenderRef: 'Sender / Reference',
      colCoupon: 'Coupon',
      colStatus: 'Status',
      colActions: 'Actions',
      subsHeading: 'Active Subscriptions & Groups',
      colGroup: 'Group',
      colExpires: 'Expires At',
      studentsHeading: 'Students Management',
      phSearchStudents: 'Search by name, email, or phone...',
      addStudentBtn: 'Add Student',
      editStudentTitle: 'Edit Student',
      colEmail: 'Email',
      colPhone: 'Phone / WhatsApp',
      colLevel: 'Level',
      colDevice: 'Linked Device',
      groupsHeading: 'Study Groups',
      createGroupBtn: 'Create Group',
      coursesContentHeading: 'Courses, Group Links & Lectures',
      ticketsHeading: 'Support Tickets',
      ticketOpen: 'Open',
      ticketInProgress: 'In Progress',
      ticketClosed: 'Closed',
      reportsHeading: 'Follow-up & Reports',
      repNewStudents: 'New Students (Last 7 Days)',
      repApprovedPayments: 'Approved / Pending Payments',
      repTeacherChanges: 'Teacher Student-List Updates',
      repResolvedTickets: 'Resolved Tickets',
      inactiveAlertTitle: 'Inactive Students',
      stalledGroupsTitle: 'Stalled Groups / Courses',
      recentActivityTitle: 'Recent Activity Log',
      messagesHeading: 'Internal Messages',
      roleAdmin: 'Admin',
      roleTeachers: 'Teachers',
      labelRecipient: 'Recipient',
      labelMessage: 'Message',
      phMessage: 'Write your message here...',
      sendMsgBtn: 'Send',
      receiptModalTitle: 'Payment Receipt Details',
      closeBtn: 'Close',
      rejectModalTitle: 'Reject Payment Request',
      labelRejectReason: 'Rejection Reason',
      phRejectReason: 'Enter rejection reason for the student...',
      cancelBtn: 'Cancel',
      confirmRejectBtn: 'Confirm Rejection',
      transferModalTitle: 'Transfer Student to Another Group',
      labelNewGroup: 'New Group',
      saveBtn: 'Save',
      labelName: 'Name',
      labelPhone: 'Phone',
      labelWhatsapp: 'WhatsApp',
      labelPassword: 'Password',
      statusActive: 'Active',
      statusSuspended: 'Suspended',
      statusCancelled: 'Cancelled',
      statusExpired: 'Expired',
      deleteStudentTitle: 'Confirm Student Deletion',
      deleteBtn: 'Delete',
      labelGroupName: 'Group Name',
      phGroupName: 'e.g. Level B1 — Group 3',
      labelTeacher: 'Teacher',
      labelSchedule: 'Schedule',
      phSchedule: 'e.g. Sat & Tue — 8:00 PM',
      lecturesModalTitle: 'Manage Course Lectures',
      addLectureHeading: 'Add New Lecture',
      labelLecTitle: 'Lecture Title',
      labelDuration: 'Duration',
      labelScheduleDate: 'Scheduled Date',
      labelPdfUrl: 'PDF URL',
      addBtn: 'Add',
      viewReceipt: 'View Receipt',
      approveBtn: 'Approve',
      rejectBtn: 'Reject',
      cancelSubBtn: 'Cancel Sub',
      reactivateSubBtn: 'Reactivate',
      transferGroupBtn: 'Transfer Group',
      editBtn: 'Edit',
      unlinkDeviceBtn: 'Unlink Device',
      unlinkedDevice: 'Unlinked',
      claimTicketBtn: 'Claim Ticket',
      claimedBy: 'Claimed by:',
      sendReplyBtn: 'Send Reply',
      sendAndCloseBtn: 'Send & Close',
      phTicketReply: 'Write your reply to the student...',
      noPayments: 'No payments match the current filter.',
      noEnrollments: 'No enrollments found.',
      noStudents: 'No students match your search.',
      noGroups: 'No groups created yet.',
      noTickets: 'No tickets in this category.',
      noInactive: 'No inactive students right now.',
      noStalled: 'All courses and groups are up to date.',
      noActivity: 'No activity recorded yet.',
      noMessages: 'No messages yet.',
      noNotifs: 'No new notifications.',
      noLectures: 'No lectures found for this course.',
      vodafoneCash: 'Vodafone Cash',
      instaPay: 'InstaPay',
      egp: 'EGP',
      daysInactive: 'days inactive',
      contactWhatsapp: 'WhatsApp',
      saveLinkBtn: 'Save Link',
      manageLecturesBtn: 'Manage Lectures',
      whatsappLinkLabel: 'WhatsApp / Telegram Group Link',
      lecturesCountLabel: 'lectures',
      studentsCountLabel: 'students',
      unassignedGroup: 'Unassigned',
      toastApproved: 'Payment approved and student enrollment activated.',
      toastRejected: 'Payment rejected and student notified.',
      toastSubUpdated: 'Subscription status updated.',
      toastTransferred: 'Student transferred to the new group.',
      toastStudentSaved: 'Student record saved.',
      toastStudentDeleted: 'Student deleted.',
      toastDeviceUnlinked: 'Student device unlinked.',
      toastGroupCreated: 'Group created successfully.',
      toastLinkSaved: 'Group link updated.',
      toastLectureAdded: 'Lecture added.',
      toastLectureDeleted: 'Lecture deleted.',
      toastTicketClaimed: 'Ticket claimed successfully.',
      toastReplySent: 'Reply sent to student.',
      toastMsgSent: 'Message sent.',
      toastNoPermission: 'You do not have permission for this action.',
      confirmDeleteMsg: 'Are you sure you want to delete student:',
      thresholdDays: 'Over {n} days',
      stalledNoRecent: 'No recently scheduled lectures'
    }
  };

  function getLang() {
    return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'ar';
  }

  function t(key) {
    const lang = getLang();
    return (I18N[lang] && I18N[lang][key]) || (I18N.ar && I18N.ar[key]) || key;
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '—';
    return d.toLocaleDateString(getLang() === 'en' ? 'en-GB' : 'ar-EG', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  function daysAgo(iso) {
    if (!iso) return 999;
    const d = new Date(iso);
    if (isNaN(d.getTime())) return 999;
    return Math.max(0, Math.floor((Date.now() - d.getTime()) / (1000 * 60 * 60 * 24)));
  }

  function syncSupervisorProfile() {
    const db = Store.getDB();
    const fresh = (db.users || []).find(function (u) {
      return u.id === currentUser.id && u.role === 'supervisor';
    });
    if (fresh) {
      currentUser = fresh;
      Store.setCurrentUser(fresh);
    }
    return db;
  }

  function hasPermission(perm) {
    if (!perm) return true;
    const perms = currentUser.permissions || {};
    return perms[perm] !== false;
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('open');
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
  }

  // 3. Localization Application
  function applyLanguage() {
    const lang = getLang();
    document.title = t('pageTitle');
    const langLabel = document.getElementById('langLabel');
    if (langLabel) langLabel.textContent = lang === 'ar' ? 'EN' : 'AR';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    renderAll();
  }

  // 4. Permissions & Navigation
  function setupPermissionsAndDefaultSection() {
    const sidebarLinks = document.querySelectorAll('.sidebar-link[data-section]');
    let firstPermitted = '';

    sidebarLinks.forEach(function (btn) {
      const sec = btn.getAttribute('data-section');
      const perm = btn.getAttribute('data-perm');
      if (perm && !hasPermission(perm)) {
        btn.style.display = 'none';
      } else {
        btn.style.display = '';
        if (!firstPermitted) firstPermitted = sec;
      }
    });

    defaultSection = hasPermission('payments') ? 'payments' : (firstPermitted || 'reports');
    switchSection(defaultSection);
  }

  function switchSection(sectionId) {
    const link = document.querySelector('.sidebar-link[data-section="' + sectionId + '"]');
    const perm = link ? link.getAttribute('data-perm') : null;
    if (perm && !hasPermission(perm)) {
      Store.showToast(t('toastNoPermission'), 'danger');
      return;
    }

    activeSection = sectionId;

    document.querySelectorAll('.sidebar-link').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-section') === sectionId);
    });

    document.querySelectorAll('.dashboard-section').forEach(function (sec) {
      sec.style.display = sec.id === 'section-' + sectionId ? 'block' : 'none';
    });

    const banner = document.getElementById('supervisorWelcomeBanner');
    if (banner) {
      banner.style.display = sectionId === defaultSection ? 'block' : 'none';
    }

    renderActiveSection();
  }

  // 5. Welcome Banner & Notifications
  function renderWelcomeAndStats(db) {
    const lang = getLang();
    const avatarEl = document.getElementById('welcomeAvatar');
    if (avatarEl) {
      avatarEl.src = currentUser.avatar || FALLBACK_AVATAR;
    }

    const greetEl = document.getElementById('welcomeGreeting');
    if (greetEl) {
      greetEl.textContent = (lang === 'en' ? 'Welcome, ' : 'مرحباً، ') + currentUser.name;
    }

    const payments = db.payments || [];
    const tickets = db.tickets || [];
    const enrollments = db.enrollments || [];
    const inactivityDays = (db.settings && db.settings.inactivityDays) || 7;
    const students = (db.users || []).filter(function (u) { return u.role === 'student'; });

    const pendingCount = payments.filter(function (p) { return p.status === 'pending'; }).length;
    const openTicketsCount = tickets.filter(function (tk) { return tk.status === 'open'; }).length;
    const inactiveCount = students.filter(function (s) { return daysAgo(s.lastActiveAt) > inactivityDays; }).length;
    const activeSubsCount = enrollments.filter(function (e) { return e.status === 'active'; }).length;

    const setVal = function (id, val) {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val);
    };
    setVal('statPendingCount', pendingCount);
    setVal('statOpenTicketsCount', openTicketsCount);
    setVal('statInactiveCount', inactiveCount);
    setVal('statActiveSubsCount', activeSubsCount);
  }

  function renderNotifications(db) {
    const notifs = (db.notifications || []).filter(function (n) {
      return n.userId === currentUser.id || n.userId === 'all' || n.role === 'supervisor';
    });
    const unreadCount = notifs.filter(function (n) { return !n.read; }).length;
    const badge = document.getElementById('notifBadge');
    if (badge) {
      badge.textContent = String(unreadCount);
      badge.style.display = unreadCount > 0 ? 'inline-flex' : 'none';
    }

    const list = document.getElementById('notifList');
    if (!list) return;
    if (!notifs.length) {
      list.innerHTML = '<div class="empty-state" style="padding:16px;">' + escapeHtml(t('noNotifs')) + '</div>';
      return;
    }

    list.innerHTML = notifs.slice(0, 10).map(function (n) {
      return '<div class="notif-item ' + (n.read ? '' : 'unread') + '">' +
        '<div>' + escapeHtml(n.text) + '</div>' +
        '<div class="notif-time">' + escapeHtml(formatDate(n.createdAt)) + '</div>' +
      '</div>';
    }).join('');
  }

  // 6. Section 1: Payments & Subscriptions
  function getPaymentStatusBadge(status) {
    if (status === 'approved') return '<span class="badge badge-success">' + escapeHtml(t('filterApproved')) + '</span>';
    if (status === 'rejected') return '<span class="badge badge-danger">' + escapeHtml(t('filterRejected')) + '</span>';
    return '<span class="badge badge-warning">' + escapeHtml(t('filterPending')) + '</span>';
  }

  function getMethodLabel(method) {
    if (method === 'vodafone_cash') return t('vodafoneCash');
    if (method === 'instapay') return t('instaPay');
    return method || '—';
  }

  function renderPaymentsSection(db) {
    if (!hasPermission('payments')) return;

    const users = db.users || [];
    const courses = db.courses || [];
    const payments = (db.payments || []).filter(function (p) {
      return paymentFilter === 'all' ? true : p.status === paymentFilter;
    });

    const tbody = document.getElementById('paymentsTableBody');
    if (tbody) {
      if (!payments.length) {
        tbody.innerHTML = '<tr><td colspan="8"><div class="empty-state">' + escapeHtml(t('noPayments')) + '</div></td></tr>';
      } else {
        tbody.innerHTML = payments.map(function (p) {
          const stu = users.find(function (u) { return u.id === p.studentId; });
          const course = courses.find(function (c) { return c.id === p.courseId; });
          const senderRef = p.senderPhone ? p.senderPhone + (p.reference ? ' (' + p.reference + ')' : '') : (p.reference || '—');
          const actionBtns = p.status === 'pending'
            ? '<button type="button" class="btn btn-success btn-sm" data-action="approve-pay" data-id="' + escapeHtml(p.id) + '">' + escapeHtml(t('approveBtn')) + '</button>' +
              '<button type="button" class="btn btn-danger btn-sm" data-action="reject-pay" data-id="' + escapeHtml(p.id) + '">' + escapeHtml(t('rejectBtn')) + '</button>'
            : '';

          return '<tr>' +
            '<td><strong>' + escapeHtml(stu ? stu.name : p.studentId) + '</strong></td>' +
            '<td>' + escapeHtml(course ? course.title : p.courseId) + '</td>' +
            '<td><strong>' + escapeHtml(p.amount) + ' ' + escapeHtml(t('egp')) + '</strong></td>' +
            '<td>' + escapeHtml(getMethodLabel(p.method)) + '</td>' +
            '<td>' + escapeHtml(senderRef) + '</td>' +
            '<td>' + (p.couponCode ? '<span class="badge badge-primary">' + escapeHtml(p.couponCode) + '</span>' : '—') + '</td>' +
            '<td>' + getPaymentStatusBadge(p.status) + '</td>' +
            '<td><div class="table-actions">' +
              '<button type="button" class="btn btn-outline btn-sm" data-action="view-receipt" data-id="' + escapeHtml(p.id) + '">' + escapeHtml(t('viewReceipt')) + '</button>' +
              actionBtns +
            '</div></td>' +
          '</tr>';
        }).join('');
      }
    }

    // Active Subscriptions Table
    const enrollments = db.enrollments || [];
    const groups = db.groups || [];
    const enrBody = document.getElementById('enrollmentsTableBody');
    if (enrBody) {
      if (!enrollments.length) {
        enrBody.innerHTML = '<tr><td colspan="6"><div class="empty-state">' + escapeHtml(t('noEnrollments')) + '</div></td></tr>';
      } else {
        enrBody.innerHTML = enrollments.map(function (enr) {
          const stu = users.find(function (u) { return u.id === enr.studentId; });
          const course = courses.find(function (c) { return c.id === enr.courseId; });
          const grp = groups.find(function (g) {
            return g.courseId === enr.courseId && Array.isArray(g.studentIds) && g.studentIds.indexOf(enr.studentId) !== -1;
          });
          const statusBadge = enr.status === 'active'
            ? '<span class="badge badge-success">' + escapeHtml(t('statusActive')) + '</span>'
            : '<span class="badge badge-danger">' + escapeHtml(t(enr.status === 'cancelled' ? 'statusCancelled' : 'statusExpired')) + '</span>';

          const toggleBtnLabel = enr.status === 'active' ? t('cancelSubBtn') : t('reactivateSubBtn');
          const toggleBtnClass = enr.status === 'active' ? 'btn-danger' : 'btn-success';

          return '<tr>' +
            '<td><strong>' + escapeHtml(stu ? stu.name : enr.studentId) + '</strong></td>' +
            '<td>' + escapeHtml(course ? course.title : enr.courseId) + '</td>' +
            '<td>' + escapeHtml(grp ? grp.name : t('unassignedGroup')) + '</td>' +
            '<td>' + escapeHtml(formatDate(enr.expiresAt)) + '</td>' +
            '<td>' + statusBadge + '</td>' +
            '<td><div class="table-actions">' +
              '<button type="button" class="btn ' + toggleBtnClass + ' btn-sm" data-action="toggle-enr" data-id="' + escapeHtml(enr.id) + '">' + escapeHtml(toggleBtnLabel) + '</button>' +
              '<button type="button" class="btn btn-outline btn-sm" data-action="transfer-enr" data-id="' + escapeHtml(enr.id) + '">' + escapeHtml(t('transferGroupBtn')) + '</button>' +
            '</div></td>' +
          '</tr>';
        }).join('');
      }
    }
  }

  function openReceiptModal(paymentId) {
    if (!hasPermission('payments')) return;
    const db = Store.getDB();
    const p = (db.payments || []).find(function (item) { return item.id === paymentId; });
    if (!p) return;

    const stu = (db.users || []).find(function (u) { return u.id === p.studentId; });
    const course = (db.courses || []).find(function (c) { return c.id === p.courseId; });
    const body = document.getElementById('receiptModalBody');
    const footer = document.getElementById('receiptModalFooter');

    const imgHtml = p.receiptImage
      ? '<img class="receipt-image-preview" src="' + escapeHtml(p.receiptImage) + '" alt="Receipt">'
      : '';

    const reasonHtml = (p.status === 'rejected' && (p.rejectionReason || p.reason))
      ? '<div class="receipt-row"><span>' + escapeHtml(t('labelRejectReason')) + '</span><span style="color:var(--danger);">' + escapeHtml(p.rejectionReason || p.reason) + '</span></div>'
      : '';

    body.innerHTML = '<div class="receipt-box">' +
      '<div class="receipt-row"><span>' + escapeHtml(t('colStudent')) + '</span><strong>' + escapeHtml(stu ? stu.name : p.studentId) + '</strong></div>' +
      '<div class="receipt-row"><span>' + escapeHtml(t('colCourse')) + '</span><strong>' + escapeHtml(course ? course.title : p.courseId) + '</strong></div>' +
      '<div class="receipt-row"><span>' + escapeHtml(t('colAmount')) + '</span><strong>' + escapeHtml(p.amount) + ' ' + escapeHtml(t('egp')) + '</strong></div>' +
      '<div class="receipt-row"><span>' + escapeHtml(t('colMethod')) + '</span><span>' + escapeHtml(getMethodLabel(p.method)) + '</span></div>' +
      '<div class="receipt-row"><span>' + escapeHtml(t('colSenderRef')) + '</span><span>' + escapeHtml(p.senderPhone || p.reference || '—') + '</span></div>' +
      '<div class="receipt-row"><span>' + escapeHtml(t('colCoupon')) + '</span><span>' + escapeHtml(p.couponCode || '—') + '</span></div>' +
      '<div class="receipt-row"><span>' + escapeHtml(t('colStatus')) + '</span>' + getPaymentStatusBadge(p.status) + '</div>' +
      reasonHtml +
      '</div>' + imgHtml;

    if (p.status === 'pending') {
      footer.innerHTML =
        '<button type="button" class="btn btn-ghost btn-sm" data-close-modal="receiptModal">' + escapeHtml(t('closeBtn')) + '</button>' +
        '<button type="button" class="btn btn-danger btn-sm" id="modalRejectPayBtn">' + escapeHtml(t('rejectBtn')) + '</button>' +
        '<button type="button" class="btn btn-success btn-sm" id="modalApprovePayBtn">' + escapeHtml(t('approveBtn')) + '</button>';

      document.getElementById('modalApprovePayBtn').addEventListener('click', function () {
        closeModal('receiptModal');
        approvePayment(p.id);
      });
      document.getElementById('modalRejectPayBtn').addEventListener('click', function () {
        closeModal('receiptModal');
        openRejectModal(p.id);
      });
    } else {
      footer.innerHTML = '<button type="button" class="btn btn-ghost btn-sm" data-close-modal="receiptModal">' + escapeHtml(t('closeBtn')) + '</button>';
    }

    openModal('receiptModal');
  }

  function approvePayment(paymentId) {
    if (!hasPermission('payments')) return;
    const db = Store.getDB();
    const p = (db.payments || []).find(function (item) { return item.id === paymentId; });
    if (!p) return;

    p.status = 'approved';
    p.rejectionReason = '';
    p.reason = '';

    const course = (db.courses || []).find(function (c) { return c.id === p.courseId; });
    const stu = (db.users || []).find(function (u) { return u.id === p.studentId; });

    const expDate = new Date();
    expDate.setDate(expDate.getDate() + 30);
    const expiresISO = (!course || course.billingType === 'monthly') ? expDate.toISOString() : null;

    db.enrollments = db.enrollments || [];
    const existingEnr = db.enrollments.find(function (e) {
      return e.studentId === p.studentId && e.courseId === p.courseId;
    });

    if (existingEnr) {
      existingEnr.status = 'active';
      if (expiresISO) existingEnr.expiresAt = expiresISO;
    } else {
      db.enrollments.push({
        id: 'enr-' + Date.now(),
        studentId: p.studentId,
        courseId: p.courseId,
        progress: 0,
        status: 'active',
        enrolledAt: new Date().toISOString(),
        expiresAt: expiresISO,
        whatsappOpened: false
      });
    }

    db.notifications = db.notifications || [];
    db.notifications.unshift({
      id: 'notif-' + Date.now(),
      userId: p.studentId,
      text: 'تم قبول دفعتك وتفعيل اشتراكك في ' + (course ? course.title : p.courseId) + '.',
      read: false,
      createdAt: new Date().toISOString()
    });

    Store.saveDB(db);
    Store.logActivity(currentUser.name, 'supervisor', 'اعتماد دفع وتفعيل اشتراك: ' + (stu ? stu.name : p.studentId));
    Store.showToast(t('toastApproved'), 'success');
    renderAll();
  }

  function openRejectModal(paymentId) {
    if (!hasPermission('payments')) return;
    document.getElementById('rejectPaymentId').value = paymentId;
    document.getElementById('rejectReasonInput').value = '';
    openModal('rejectModal');
  }

  function toggleEnrollmentStatus(enrollmentId) {
    if (!hasPermission('payments')) return;
    const db = Store.getDB();
    const enr = (db.enrollments || []).find(function (e) { return e.id === enrollmentId; });
    if (!enr) return;

    enr.status = enr.status === 'active' ? 'cancelled' : 'active';
    const stu = (db.users || []).find(function (u) { return u.id === enr.studentId; });
    const course = (db.courses || []).find(function (c) { return c.id === enr.courseId; });

    db.notifications = db.notifications || [];
    db.notifications.unshift({
      id: 'notif-' + Date.now(),
      userId: enr.studentId,
      text: (enr.status === 'active' ? 'تمت إعادة تفعيل اشتراكك في ' : 'تم إلغاء اشتراكك في ') + (course ? course.title : enr.courseId),
      read: false,
      createdAt: new Date().toISOString()
    });

    Store.saveDB(db);
    Store.logActivity(currentUser.name, 'supervisor', (enr.status === 'active' ? 'إعادة تفعيل اشتراك: ' : 'إلغاء اشتراك: ') + (stu ? stu.name : enr.studentId));
    Store.showToast(t('toastSubUpdated'), 'success');
    renderAll();
  }

  function openTransferGroupModal(enrollmentId) {
    if (!hasPermission('payments')) return;
    const db = Store.getDB();
    const enr = (db.enrollments || []).find(function (e) { return e.id === enrollmentId; });
    if (!enr) return;

    const stu = (db.users || []).find(function (u) { return u.id === enr.studentId; });
    const courseGroups = (db.groups || []).filter(function (g) { return g.courseId === enr.courseId; });
    const listToShow = courseGroups.length ? courseGroups : (db.groups || []);

    document.getElementById('transferEnrollmentId').value = enrollmentId;
    document.getElementById('transferStudentInfo').textContent = (stu ? stu.name : enr.studentId);

    const select = document.getElementById('transferTargetGroupSelect');
    select.innerHTML = listToShow.map(function (g) {
      return '<option value="' + escapeHtml(g.id) + '">' + escapeHtml(g.name) + ' (' + escapeHtml(g.schedule) + ')</option>';
    }).join('');

    openModal('transferGroupModal');
  }

  // 7. Section 2: Students Management
  function renderStudentsSection(db) {
    if (!hasPermission('students')) return;
    const query = (document.getElementById('studentSearchInput').value || '').trim().toLowerCase();

    const students = (db.users || []).filter(function (u) {
      if (u.role !== 'student') return false;
      if (!query) return true;
      return (u.name || '').toLowerCase().indexOf(query) !== -1 ||
        (u.email || '').toLowerCase().indexOf(query) !== -1 ||
        (u.phone || '').toLowerCase().indexOf(query) !== -1 ||
        (u.whatsapp || '').toLowerCase().indexOf(query) !== -1;
    });

    const tbody = document.getElementById('studentsTableBody');
    if (!tbody) return;

    if (!students.length) {
      tbody.innerHTML = '<tr><td colspan="7"><div class="empty-state">' + escapeHtml(t('noStudents')) + '</div></td></tr>';
      return;
    }

    tbody.innerHTML = students.map(function (s) {
      const statusBadge = s.status === 'active'
        ? '<span class="badge badge-success">' + escapeHtml(t('statusActive')) + '</span>'
        : '<span class="badge badge-danger">' + escapeHtml(t('statusSuspended')) + '</span>';

      const deviceCell = s.deviceLocked
        ? '<span class="badge badge-warning">' + escapeHtml(s.deviceName || 'Locked') + '</span>'
        : '<span class="badge badge-info">' + escapeHtml(t('unlinkedDevice')) + '</span>';

      const unlinkBtn = s.deviceLocked
        ? '<button type="button" class="btn btn-outline btn-sm" data-action="unlink-device" data-id="' + escapeHtml(s.id) + '">' + escapeHtml(t('unlinkDeviceBtn')) + '</button>'
        : '';

      return '<tr>' +
        '<td><div class="user-cell"><img class="user-cell-avatar" src="' + escapeHtml(s.avatar || FALLBACK_STU_AVATAR) + '" alt=""><strong>' + escapeHtml(s.name) + '</strong></div></td>' +
        '<td>' + escapeHtml(s.email) + '</td>' +
        '<td>' + escapeHtml(s.whatsapp || s.phone || '—') + '</td>' +
        '<td><span class="badge badge-primary">' + escapeHtml(s.level || 'A1') + '</span></td>' +
        '<td>' + statusBadge + '</td>' +
        '<td>' + deviceCell + '</td>' +
        '<td><div class="table-actions">' +
          '<button type="button" class="btn btn-ghost btn-sm" data-action="edit-student" data-id="' + escapeHtml(s.id) + '">' + escapeHtml(t('editBtn')) + '</button>' +
          unlinkBtn +
          '<button type="button" class="btn btn-danger btn-sm" data-action="delete-student" data-id="' + escapeHtml(s.id) + '">' + escapeHtml(t('deleteBtn')) + '</button>' +
        '</div></td>' +
      '</tr>';
    }).join('');
  }

  function openStudentModal(studentId) {
    if (!hasPermission('students')) return;
    const db = Store.getDB();
    const titleEl = document.getElementById('studentModalTitle');
    const pwGroup = document.getElementById('stuPasswordGroup');

    if (studentId) {
      const s = (db.users || []).find(function (u) { return u.id === studentId && u.role === 'student'; });
      if (!s) return;
      titleEl.textContent = t('editStudentTitle');
      document.getElementById('stuEditId').value = s.id;
      document.getElementById('stuNameInput').value = s.name || '';
      document.getElementById('stuEmailInput').value = s.email || '';
      document.getElementById('stuPhoneInput').value = s.phone || '';
      document.getElementById('stuWhatsappInput').value = s.whatsapp || s.phone || '';
      document.getElementById('stuLevelSelect').value = s.level || 'A1';
      document.getElementById('stuStatusSelect').value = s.status || 'active';
      document.getElementById('stuPasswordInput').value = '';
      pwGroup.style.display = 'none';
    } else {
      titleEl.textContent = t('addStudentBtn');
      document.getElementById('stuEditId').value = '';
      document.getElementById('stuNameInput').value = '';
      document.getElementById('stuEmailInput').value = '';
      document.getElementById('stuPhoneInput').value = '';
      document.getElementById('stuWhatsappInput').value = '';
      document.getElementById('stuLevelSelect').value = 'A1';
      document.getElementById('stuStatusSelect').value = 'active';
      document.getElementById('stuPasswordInput').value = '123456';
      pwGroup.style.display = 'block';
    }
    openModal('studentModal');
  }

  function unlinkStudentDevice(studentId) {
    if (!hasPermission('students')) return;
    const db = Store.getDB();
    const s = (db.users || []).find(function (u) { return u.id === studentId && u.role === 'student'; });
    if (!s) return;

    s.deviceLocked = false;
    s.deviceName = '';
    db.notifications = db.notifications || [];
    db.notifications.unshift({
      id: 'notif-' + Date.now(),
      userId: s.id,
      text: 'تم فك ارتباط جهازك من قبل المشرف، يمكنك تسجيل الدخول الآن.',
      read: false,
      createdAt: new Date().toISOString()
    });

    Store.saveDB(db);
    Store.logActivity(currentUser.name, 'supervisor', 'فك ارتباط جهاز الطالب: ' + s.name);
    Store.showToast(t('toastDeviceUnlinked'), 'success');
    renderStudentsSection(db);
  }

  // 8. Section 3: Groups & Content
  function renderGroupsSection(db) {
    if (!hasPermission('groups')) return;

    const groups = db.groups || [];
    const courses = db.courses || [];
    const users = db.users || [];

    const groupsGrid = document.getElementById('groupsGrid');
    if (groupsGrid) {
      if (!groups.length) {
        groupsGrid.innerHTML = '<div class="empty-state">' + escapeHtml(t('noGroups')) + '</div>';
      } else {
        groupsGrid.innerHTML = groups.map(function (g) {
          const course = courses.find(function (c) { return c.id === g.courseId; });
          const teacher = users.find(function (u) { return u.id === g.teacherId; });
          const stuCount = Array.isArray(g.studentIds) ? g.studentIds.length : 0;

          return '<div class="card card-hover">' +
            '<div class="card-header">' +
              '<h3 class="card-title">' + escapeHtml(g.name) + '</h3>' +
              '<span class="badge badge-primary">' + escapeHtml(stuCount) + ' ' + escapeHtml(t('studentsCountLabel')) + '</span>' +
            '</div>' +
            '<p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:6px;">' + escapeHtml(t('colCourse')) + ': <strong>' + escapeHtml(course ? course.title : g.courseId) + '</strong></p>' +
            '<p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:6px;">' + escapeHtml(t('labelTeacher')) + ': <strong>' + escapeHtml(teacher ? teacher.name : g.teacherId) + '</strong></p>' +
            '<p style="font-size:0.88rem; color:var(--text-muted);">' + escapeHtml(t('labelSchedule')) + ': ' + escapeHtml(g.schedule) + '</p>' +
          '</div>';
        }).join('');
      }
    }

    const coursesGrid = document.getElementById('coursesContentGrid');
    if (coursesGrid) {
      coursesGrid.innerHTML = courses.map(function (c) {
        const lecCount = Array.isArray(c.lectures) ? c.lectures.length : 0;
        return '<div class="card">' +
          '<div class="card-header">' +
            '<h3 class="card-title">' + escapeHtml(c.title) + '</h3>' +
            '<span class="badge badge-info">' + escapeHtml(lecCount) + ' ' + escapeHtml(t('lecturesCountLabel')) + '</span>' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label">' + escapeHtml(t('whatsappLinkLabel')) + '</label>' +
            '<div style="display:flex; gap:8px;">' +
              '<input type="url" class="form-input" data-whatsapp-input="' + escapeHtml(c.id) + '" value="' + escapeHtml(c.whatsappLink || '') + '">' +
              '<button type="button" class="btn btn-primary btn-sm" data-action="save-whatsapp" data-id="' + escapeHtml(c.id) + '">' + escapeHtml(t('saveLinkBtn')) + '</button>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="btn btn-outline btn-sm btn-block" data-action="manage-lectures" data-id="' + escapeHtml(c.id) + '">' + escapeHtml(t('manageLecturesBtn')) + '</button>' +
        '</div>';
      }).join('');
    }
  }

  function openCreateGroupModal() {
    if (!hasPermission('groups')) return;
    const db = Store.getDB();
    const courses = db.courses || [];
    const teachers = (db.users || []).filter(function (u) {
      return u.role === 'teacher' && u.status === 'approved';
    });

    document.getElementById('grpNameInput').value = '';
    document.getElementById('grpScheduleInput').value = '';
    document.getElementById('grpCourseSelect').innerHTML = courses.map(function (c) {
      return '<option value="' + escapeHtml(c.id) + '">' + escapeHtml(c.title) + '</option>';
    }).join('');
    document.getElementById('grpTeacherSelect').innerHTML = teachers.map(function (tch) {
      return '<option value="' + escapeHtml(tch.id) + '">' + escapeHtml(tch.name) + '</option>';
    }).join('');

    openModal('groupModal');
  }

  function openLecturesModal(courseId) {
    if (!hasPermission('groups')) return;
    const db = Store.getDB();
    const course = (db.courses || []).find(function (c) { return c.id === courseId; });
    if (!course) return;

    document.getElementById('lecCourseId').value = course.id;
    document.getElementById('lecturesModalTitle').textContent = t('lecturesModalTitle') + ' — ' + course.level;
    document.getElementById('lecTitleInput').value = '';
    document.getElementById('lecDateInput').value = new Date().toISOString().slice(0, 10);

    renderCourseLecturesList(course);
    openModal('lecturesModal');
  }

  function renderCourseLecturesList(course) {
    const listEl = document.getElementById('courseLecturesList');
    const lectures = course.lectures || [];
    if (!lectures.length) {
      listEl.innerHTML = '<div class="empty-state">' + escapeHtml(t('noLectures')) + '</div>';
      return;
    }

    listEl.innerHTML = lectures.map(function (lec) {
      return '<div class="lecture-list-item">' +
        '<div>' +
          '<div style="font-weight:600; font-size:0.9rem;">' + escapeHtml(lec.title) + '</div>' +
          '<div style="font-size:0.78rem; color:var(--text-muted);">' + escapeHtml(lec.duration) + ' • ' + escapeHtml(formatDate(lec.scheduledAt)) + '</div>' +
        '</div>' +
        '<button type="button" class="btn btn-danger btn-sm" data-action="delete-lecture" data-course-id="' + escapeHtml(course.id) + '" data-lec-id="' + escapeHtml(lec.id) + '">' + escapeHtml(t('deleteBtn')) + '</button>' +
      '</div>';
    }).join('');
  }

  // 9. Section 4: Support Tickets
  function getTicketStatusBadge(status) {
    if (status === 'closed') return '<span class="badge badge-success">' + escapeHtml(t('ticketClosed')) + '</span>';
    if (status === 'in_progress') return '<span class="badge badge-info">' + escapeHtml(t('ticketInProgress')) + '</span>';
    return '<span class="badge badge-warning">' + escapeHtml(t('ticketOpen')) + '</span>';
  }

  function renderTicketsSection(db) {
    if (!hasPermission('tickets')) return;
    const users = db.users || [];
    const tickets = (db.tickets || []).filter(function (tk) {
      return ticketFilter === 'all' ? true : tk.status === ticketFilter;
    });

    const container = document.getElementById('ticketsList');
    if (!container) return;

    if (!tickets.length) {
      container.innerHTML = '<div class="empty-state">' + escapeHtml(t('noTickets')) + '</div>';
      return;
    }

    container.innerHTML = tickets.map(function (tk) {
      const stu = users.find(function (u) { return u.id === tk.userId; });
      const replies = Array.isArray(tk.replies) ? tk.replies : (tk.reply ? [{
        senderName: tk.assignedToName || t('supervisorBadge'),
        text: tk.reply,
        createdAt: tk.createdAt
      }] : []);

      const repliesHtml = replies.length
        ? '<div class="ticket-replies">' + replies.map(function (r) {
            return '<div class="ticket-reply-item">' +
              '<div class="ticket-reply-meta">' + escapeHtml(r.senderName) + ' • ' + escapeHtml(formatDate(r.createdAt)) + '</div>' +
              '<div>' + escapeHtml(r.text) + '</div>' +
            '</div>';
          }).join('') + '</div>'
        : '';

      let actionHtml = '';
      if (tk.status !== 'closed') {
        if (!tk.assignedTo) {
          actionHtml = '<button type="button" class="btn btn-primary btn-sm" data-action="claim-ticket" data-id="' + escapeHtml(tk.id) + '">' + escapeHtml(t('claimTicketBtn')) + '</button>';
        } else if (tk.assignedTo === currentUser.id) {
          actionHtml =
            '<div style="margin-top:12px; border-top:1px solid var(--border); padding-top:12px;">' +
              '<textarea class="form-input" rows="2" data-ticket-reply-input="' + escapeHtml(tk.id) + '" placeholder="' + escapeHtml(t('phTicketReply')) + '" style="margin-bottom:8px;"></textarea>' +
              '<div class="table-actions">' +
                '<button type="button" class="btn btn-primary btn-sm" data-action="send-ticket-reply" data-id="' + escapeHtml(tk.id) + '" data-close="false">' + escapeHtml(t('sendReplyBtn')) + '</button>' +
                '<button type="button" class="btn btn-success btn-sm" data-action="send-ticket-reply" data-id="' + escapeHtml(tk.id) + '" data-close="true">' + escapeHtml(t('sendAndCloseBtn')) + '</button>' +
              '</div>' +
            '</div>';
        } else {
          actionHtml = '<span class="badge badge-info">' + escapeHtml(t('claimedBy')) + ' ' + escapeHtml(tk.assignedToName || tk.assignedTo) + '</span>';
        }
      } else if (tk.assignedToName) {
        actionHtml = '<span class="badge badge-primary">' + escapeHtml(t('claimedBy')) + ' ' + escapeHtml(tk.assignedToName) + '</span>';
      }

      return '<div class="ticket-card">' +
        '<div class="ticket-head">' +
          '<div>' +
            '<h3 style="font-size:1rem;">' + escapeHtml(tk.subject) + '</h3>' +
            '<div class="ticket-meta">' + escapeHtml(stu ? stu.name : tk.userId) + ' • ' + escapeHtml(formatDate(tk.createdAt)) + '</div>' +
          '</div>' +
          getTicketStatusBadge(tk.status) +
        '</div>' +
        '<div class="ticket-body">' + escapeHtml(tk.message) + '</div>' +
        repliesHtml +
        '<div style="margin-top:10px;">' + actionHtml + '</div>' +
      '</div>';
    }).join('');
  }

  function claimTicket(ticketId) {
    if (!hasPermission('tickets')) return;
    const db = Store.getDB();
    const tk = (db.tickets || []).find(function (item) { return item.id === ticketId; });
    if (!tk || tk.assignedTo) return;

    tk.assignedTo = currentUser.id;
    tk.assignedToName = currentUser.name;
    tk.status = 'in_progress';

    Store.saveDB(db);
    Store.logActivity(currentUser.name, 'supervisor', 'استلام تذكرة دعم: ' + tk.subject);
    Store.showToast(t('toastTicketClaimed'), 'success');
    renderAll();
  }

  function sendTicketReply(ticketId, shouldClose) {
    if (!hasPermission('tickets')) return;
    const input = document.querySelector('[data-ticket-reply-input="' + ticketId + '"]');
    const text = input ? input.value.trim() : '';
    if (!text && !shouldClose) return;

    const db = Store.getDB();
    const tk = (db.tickets || []).find(function (item) { return item.id === ticketId; });
    if (!tk || tk.assignedTo !== currentUser.id) return;

    tk.replies = Array.isArray(tk.replies) ? tk.replies : [];
    if (text) {
      tk.replies.push({
        id: 'rep-' + Date.now(),
        senderId: currentUser.id,
        senderName: currentUser.name,
        senderRole: 'supervisor',
        text: text,
        createdAt: new Date().toISOString()
      });
      tk.reply = text;
    }

    if (shouldClose) {
      tk.status = 'closed';
    }

    db.notifications = db.notifications || [];
    db.notifications.unshift({
      id: 'notif-' + Date.now(),
      userId: tk.userId,
      text: 'تم الرد على تذكرتك: ' + tk.subject,
      read: false,
      createdAt: new Date().toISOString()
    });

    Store.saveDB(db);
    Store.logActivity(currentUser.name, 'supervisor', (shouldClose ? 'إغلاق تذكرة دعم: ' : 'الرد على تذكرة: ') + tk.subject);
    Store.showToast(t('toastReplySent'), 'success');
    renderAll();
  }

  // 10. Section 5: Follow-up Alerts & Reports
  function renderReportsSection(db) {
    const users = db.users || [];
    const payments = db.payments || [];
    const tickets = db.tickets || [];
    const courses = db.courses || [];
    const groups = db.groups || [];
    const activityLog = db.activityLog || [];
    const inactivityDays = (db.settings && db.settings.inactivityDays) || 7;

    const students = users.filter(function (u) { return u.role === 'student'; });
    const newStudents = students.filter(function (s) { return daysAgo(s.createdAt) <= 7; }).length;
    const approvedPay = payments.filter(function (p) { return p.status === 'approved'; }).length;
    const pendingPay = payments.filter(function (p) { return p.status === 'pending'; }).length;
    const teacherChanges = activityLog.filter(function (a) { return a.role === 'teacher'; }).length;
    const resolvedTickets = tickets.filter(function (tk) { return tk.status === 'closed'; }).length;

    document.getElementById('repNewStudentsVal').textContent = String(newStudents);
    document.getElementById('repPaymentsVal').textContent = approvedPay + ' / ' + pendingPay;
    document.getElementById('repTeacherChangesVal').textContent = String(teacherChanges);
    document.getElementById('repResolvedTicketsVal').textContent = String(resolvedTickets);
    document.getElementById('inactiveThresholdBadge').textContent = t('thresholdDays').replace('{n}', String(inactivityDays));

    // Inactive Students
    const inactiveStudents = students.filter(function (s) {
      return daysAgo(s.lastActiveAt) > inactivityDays;
    });
    const inactiveEl = document.getElementById('inactiveStudentsList');
    if (!inactiveStudents.length) {
      inactiveEl.innerHTML = '<div class="empty-state">' + escapeHtml(t('noInactive')) + '</div>';
    } else {
      inactiveEl.innerHTML = inactiveStudents.map(function (s) {
        const dCount = daysAgo(s.lastActiveAt);
        const rawPhone = (s.whatsapp || s.phone || '').replace(/\D/g, '');
        const waPhone = rawPhone.startsWith('0') ? '2' + rawPhone : rawPhone;
        const waLink = waPhone ? 'https://wa.me/' + waPhone : '#';

        return '<div class="activity-item" style="margin-bottom:8px;">' +
          '<div>' +
            '<strong>' + escapeHtml(s.name) + '</strong> <span class="badge badge-primary">' + escapeHtml(s.level || 'A1') + '</span>' +
            '<div style="font-size:0.78rem; color:var(--danger);">' + escapeHtml(dCount + ' ' + t('daysInactive')) + '</div>' +
          '</div>' +
          (waPhone ? '<a href="' + escapeHtml(waLink) + '" target="_blank" rel="noopener" class="btn btn-outline btn-sm">' + escapeHtml(t('contactWhatsapp')) + '</a>' : '') +
        '</div>';
      }).join('');
    }

    // Stalled Groups / Courses (no lecture scheduled within last 7 days or upcoming)
    const now = Date.now();
    const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    const stalledCourses = courses.filter(function (c) {
      const lecs = c.lectures || [];
      if (!lecs.length) return true;
      return !lecs.some(function (l) {
        const ts = new Date(l.scheduledAt).getTime();
        return !isNaN(ts) && ts >= (now - sevenDaysMs);
      });
    });

    const stalledEl = document.getElementById('stalledGroupsList');
    if (!stalledCourses.length) {
      stalledEl.innerHTML = '<div class="empty-state">' + escapeHtml(t('noStalled')) + '</div>';
    } else {
      stalledEl.innerHTML = stalledCourses.map(function (c) {
        const relGroups = groups.filter(function (g) { return g.courseId === c.id; }).length;
        return '<div class="activity-item" style="margin-bottom:8px;">' +
          '<div>' +
            '<strong>' + escapeHtml(c.title) + '</strong>' +
            '<div style="font-size:0.78rem; color:var(--warning);">' + escapeHtml(t('stalledNoRecent')) + '</div>' +
          '</div>' +
          '<span class="badge badge-warning">' + escapeHtml(relGroups) + '</span>' +
        '</div>';
      }).join('');
    }

    // Recent Activity Feed
    const feedEl = document.getElementById('activityFeedList');
    if (!activityLog.length) {
      feedEl.innerHTML = '<div class="empty-state">' + escapeHtml(t('noActivity')) + '</div>';
    } else {
      feedEl.innerHTML = activityLog.slice(0, 8).map(function (act) {
        return '<div class="activity-item">' +
          '<div><strong>' + escapeHtml(act.actorName) + ':</strong> ' + escapeHtml(act.message) + '</div>' +
          '<span class="activity-time">' + escapeHtml(formatDate(act.createdAt)) + '</span>' +
        '</div>';
      }).join('');
    }
  }

  // 11. Section 6: Internal Messages
  function renderMessagesSection(db) {
    const users = db.users || [];
    const recipients = users.filter(function (u) {
      if (u.id === currentUser.id) return false;
      const isTarget = u.role === 'admin' || (u.role === 'teacher' && u.status === 'approved');
      if (!isTarget) return false;
      return messageRoleFilter === 'all' ? true : u.role === messageRoleFilter;
    });

    const selectEl = document.getElementById('msgRecipientSelect');
    if (selectEl) {
      const prevVal = selectEl.value;
      selectEl.innerHTML = recipients.map(function (r) {
        const roleLabel = r.role === 'admin' ? t('roleAdmin') : t('labelTeacher');
        return '<option value="' + escapeHtml(r.id) + '">' + escapeHtml(r.name) + ' (' + escapeHtml(roleLabel) + ')</option>';
      }).join('');
      if (prevVal && recipients.some(function (r) { return r.id === prevVal; })) {
        selectEl.value = prevVal;
      }
    }

    const recipientIds = recipients.map(function (r) { return r.id; });
    const msgs = (db.internalMessages || []).filter(function (m) {
      const involvesMe = m.fromId === currentUser.id || m.toId === currentUser.id;
      if (!involvesMe) return false;
      if (messageRoleFilter === 'all') return true;
      const otherId = m.fromId === currentUser.id ? m.toId : m.fromId;
      return recipientIds.indexOf(otherId) !== -1;
    });

    const threadEl = document.getElementById('internalMessagesThread');
    if (!threadEl) return;

    if (!msgs.length) {
      threadEl.innerHTML = '<div class="empty-state">' + escapeHtml(t('noMessages')) + '</div>';
      return;
    }

    threadEl.innerHTML = msgs.map(function (m) {
      const isMine = m.fromId === currentUser.id;
      const sender = users.find(function (u) { return u.id === m.fromId; });
      const receiver = users.find(function (u) { return u.id === m.toId; });
      const meta = (isMine ? currentUser.name + ' → ' + (receiver ? receiver.name : m.toId) : (sender ? sender.name : m.fromId)) + ' • ' + formatDate(m.createdAt);

      return '<div class="msg-bubble ' + (isMine ? 'mine' : '') + '">' +
        '<div class="msg-bubble-meta">' + escapeHtml(meta) + '</div>' +
        '<div>' + escapeHtml(m.text) + '</div>' +
      '</div>';
    }).join('');
  }

  function renderActiveSection() {
    const db = syncSupervisorProfile();
    renderWelcomeAndStats(db);
    renderNotifications(db);

    if (activeSection === 'payments') renderPaymentsSection(db);
    else if (activeSection === 'students') renderStudentsSection(db);
    else if (activeSection === 'groups') renderGroupsSection(db);
    else if (activeSection === 'tickets') renderTicketsSection(db);
    else if (activeSection === 'reports') renderReportsSection(db);
    else if (activeSection === 'messages') renderMessagesSection(db);
  }

  function renderAll() {
    renderActiveSection();
  }

  // 12. Event Listeners
  function bindEvents() {
    // Navbar controls
    document.getElementById('btnToggleTheme').addEventListener('click', function () {
      Store.toggleTheme();
    });

    document.getElementById('btnCycleFont').addEventListener('click', function () {
      Store.cycleFontSize();
    });

    document.getElementById('btnToggleLang').addEventListener('click', function () {
      Store.toggleLang();
      applyLanguage();
    });

    document.getElementById('btnLogout').addEventListener('click', function () {
      Store.logout();
      window.location.replace('admin-login.html');
    });

    // Notifications dropdown
    const btnNotif = document.getElementById('btnNotif');
    const notifDropdown = document.getElementById('notifDropdown');
    btnNotif.addEventListener('click', function (e) {
      e.stopPropagation();
      const isOpen = notifDropdown.classList.toggle('open');
      btnNotif.setAttribute('aria-expanded', String(isOpen));
      if (isOpen) {
        const db = Store.getDB();
        let changed = false;
        (db.notifications || []).forEach(function (n) {
          if ((n.userId === currentUser.id || n.userId === 'all' || n.role === 'supervisor') && !n.read) {
            n.read = true;
            changed = true;
          }
        });
        if (changed) {
          Store.saveDB(db);
          renderNotifications(db);
        }
      }
    });

    document.addEventListener('click', function (e) {
      if (!notifDropdown.contains(e.target) && e.target !== btnNotif) {
        notifDropdown.classList.remove('open');
        btnNotif.setAttribute('aria-expanded', 'false');
      }
    });

    // Sidebar navigation
    document.querySelectorAll('.sidebar-link[data-section]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchSection(btn.getAttribute('data-section'));
      });
    });

    // Modal close buttons & backdrop click
    document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        closeModal(btn.getAttribute('data-close-modal'));
      });
    });

    document.querySelectorAll('.modal-backdrop').forEach(function (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) backdrop.classList.remove('open');
      });
    });

    // Payment filter tabs
    document.querySelectorAll('#paymentFilterTabs .tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        paymentFilter = btn.getAttribute('data-filter');
        document.querySelectorAll('#paymentFilterTabs .tab-btn').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        renderPaymentsSection(Store.getDB());
      });
    });

    // Ticket filter tabs
    document.querySelectorAll('#ticketFilterTabs .tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        ticketFilter = btn.getAttribute('data-filter');
        document.querySelectorAll('#ticketFilterTabs .tab-btn').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        renderTicketsSection(Store.getDB());
      });
    });

    // Message role filter tabs
    document.querySelectorAll('#messageRoleFilterTabs .tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        messageRoleFilter = btn.getAttribute('data-role-filter');
        document.querySelectorAll('#messageRoleFilterTabs .tab-btn').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        renderMessagesSection(Store.getDB());
      });
    });

    // Student live search & add button
    document.getElementById('studentSearchInput').addEventListener('input', function () {
      renderStudentsSection(Store.getDB());
    });

    document.getElementById('btnAddStudent').addEventListener('click', function () {
      openStudentModal(null);
    });

    // Create group button
    document.getElementById('btnCreateGroup').addEventListener('click', function () {
      openCreateGroupModal();
    });

    // Delegated click actions inside dashboard-main
    document.querySelector('.dashboard-main').addEventListener('click', function (e) {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.getAttribute('data-action');
      const id = btn.getAttribute('data-id');

      if (action === 'view-receipt') openReceiptModal(id);
      else if (action === 'approve-pay') approvePayment(id);
      else if (action === 'reject-pay') openRejectModal(id);
      else if (action === 'toggle-enr') toggleEnrollmentStatus(id);
      else if (action === 'transfer-enr') openTransferGroupModal(id);
      else if (action === 'edit-student') openStudentModal(id);
      else if (action === 'unlink-device') unlinkStudentDevice(id);
      else if (action === 'delete-student') {
        if (!hasPermission('students')) return;
        const db = Store.getDB();
        const s = (db.users || []).find(function (u) { return u.id === id; });
        if (!s) return;
        document.getElementById('deleteStudentId').value = s.id;
        document.getElementById('deleteStudentText').textContent = t('confirmDeleteMsg') + ' ' + s.name;
        openModal('deleteStudentModal');
      } else if (action === 'save-whatsapp') {
        if (!hasPermission('groups')) return;
        const inp = document.querySelector('[data-whatsapp-input="' + id + '"]');
        const db = Store.getDB();
        const course = (db.courses || []).find(function (c) { return c.id === id; });
        if (!course || !inp) return;
        course.whatsappLink = inp.value.trim();
        Store.saveDB(db);
        Store.logActivity(currentUser.name, 'supervisor', 'تحديث رابط جروب الكورس: ' + course.title);
        Store.showToast(t('toastLinkSaved'), 'success');
      } else if (action === 'manage-lectures') {
        openLecturesModal(id);
      } else if (action === 'delete-lecture') {
        if (!hasPermission('groups')) return;
        const courseId = btn.getAttribute('data-course-id');
        const lecId = btn.getAttribute('data-lec-id');
        const db = Store.getDB();
        const course = (db.courses || []).find(function (c) { return c.id === courseId; });
        if (!course) return;
        course.lectures = (course.lectures || []).filter(function (l) { return l.id !== lecId; });
        Store.saveDB(db);
        Store.logActivity(currentUser.name, 'supervisor', 'حذف محاضرة من كورس: ' + course.title);
        Store.showToast(t('toastLectureDeleted'), 'success');
        renderCourseLecturesList(course);
        renderGroupsSection(db);
      } else if (action === 'claim-ticket') {
        claimTicket(id);
      } else if (action === 'send-ticket-reply') {
        sendTicketReply(id, btn.getAttribute('data-close') === 'true');
      }
    });

    // Reject Payment Form
    document.getElementById('rejectPaymentForm').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!hasPermission('payments')) return;
      const paymentId = document.getElementById('rejectPaymentId').value;
      const reason = document.getElementById('rejectReasonInput').value.trim();
      if (!reason) return;

      const db = Store.getDB();
      const p = (db.payments || []).find(function (item) { return item.id === paymentId; });
      if (!p) return;

      p.status = 'rejected';
      p.rejectionReason = reason;
      p.reason = reason;

      const stu = (db.users || []).find(function (u) { return u.id === p.studentId; });
      db.notifications = db.notifications || [];
      db.notifications.unshift({
        id: 'notif-' + Date.now(),
        userId: p.studentId,
        text: 'تم رفض طلب الدفع الخاص بك. السبب: ' + reason,
        read: false,
        createdAt: new Date().toISOString()
      });

      Store.saveDB(db);
      Store.logActivity(currentUser.name, 'supervisor', 'رفض دفع الطالب: ' + (stu ? stu.name : p.studentId));
      closeModal('rejectModal');
      Store.showToast(t('toastRejected'), 'warning');
      renderAll();
    });

    // Transfer Group Form
    document.getElementById('transferGroupForm').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!hasPermission('payments')) return;
      const enrId = document.getElementById('transferEnrollmentId').value;
      const targetGroupId = document.getElementById('transferTargetGroupSelect').value;

      const db = Store.getDB();
      const enr = (db.enrollments || []).find(function (item) { return item.id === enrId; });
      if (!enr) return;

      (db.groups || []).forEach(function (g) {
        if (g.courseId === enr.courseId && Array.isArray(g.studentIds)) {
          g.studentIds = g.studentIds.filter(function (sid) { return sid !== enr.studentId; });
        }
      });

      const targetGroup = (db.groups || []).find(function (g) { return g.id === targetGroupId; });
      if (targetGroup) {
        targetGroup.studentIds = Array.isArray(targetGroup.studentIds) ? targetGroup.studentIds : [];
        if (targetGroup.studentIds.indexOf(enr.studentId) === -1) {
          targetGroup.studentIds.push(enr.studentId);
        }
      }

      const stu = (db.users || []).find(function (u) { return u.id === enr.studentId; });
      db.notifications = db.notifications || [];
      db.notifications.unshift({
        id: 'notif-' + Date.now(),
        userId: enr.studentId,
        text: 'تم نقلك إلى مجموعة: ' + (targetGroup ? targetGroup.name : targetGroupId),
        read: false,
        createdAt: new Date().toISOString()
      });

      Store.saveDB(db);
      Store.logActivity(currentUser.name, 'supervisor', 'نقل الطالب ' + (stu ? stu.name : enr.studentId) + ' إلى ' + (targetGroup ? targetGroup.name : targetGroupId));
      closeModal('transferGroupModal');
      Store.showToast(t('toastTransferred'), 'success');
      renderAll();
    });

    // Add / Edit Student Form
    document.getElementById('studentForm').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!hasPermission('students')) return;
      const editId = document.getElementById('stuEditId').value;
      const name = document.getElementById('stuNameInput').value.trim();
      const email = document.getElementById('stuEmailInput').value.trim();
      const phone = document.getElementById('stuPhoneInput').value.trim();
      const whatsapp = document.getElementById('stuWhatsappInput').value.trim() || phone;
      const level = document.getElementById('stuLevelSelect').value;
      const status = document.getElementById('stuStatusSelect').value;
      const password = document.getElementById('stuPasswordInput').value || '123456';

      const db = Store.getDB();
      db.users = db.users || [];

      if (editId) {
        const s = db.users.find(function (u) { return u.id === editId && u.role === 'student'; });
        if (s) {
          s.name = name;
          s.email = email;
          s.phone = phone;
          s.whatsapp = whatsapp;
          s.level = level;
          s.status = status;
        }
        Store.logActivity(currentUser.name, 'supervisor', 'تعديل بيانات الطالب: ' + name);
      } else {
        db.users.push({
          id: 'u-stu-' + Date.now(),
          role: 'student',
          name: name,
          email: email,
          password: password,
          status: status,
          phone: phone,
          whatsapp: whatsapp,
          avatar: FALLBACK_STU_AVATAR,
          level: level,
          deviceLocked: false,
          deviceName: '',
          lastActiveAt: new Date().toISOString(),
          createdAt: new Date().toISOString()
        });
        Store.logActivity(currentUser.name, 'supervisor', 'إضافة طالب جديد: ' + name);
      }

      Store.saveDB(db);
      closeModal('studentModal');
      Store.showToast(t('toastStudentSaved'), 'success');
      renderAll();
    });

    // Confirm Delete Student
    document.getElementById('btnConfirmDeleteStudent').addEventListener('click', function () {
      if (!hasPermission('students')) return;
      const stuId = document.getElementById('deleteStudentId').value;
      const db = Store.getDB();
      const s = (db.users || []).find(function (u) { return u.id === stuId; });
      db.users = (db.users || []).filter(function (u) { return u.id !== stuId; });
      Store.saveDB(db);
      Store.logActivity(currentUser.name, 'supervisor', 'حذف الطالب: ' + (s ? s.name : stuId));
      closeModal('deleteStudentModal');
      Store.showToast(t('toastStudentDeleted'), 'warning');
      renderAll();
    });

    // Create Group Form
    document.getElementById('createGroupForm').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!hasPermission('groups')) return;
      const name = document.getElementById('grpNameInput').value.trim();
      const courseId = document.getElementById('grpCourseSelect').value;
      const teacherId = document.getElementById('grpTeacherSelect').value;
      const schedule = document.getElementById('grpScheduleInput').value.trim();

      const db = Store.getDB();
      db.groups = db.groups || [];
      db.groups.push({
        id: 'g-' + Date.now(),
        courseId: courseId,
        teacherId: teacherId,
        name: name,
        schedule: schedule,
        status: 'approved',
        studentIds: []
      });

      Store.saveDB(db);
      Store.logActivity(currentUser.name, 'supervisor', 'إنشاء مجموعة جديدة: ' + name);
      closeModal('groupModal');
      Store.showToast(t('toastGroupCreated'), 'success');
      renderAll();
    });

    // Add Lecture Form
    document.getElementById('addLectureForm').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!hasPermission('groups')) return;
      const courseId = document.getElementById('lecCourseId').value;
      const title = document.getElementById('lecTitleInput').value.trim();
      const duration = document.getElementById('lecDurationInput').value.trim();
      const dateVal = document.getElementById('lecDateInput').value;
      const pdfUrl = document.getElementById('lecPdfInput').value.trim() || 'assets/lesson-notes.pdf';

      const db = Store.getDB();
      const course = (db.courses || []).find(function (c) { return c.id === courseId; });
      if (!course) return;

      course.lectures = Array.isArray(course.lectures) ? course.lectures : [];
      course.lectures.push({
        id: 'lec-' + Date.now(),
        title: title,
        isFree: false,
        pdfUrl: pdfUrl,
        scheduledAt: dateVal ? new Date(dateVal).toISOString() : new Date().toISOString(),
        duration: duration
      });

      Store.saveDB(db);
      Store.logActivity(currentUser.name, 'supervisor', 'إضافة محاضرة إلى ' + course.title + ': ' + title);
      document.getElementById('lecTitleInput').value = '';
      Store.showToast(t('toastLectureAdded'), 'success');
      renderCourseLecturesList(course);
      renderGroupsSection(db);
    });

    // Internal Message Form
    document.getElementById('internalMessageForm').addEventListener('submit', function (e) {
      e.preventDefault();
      const toId = document.getElementById('msgRecipientSelect').value;
      const text = document.getElementById('msgTextInput').value.trim();
      if (!toId || !text) return;

      const db = Store.getDB();
      db.internalMessages = db.internalMessages || [];
      db.internalMessages.push({
        id: 'msg-' + Date.now(),
        fromId: currentUser.id,
        toId: toId,
        text: text,
        createdAt: new Date().toISOString()
      });

      db.notifications = db.notifications || [];
      db.notifications.unshift({
        id: 'notif-' + Date.now(),
        userId: toId,
        text: 'رسالة داخلية جديدة من ' + currentUser.name,
        read: false,
        createdAt: new Date().toISOString()
      });

      Store.saveDB(db);
      document.getElementById('msgTextInput').value = '';
      Store.showToast(t('toastMsgSent'), 'success');
      renderMessagesSection(db);
    });
  }

  // 13. Init
  syncSupervisorProfile();
  bindEvents();
  setupPermissionsAndDefaultSection();
  applyLanguage();
})();
