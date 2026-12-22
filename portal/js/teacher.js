/* ==========================================================================
   Languena Language Academy — Teacher Dashboard Logic
   Pure Vanilla ES6+ | Backed by window.LanguenaStore
   ========================================================================== */

(function () {
  'use strict';

  var Store = window.LanguenaStore;
  if (!Store) return;

  var sessionUser = Store.getCurrentUser();
  if (!sessionUser || sessionUser.role !== 'teacher' || sessionUser.status === 'pending') {
    window.location.href = 'teacher-login.html';
    return;
  }

  var initialDB = Store.getDB();
  var freshCheck = (initialDB.users || []).find(function (u) { return u.id === sessionUser.id; });
  if (!freshCheck || freshCheck.role !== 'teacher' || freshCheck.status === 'pending') {
    Store.logout();
    window.location.href = 'teacher-login.html';
    return;
  }

  var I18N = {
    ar: {
      pageTitle: 'لوحة المعلم — أكاديمية Languena للغات',
      navTitle: 'Languena — المعلم',
      themeToggle: 'المظهر',
      fontToggle: 'الخط',
      notifications: 'الإشعارات',
      noNotifications: 'لا توجد إشعارات جديدة.',
      logout: 'تسجيل الخروج',
      navGroups: 'مجموعاتي',
      navLectures: 'المحاضرات والملفات',
      navStudents: 'الطلاب والحضور',
      navExams: 'الامتحانات',
      navSubmissions: 'المهام والتسجيلات',
      navMessages: 'التواصل مع الإدارة',
      welcomePrefix: 'مرحباً، ',
      teacherBadge: 'معلم معتمد',
      statGroups: 'عدد المجموعات',
      statCourses: 'الكورسات النشطة',
      statStudents: 'إجمالي الطلاب',
      statPendingReview: 'مهام بانتظار التقييم',
      myGroupsHeading: 'المجموعات الدراسية',
      allCourses: 'جميع الكورسات',
      requestGroupBtn: 'طلب إنشاء مجموعة جديدة',
      noGroups: 'لا توجد مجموعات مسندة إليك حالياً.',
      statusApproved: 'معتمدة',
      statusPending: 'بانتظار موافقة المدير',
      scheduleLabel: 'الموعد: ',
      studentsCountLabel: 'عدد الطلاب: ',
      viewStudentsBtn: 'عرض الطلاب',
      quickAnnTitle: 'إعلان سريع للطلاب',
      labelTargetGroup: 'المجموعة المستهدفة',
      labelAnnTitle: 'عنوان الإعلان',
      phAnnTitle: 'مثال: تذكير بموعد المراجعة',
      labelAnnBody: 'نص الإعلان',
      phAnnBody: 'اكتب رسالتك لطلاب المجموعة...',
      sendAnnBtn: 'إرسال الإعلان',
      noApprovedGroups: 'لا توجد مجموعات معتمدة حالياً.',
      annSentToast: 'تم إرسال الإعلان وإشعار طلاب المجموعة.',
      lecturesHeading: 'المحاضرات والملفات',
      addLectureBtn: 'إضافة محاضرة / ملف',
      editLectureBtn: 'تعديل محاضرة',
      labelFilterCourse: 'تصفية حسب الكورس',
      labelGroupTag: 'المجموعات المرتبطة',
      noGroupForCourse: 'لا توجد مجموعات لهذا الكورس',
      noLectures: 'لا توجد محاضرات مضافة لهذا الكورس.',
      freeBadge: 'مجانية',
      paidBadge: 'مدفوعة',
      publishedBadge: 'منشورة',
      scheduledBadge: 'مجدولة',
      publishDateLabel: 'موعد النشر: ',
      durationLabel: 'المدة: ',
      editBtn: 'تعديل',
      deleteBtn: 'حذف',
      lectureSavedToast: 'تم حفظ المحاضرة بنجاح.',
      lectureDeletedToast: 'تم حذف المحاضرة.',
      studentsHeading: 'الطلاب والحضور',
      addStudentBtn: 'إضافة طالب للمجموعة',
      labelSelectGroup: 'المجموعة',
      colStudentName: 'الطالب',
      colEmail: 'البريد الإلكتروني',
      colAttendance: 'الحضور والإنجاز',
      colActions: 'الإجراءات',
      noStudentsInGroup: 'لا يوجد طلاب مسجلون في هذه المجموعة.',
      lecturesUnit: 'محاضرة',
      privateNoteBtn: 'ملاحظة سرية',
      removeStudentBtn: 'إزالة',
      studentRemovedToast: 'تمت إزالة الطالب من المجموعة وتسجيل الحركة.',
      studentAddedToast: 'تمت إضافة الطالب إلى المجموعة وتسجيل الحركة.',
      noAvailableStudents: 'جميع الطلاب مضافون بالفعل لهذه المجموعة.',
      privateNoteTitle: 'ملاحظة سرية للطالب',
      privateNoteNotice: 'تظهر للمعلم والإدارة فقط',
      noPrivateNotes: 'لا توجد ملاحظات مسجلة لهذا الطالب.',
      labelNewNote: 'إضافة ملاحظة جديدة',
      saveNoteBtn: 'حفظ الملاحظة',
      noteSavedToast: 'تم حفظ الملاحظة السرية.',
      labelSelectStudent: 'اختر الطالب',
      confirmAddStudentBtn: 'إضافة للمجموعة',
      examsHeading: 'الامتحانات',
      createExamBtn: 'إنشاء امتحان جديد',
      noExams: 'لا توجد امتحانات مسجلة لهذه الكورسات.',
      examTypePeriodic: 'دوري',
      examTypePlacement: 'تحديد مستوى',
      examTypeFinal: 'نهائي',
      questionsCountLabel: 'عدد الأسئلة: ',
      passingScoreLabel: 'النجاح: ',
      examSavedToast: 'تم نشر الامتحان بنجاح.',
      examDeletedToast: 'تم حذف الامتحان.',
      labelExamType: 'نوع الامتحان',
      labelExamTitle: 'عنوان الامتحان',
      labelExamDate: 'موعد الامتحان',
      labelExamDuration: 'المدة (بالدقائق)',
      labelPassingScore: 'درجة النجاح (%)',
      mcqBuilderHeading: 'أسئلة الاختيار من متعدد',
      addQuestionBtn: 'إضافة سؤال',
      saveExamBtn: 'نشر الامتحان',
      questionLabel: 'السؤال',
      optionLabel: 'الخيار',
      correctAnswerLabel: 'الإجابة الصحيحة',
      needOneQuestion: 'يجب إضافة سؤال واحد على الأقل.',
      fillAllQuestions: 'يرجى إكمال نص السؤال وجميع الخيارات الأربعة.',
      submissionsHeading: 'المهام والتسجيلات الصوتية',
      labelStatus: 'الحالة',
      statusAll: 'الكل',
      statusPendingReview: 'بانتظار التقييم',
      statusGraded: 'تم التقييم',
      noSubmissions: 'لا توجد تسليمات مطابقة للتصفية الحالية.',
      typeSpeaking: 'تسجيل صوتي',
      typeAssignment: 'واجب عملي',
      gradeBtn: 'تقييم المهمة',
      editGradeBtn: 'تعديل التقييم',
      scoreLabel: 'الدرجة: ',
      gradeSubTitle: 'تقييم المهمة',
      labelScore: 'الدرجة (من 100)',
      labelFeedback: 'ملاحظات المعلم للطالب',
      saveGradeBtn: 'اعتماد التقييم',
      gradeSavedToast: 'تم حفظ التقييم وإشعار الطالب.',
      messagesHeading: 'التواصل مع الإدارة',
      sendMsgTitle: 'إرسال رسالة للإدارة',
      labelRecipient: 'المستلم',
      labelMessageBody: 'نص الرسالة',
      phMsgBody: 'اكتب رسالتك للإدارة أو المشرف...',
      sendMsgBtn: 'إرسال الرسالة',
      msgThreadTitle: 'سجل المحادثة',
      noMessages: 'لا توجد رسائل سابقة مع الإدارة.',
      msgSentToast: 'تم إرسال رسالتك إلى الإدارة.',
      requestGroupTitle: 'طلب إنشاء مجموعة جديدة',
      labelCourse: 'الكورس',
      labelGroupName: 'اسم المجموعة',
      phGroupName: 'مثال: المستوى B1 — مجموعة 3',
      labelGroupSchedule: 'المواعيد المقترحة',
      phGroupSchedule: 'مثال: الأحد والأربعاء — 7:00 م',
      submitGroupReqBtn: 'إرسال الطلب للمدير',
      groupRequestedToast: 'تم إرسال طلب إنشاء المجموعة للمدير.',
      labelLectureTitle: 'عنوان المحاضرة',
      labelLectureDesc: 'وصف مختصر',
      labelDuration: 'المدة',
      labelAccessType: 'نوع الإتاحة',
      optPaid: 'مدفوعة (للمشتركين)',
      optFree: 'مجانية (معاينة)',
      labelPdfUrl: 'ملف PDF / الرابط',
      labelScheduledAt: 'جدولة النشر',
      closeBtn: 'إغلاق',
      cancelBtn: 'إلغاء',
      saveBtn: 'حفظ',
      roleAdmin: 'الإدارة',
      roleSupervisor: 'مشرف',
      youLabel: 'أنت'
    },
    en: {
      pageTitle: 'Teacher Dashboard — Languena Language Academy',
      navTitle: 'Languena — Teacher',
      themeToggle: 'Theme',
      fontToggle: 'Font',
      notifications: 'Notifications',
      noNotifications: 'No notifications.',
      logout: 'Log out',
      navGroups: 'My Groups',
      navLectures: 'Lectures & Files',
      navStudents: 'Students & Attendance',
      navExams: 'Exams',
      navSubmissions: 'Tasks & Recordings',
      navMessages: 'Admin Messages',
      welcomePrefix: 'Welcome, ',
      teacherBadge: 'Approved Teacher',
      statGroups: 'Groups',
      statCourses: 'Active Courses',
      statStudents: 'Total Students',
      statPendingReview: 'Pending Reviews',
      myGroupsHeading: 'Study Groups',
      allCourses: 'All Courses',
      requestGroupBtn: 'Request New Group',
      noGroups: 'No groups assigned to you yet.',
      statusApproved: 'Approved',
      statusPending: 'Pending Admin Approval',
      scheduleLabel: 'Schedule: ',
      studentsCountLabel: 'Students: ',
      viewStudentsBtn: 'View Students',
      quickAnnTitle: 'Quick Announcement',
      labelTargetGroup: 'Target Group',
      labelAnnTitle: 'Announcement Title',
      phAnnTitle: 'e.g. Revision session reminder',
      labelAnnBody: 'Message',
      phAnnBody: 'Write your message to group students...',
      sendAnnBtn: 'Send Announcement',
      noApprovedGroups: 'No approved groups available.',
      annSentToast: 'Announcement sent and group students notified.',
      lecturesHeading: 'Lectures & Files',
      addLectureBtn: 'Add Lecture / File',
      editLectureBtn: 'Edit Lecture',
      labelFilterCourse: 'Filter by Course',
      labelGroupTag: 'Related Groups',
      noGroupForCourse: 'No groups for this course',
      noLectures: 'No lectures added to this course yet.',
      freeBadge: 'Free',
      paidBadge: 'Paid',
      publishedBadge: 'Published',
      scheduledBadge: 'Scheduled',
      publishDateLabel: 'Publish Date: ',
      durationLabel: 'Duration: ',
      editBtn: 'Edit',
      deleteBtn: 'Delete',
      lectureSavedToast: 'Lecture saved successfully.',
      lectureDeletedToast: 'Lecture deleted.',
      studentsHeading: 'Students & Attendance',
      addStudentBtn: 'Add Student to Group',
      labelSelectGroup: 'Group',
      colStudentName: 'Student',
      colEmail: 'Email',
      colAttendance: 'Attendance & Progress',
      colActions: 'Actions',
      noStudentsInGroup: 'No students in this group.',
      lecturesUnit: 'lectures',
      privateNoteBtn: 'Private Note',
      removeStudentBtn: 'Remove',
      studentRemovedToast: 'Student removed from group and logged.',
      studentAddedToast: 'Student added to group and logged.',
      noAvailableStudents: 'All students are already in this group.',
      privateNoteTitle: 'Private Student Note',
      privateNoteNotice: 'Visible to Teacher & Admin only',
      noPrivateNotes: 'No private notes recorded for this student.',
      labelNewNote: 'Add New Note',
      saveNoteBtn: 'Save Note',
      noteSavedToast: 'Private note saved.',
      labelSelectStudent: 'Select Student',
      confirmAddStudentBtn: 'Add to Group',
      examsHeading: 'Exams',
      createExamBtn: 'Create New Exam',
      noExams: 'No exams available for these courses.',
      examTypePeriodic: 'Periodic',
      examTypePlacement: 'Placement',
      examTypeFinal: 'Final',
      questionsCountLabel: 'Questions: ',
      passingScoreLabel: 'Passing: ',
      examSavedToast: 'Exam published successfully.',
      examDeletedToast: 'Exam deleted.',
      labelExamType: 'Exam Type',
      labelExamTitle: 'Exam Title',
      labelExamDate: 'Scheduled Date',
      labelExamDuration: 'Duration (minutes)',
      labelPassingScore: 'Passing Score (%)',
      mcqBuilderHeading: 'Multiple Choice Questions',
      addQuestionBtn: 'Add Question',
      saveExamBtn: 'Publish Exam',
      questionLabel: 'Question',
      optionLabel: 'Option',
      correctAnswerLabel: 'Correct Answer',
      needOneQuestion: 'Please add at least one question.',
      fillAllQuestions: 'Please complete the question text and all 4 options.',
      submissionsHeading: 'Tasks & Voice Recordings',
      labelStatus: 'Status',
      statusAll: 'All',
      statusPendingReview: 'Pending Review',
      statusGraded: 'Graded',
      noSubmissions: 'No submissions match the selected filters.',
      typeSpeaking: 'Voice Recording',
      typeAssignment: 'Assignment',
      gradeBtn: 'Grade Task',
      editGradeBtn: 'Edit Grade',
      scoreLabel: 'Score: ',
      gradeSubTitle: 'Grade Submission',
      labelScore: 'Score (out of 100)',
      labelFeedback: 'Teacher Feedback',
      saveGradeBtn: 'Save Grade',
      gradeSavedToast: 'Grade saved and student notified.',
      messagesHeading: 'Admin Messages',
      sendMsgTitle: 'Send Message to Management',
      labelRecipient: 'Recipient',
      labelMessageBody: 'Message',
      phMsgBody: 'Write your message to Admin or Supervisor...',
      sendMsgBtn: 'Send Message',
      msgThreadTitle: 'Conversation History',
      noMessages: 'No messages with management yet.',
      msgSentToast: 'Message sent to management.',
      requestGroupTitle: 'Request New Group',
      labelCourse: 'Course',
      labelGroupName: 'Group Name',
      phGroupName: 'e.g. Level B1 — Group 3',
      labelGroupSchedule: 'Proposed Schedule',
      phGroupSchedule: 'e.g. Sun & Wed — 7:00 PM',
      submitGroupReqBtn: 'Submit Request',
      groupRequestedToast: 'Group creation request sent to Admin.',
      labelLectureTitle: 'Lecture Title',
      labelLectureDesc: 'Short Description',
      labelDuration: 'Duration',
      labelAccessType: 'Access Type',
      optPaid: 'Paid (Enrolled)',
      optFree: 'Free (Preview)',
      labelPdfUrl: 'PDF Filename / URL',
      labelScheduledAt: 'Scheduled Publish',
      closeBtn: 'Close',
      cancelBtn: 'Cancel',
      saveBtn: 'Save',
      roleAdmin: 'Admin',
      roleSupervisor: 'Supervisor',
      youLabel: 'You'
    }
  };

  function getLang() {
    return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'ar';
  }

  function t(key) {
    var lang = getLang();
    return (I18N[lang] && I18N[lang][key]) || I18N.ar[key] || key;
  }

  function escapeHTML(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDate(iso) {
    if (!iso) return '—';
    try {
      var d = new Date(iso);
      var lang = getLang() === 'en' ? 'en-US' : 'ar-EG';
      return d.toLocaleDateString(lang, {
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

  function toDatetimeLocalValue(iso) {
    var d = iso ? new Date(iso) : new Date();
    if (isNaN(d.getTime())) d = new Date();
    var pad = function (n) { return n < 10 ? '0' + n : String(n); };
    return (
      d.getFullYear() + '-' +
      pad(d.getMonth() + 1) + '-' +
      pad(d.getDate()) + 'T' +
      pad(d.getHours()) + ':' +
      pad(d.getMinutes())
    );
  }

  function getFreshTeacher(db) {
    return (db.users || []).find(function (u) { return u.id === sessionUser.id; }) || sessionUser;
  }

  function getTeacherGroups(db, teacherId) {
    return (db.groups || []).filter(function (g) { return g.teacherId === teacherId; });
  }

  function getCourseById(db, courseId) {
    return (db.courses || []).find(function (c) { return c.id === courseId; }) || null;
  }

  function getTeacherCourses(db, teacherId) {
    var groupCourseIds = getTeacherGroups(db, teacherId).map(function (g) { return g.courseId; });
    return (db.courses || []).filter(function (c) {
      return c.teacherId === teacherId || groupCourseIds.indexOf(c.id) !== -1;
    });
  }

  function getActiveGroupCourseIds(db, teacherId) {
    var map = {};
    getTeacherGroups(db, teacherId).forEach(function (g) {
      map[g.courseId] = true;
    });
    return Object.keys(map);
  }

  function openModal(id) {
    var el = document.getElementById(id);
    if (el) el.classList.add('open');
  }

  function closeModal(id) {
    var el = document.getElementById(id);
    if (el) el.classList.remove('open');
  }

  /* --------------------------------------------------------------------------
     Localization
     -------------------------------------------------------------------------- */
  function applyTranslations() {
    var lang = getLang();
    document.title = t('pageTitle');
    document.getElementById('langLabel').textContent = lang === 'ar' ? 'EN' : 'AR';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });
  }

  /* --------------------------------------------------------------------------
     Notifications
     -------------------------------------------------------------------------- */
  function renderNotifications(db, teacher) {
    var list = (db.notifications || []).filter(function (n) {
      return n.userId === teacher.id || n.userId === 'all';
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

  function markNotificationsRead() {
    var db = Store.getDB();
    var changed = false;
    (db.notifications || []).forEach(function (n) {
      if ((n.userId === sessionUser.id || n.userId === 'all') && !n.read) {
        n.read = true;
        changed = true;
      }
    });
    if (changed) {
      Store.saveDB(db);
      renderNotifications(db, getFreshTeacher(db));
    }
  }

  /* --------------------------------------------------------------------------
     Section 1: My Groups & Quick Announcement
     -------------------------------------------------------------------------- */
  function renderGroupsSection(db, teacher) {
    var avatarEl = document.getElementById('welcomeAvatar');
    avatarEl.src = teacher.avatar || '../assets/images/ofr-avatar-i-9205034e.png';
    document.getElementById('welcomeGreeting').textContent = t('welcomePrefix') + teacher.name;
    document.getElementById('welcomeSpecialty').textContent = teacher.specialty || '';

    var groups = getTeacherGroups(db, teacher.id);
    var activeCourseIds = getActiveGroupCourseIds(db, teacher.id);

    var uniqueStudents = {};
    groups.forEach(function (g) {
      (g.studentIds || []).forEach(function (sid) { uniqueStudents[sid] = true; });
    });

    var teacherCourseIds = getTeacherCourses(db, teacher.id).map(function (c) { return c.id; });
    var pendingSubs = (db.submissions || []).filter(function (s) {
      return teacherCourseIds.indexOf(s.courseId) !== -1 && s.status === 'pending_review';
    });

    document.getElementById('statGroupsCount').textContent = String(groups.length);
    document.getElementById('statCoursesCount').textContent = String(activeCourseIds.length);
    document.getElementById('statStudentsCount').textContent = String(Object.keys(uniqueStudents).length);
    document.getElementById('statPendingCount').textContent = String(pendingSubs.length);

    // Populate Groups Course Filter
    var filterEl = document.getElementById('groupsCourseFilter');
    var prevFilter = filterEl.value || 'all';
    var courseOpts = '<option value="all">' + escapeHTML(t('allCourses')) + '</option>';
    activeCourseIds.forEach(function (cid) {
      var c = getCourseById(db, cid);
      if (c) {
        courseOpts += '<option value="' + escapeHTML(c.id) + '">' + escapeHTML(c.level + ' — ' + c.title) + '</option>';
      }
    });
    filterEl.innerHTML = courseOpts;
    if ([].slice.call(filterEl.options).some(function (o) { return o.value === prevFilter; })) {
      filterEl.value = prevFilter;
    }

    var selectedCourse = filterEl.value;
    var filteredGroups = groups.filter(function (g) {
      return selectedCourse === 'all' || g.courseId === selectedCourse;
    });

    var grid = document.getElementById('teacherGroupsGrid');
    if (!filteredGroups.length) {
      grid.innerHTML = '<div class="card empty-state" style="grid-column: 1 / -1;">' + escapeHTML(t('noGroups')) + '</div>';
    } else {
      grid.innerHTML = filteredGroups.map(function (g) {
        var course = getCourseById(db, g.courseId);
        var isApproved = g.status === 'approved';
        var statusBadge = isApproved
          ? '<span class="badge badge-success">' + escapeHTML(t('statusApproved')) + '</span>'
          : '<span class="badge badge-warning">' + escapeHTML(t('statusPending')) + '</span>';

        return (
          '<article class="card card-hover group-card">' +
            '<div class="group-card-top">' +
              '<div>' +
                '<span class="badge badge-primary" style="margin-bottom:8px;">' + escapeHTML(course ? course.level : '') + '</span>' +
                '<h3 style="font-size:1.05rem;">' + escapeHTML(g.name) + '</h3>' +
              '</div>' +
              statusBadge +
            '</div>' +
            '<div class="group-meta-list">' +
              '<div>' + escapeHTML(course ? course.title : '') + '</div>' +
              '<div>' + escapeHTML(t('scheduleLabel') + (g.schedule || '—')) + '</div>' +
              '<div>' + escapeHTML(t('studentsCountLabel') + ((g.studentIds || []).length)) + '</div>' +
            '</div>' +
            '<div class="group-card-footer">' +
              '<button type="button" class="btn btn-outline btn-sm btn-jump-students" data-group-id="' + escapeHTML(g.id) + '" data-course-id="' + escapeHTML(g.courseId) + '">' +
                escapeHTML(t('viewStudentsBtn')) +
              '</button>' +
            '</div>' +
          '</article>'
        );
      }).join('');

      grid.querySelectorAll('.btn-jump-students').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var cid = btn.getAttribute('data-course-id');
          var gid = btn.getAttribute('data-group-id');
          switchSection('students');
          document.getElementById('studentsCourseFilter').value = cid;
          populateStudentsGroupFilter(Store.getDB(), getFreshTeacher(Store.getDB()), gid);
          renderStudentsTable(Store.getDB(), getFreshTeacher(Store.getDB()));
        });
      });
    }

    // Populate Quick Announcement Group Dropdown (approved groups only)
    var annGroupSelect = document.getElementById('annGroupId');
    var approvedGroups = groups.filter(function (g) { return g.status === 'approved'; });
    if (!approvedGroups.length) {
      annGroupSelect.innerHTML = '<option value="">' + escapeHTML(t('noApprovedGroups')) + '</option>';
    } else {
      annGroupSelect.innerHTML = approvedGroups.map(function (g) {
        return '<option value="' + escapeHTML(g.id) + '">' + escapeHTML(g.name) + '</option>';
      }).join('');
    }
  }

  /* --------------------------------------------------------------------------
     Section 2: Lectures & Files
     -------------------------------------------------------------------------- */
  function renderLecturesSection(db, teacher) {
    var courses = getTeacherCourses(db, teacher.id);
    var courseFilter = document.getElementById('lecturesCourseFilter');
    var prevCourse = courseFilter.value;

    courseFilter.innerHTML = courses.map(function (c) {
      return '<option value="' + escapeHTML(c.id) + '">' + escapeHTML(c.level + ' — ' + c.title) + '</option>';
    }).join('');

    if (prevCourse && courses.some(function (c) { return c.id === prevCourse; })) {
      courseFilter.value = prevCourse;
    } else {
      var activeIds = getActiveGroupCourseIds(db, teacher.id);
      if (activeIds.length && courses.some(function (c) { return c.id === activeIds[0]; })) {
        courseFilter.value = activeIds[0];
      }
    }

    var selectedCourseId = courseFilter.value;
    var relatedGroups = getTeacherGroups(db, teacher.id).filter(function (g) {
      return g.courseId === selectedCourseId;
    });

    var groupInfoEl = document.getElementById('lecturesGroupInfo');
    if (!relatedGroups.length) {
      groupInfoEl.innerHTML = '<option value="">' + escapeHTML(t('noGroupForCourse')) + '</option>';
    } else {
      groupInfoEl.innerHTML = relatedGroups.map(function (g) {
        return '<option value="' + escapeHTML(g.id) + '">' + escapeHTML(g.name + ' (' + g.schedule + ')') + '</option>';
      }).join('');
    }

    var course = getCourseById(db, selectedCourseId);
    var container = document.getElementById('lecturesListContainer');
    var lectures = (course && Array.isArray(course.lectures)) ? course.lectures : [];

    if (!lectures.length) {
      container.innerHTML = '<div class="card empty-state">' + escapeHTML(t('noLectures')) + '</div>';
      return;
    }

    var now = Date.now();
    container.innerHTML = lectures.map(function (lec) {
      var isPublished = !lec.scheduledAt || new Date(lec.scheduledAt).getTime() <= now;
      var accessBadge = lec.isFree
        ? '<span class="badge badge-success">' + escapeHTML(t('freeBadge')) + '</span>'
        : '<span class="badge badge-primary">' + escapeHTML(t('paidBadge')) + '</span>';
      var scheduleBadge = isPublished
        ? '<span class="badge badge-info">' + escapeHTML(t('publishedBadge')) + '</span>'
        : '<span class="badge badge-warning">' + escapeHTML(t('scheduledBadge')) + '</span>';

      return (
        '<div class="lecture-row-card">' +
          '<div class="lecture-row-info">' +
            '<div style="display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">' +
              accessBadge + scheduleBadge +
            '</div>' +
            '<div class="lecture-row-title">' + escapeHTML(lec.title) + '</div>' +
            (lec.description ? '<p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:6px;">' + escapeHTML(lec.description) + '</p>' : '') +
            '<div class="lecture-row-meta">' +
              '<span>' + escapeHTML(t('durationLabel') + (lec.duration || '—')) + '</span>' +
              '<span>•</span>' +
              '<span>' + escapeHTML(t('publishDateLabel') + formatDate(lec.scheduledAt)) + '</span>' +
              '<span>•</span>' +
              '<span>' + escapeHTML(lec.pdfUrl || '') + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="lecture-row-actions">' +
            '<button type="button" class="btn btn-outline btn-sm btn-edit-lecture" data-course-id="' + escapeHTML(course.id) + '" data-lecture-id="' + escapeHTML(lec.id) + '">' + escapeHTML(t('editBtn')) + '</button>' +
            '<button type="button" class="btn btn-danger btn-sm btn-delete-lecture" data-course-id="' + escapeHTML(course.id) + '" data-lecture-id="' + escapeHTML(lec.id) + '">' + escapeHTML(t('deleteBtn')) + '</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    container.querySelectorAll('.btn-edit-lecture').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openLectureModal(btn.getAttribute('data-course-id'), btn.getAttribute('data-lecture-id'));
      });
    });

    container.querySelectorAll('.btn-delete-lecture').forEach(function (btn) {
      btn.addEventListener('click', function () {
        deleteLecture(btn.getAttribute('data-course-id'), btn.getAttribute('data-lecture-id'));
      });
    });
  }

  function openLectureModal(courseId, lectureId) {
    var db = Store.getDB();
    var teacher = getFreshTeacher(db);
    var courses = getTeacherCourses(db, teacher.id);

    var courseSelect = document.getElementById('lecCourseId');
    courseSelect.innerHTML = courses.map(function (c) {
      return '<option value="' + escapeHTML(c.id) + '">' + escapeHTML(c.level + ' — ' + c.title) + '</option>';
    }).join('');

    var targetCourseId = courseId || document.getElementById('lecturesCourseFilter').value || (courses[0] && courses[0].id);
    if (targetCourseId) courseSelect.value = targetCourseId;

    var titleEl = document.getElementById('lectureModalTitle');
    document.getElementById('editLectureId').value = lectureId || '';

    if (lectureId) {
      var course = getCourseById(db, targetCourseId);
      var lec = course && (course.lectures || []).find(function (l) { return l.id === lectureId; });
      if (lec) {
        titleEl.textContent = t('editLectureBtn');
        document.getElementById('lecTitle').value = lec.title || '';
        document.getElementById('lecDesc').value = lec.description || '';
        document.getElementById('lecDuration').value = lec.duration || '60 دقيقة';
        document.getElementById('lecIsFree').value = lec.isFree ? 'true' : 'false';
        document.getElementById('lecPdfUrl').value = lec.pdfUrl || '';
        document.getElementById('lecScheduledAt').value = toDatetimeLocalValue(lec.scheduledAt);
      }
    } else {
      titleEl.textContent = t('addLectureBtn');
      document.getElementById('lectureForm').reset();
      if (targetCourseId) courseSelect.value = targetCourseId;
      document.getElementById('lecDuration').value = '75 دقيقة';
      document.getElementById('lecScheduledAt').value = toDatetimeLocalValue();
    }

    openModal('lectureModalBackdrop');
  }

  function deleteLecture(courseId, lectureId) {
    var db = Store.getDB();
    var teacher = getFreshTeacher(db);
    var course = getCourseById(db, courseId);
    if (!course || !Array.isArray(course.lectures)) return;

    var lec = course.lectures.find(function (l) { return l.id === lectureId; });
    course.lectures = course.lectures.filter(function (l) { return l.id !== lectureId; });
    Store.saveDB(db);
    Store.logActivity(teacher.name, 'teacher', 'حذف المحاضرة "' + (lec ? lec.title : lectureId) + '" من ' + course.title);
    Store.showToast(t('lectureDeletedToast'), 'info');
    renderLecturesSection(Store.getDB(), teacher);
  }

  /* --------------------------------------------------------------------------
     Section 3: Students & Attendance
     -------------------------------------------------------------------------- */
  function renderStudentsSection(db, teacher) {
    var courseFilter = document.getElementById('studentsCourseFilter');
    var prevCourse = courseFilter.value || 'all';
    var activeCourseIds = getActiveGroupCourseIds(db, teacher.id);

    var html = '<option value="all">' + escapeHTML(t('allCourses')) + '</option>';
    activeCourseIds.forEach(function (cid) {
      var c = getCourseById(db, cid);
      if (c) {
        html += '<option value="' + escapeHTML(c.id) + '">' + escapeHTML(c.level + ' — ' + c.title) + '</option>';
      }
    });
    courseFilter.innerHTML = html;
    if ([].slice.call(courseFilter.options).some(function (o) { return o.value === prevCourse; })) {
      courseFilter.value = prevCourse;
    }

    populateStudentsGroupFilter(db, teacher);
    renderStudentsTable(db, teacher);
  }

  function populateStudentsGroupFilter(db, teacher, forceGroupId) {
    var selectedCourse = document.getElementById('studentsCourseFilter').value || 'all';
    var groups = getTeacherGroups(db, teacher.id).filter(function (g) {
      return selectedCourse === 'all' || g.courseId === selectedCourse;
    });

    var groupFilter = document.getElementById('studentsGroupFilter');
    var prevGroup = forceGroupId || groupFilter.value;

    if (!groups.length) {
      groupFilter.innerHTML = '<option value="">' + escapeHTML(t('noGroups')) + '</option>';
      return;
    }

    groupFilter.innerHTML = groups.map(function (g) {
      return '<option value="' + escapeHTML(g.id) + '">' + escapeHTML(g.name) + '</option>';
    }).join('');

    if (prevGroup && groups.some(function (g) { return g.id === prevGroup; })) {
      groupFilter.value = prevGroup;
    }
  }

  function renderStudentsTable(db, teacher) {
    var groupId = document.getElementById('studentsGroupFilter').value;
    var group = getTeacherGroups(db, teacher.id).find(function (g) { return g.id === groupId; });
    var tbody = document.getElementById('studentsTableBody');

    if (!group || !group.studentIds || !group.studentIds.length) {
      tbody.innerHTML = '<tr><td colspan="4" class="empty-state">' + escapeHTML(t('noStudentsInGroup')) + '</td></tr>';
      return;
    }

    var course = getCourseById(db, group.courseId);
    var totalLectures = (course && Array.isArray(course.lectures)) ? course.lectures.length : 0;

    tbody.innerHTML = group.studentIds.map(function (sid) {
      var student = (db.users || []).find(function (u) { return u.id === sid; });
      if (!student) return '';

      var enrollment = (db.enrollments || []).find(function (e) {
        return e.studentId === sid && e.courseId === group.courseId;
      });
      var progress = enrollment ? (Number(enrollment.progress) || 0) : 0;
      var attendedCount = totalLectures > 0 ? Math.round((progress / 100) * totalLectures) : 0;

      return (
        '<tr>' +
          '<td>' +
            '<div style="display:flex;align-items:center;gap:10px;">' +
              '<img src="' + escapeHTML(student.avatar || '../assets/images/ofr-avatar-b-a7844a10.png') + '" alt="" style="width:34px;height:34px;border-radius:50%;object-fit:cover;">' +
              '<span style="font-weight:600;">' + escapeHTML(student.name) + '</span>' +
            '</div>' +
          '</td>' +
          '<td>' + escapeHTML(student.email) + '</td>' +
          '<td>' +
            '<div class="attendance-cell">' +
              '<div class="attendance-text">' + progress + '% (' + attendedCount + ' / ' + totalLectures + ' ' + escapeHTML(t('lecturesUnit')) + ')</div>' +
              '<div class="progress-bar"><div class="progress-bar-fill" style="width:' + progress + '%;"></div></div>' +
            '</div>' +
          '</td>' +
          '<td>' +
            '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
              '<button type="button" class="btn btn-outline btn-sm btn-private-note" data-student-id="' + escapeHTML(student.id) + '">' + escapeHTML(t('privateNoteBtn')) + '</button>' +
              '<button type="button" class="btn btn-danger btn-sm btn-remove-student" data-group-id="' + escapeHTML(group.id) + '" data-student-id="' + escapeHTML(student.id) + '">' + escapeHTML(t('removeStudentBtn')) + '</button>' +
            '</div>' +
          '</td>' +
        '</tr>'
      );
    }).join('');

    tbody.querySelectorAll('.btn-private-note').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openPrivateNoteModal(btn.getAttribute('data-student-id'));
      });
    });

    tbody.querySelectorAll('.btn-remove-student').forEach(function (btn) {
      btn.addEventListener('click', function () {
        removeStudentFromGroup(btn.getAttribute('data-group-id'), btn.getAttribute('data-student-id'));
      });
    });
  }

  function openPrivateNoteModal(studentId) {
    var db = Store.getDB();
    var teacher = getFreshTeacher(db);
    var student = (db.users || []).find(function (u) { return u.id === studentId; });
    if (!student) return;

    document.getElementById('noteStudentId').value = studentId;
    document.getElementById('privateNoteStudentName').textContent = student.name + ' — ' + student.email;
    document.getElementById('privateNoteText').value = '';

    var notes = (db.privateTeacherNotes || []).filter(function (n) {
      return n.teacherId === teacher.id && n.studentId === studentId;
    });

    var listEl = document.getElementById('privateNotesList');
    if (!notes.length) {
      listEl.innerHTML = '<div class="empty-state" style="padding:14px;">' + escapeHTML(t('noPrivateNotes')) + '</div>';
    } else {
      listEl.innerHTML = notes.map(function (n) {
        return (
          '<div class="private-note-item">' +
            '<div>' + escapeHTML(n.text) + '</div>' +
            '<div class="private-note-date">' + escapeHTML(formatDate(n.createdAt)) + '</div>' +
          '</div>'
        );
      }).join('');
    }

    openModal('privateNoteModalBackdrop');
  }

  function removeStudentFromGroup(groupId, studentId) {
    var db = Store.getDB();
    var teacher = getFreshTeacher(db);
    var group = (db.groups || []).find(function (g) { return g.id === groupId && g.teacherId === teacher.id; });
    if (!group) return;

    var student = (db.users || []).find(function (u) { return u.id === studentId; });
    group.studentIds = (group.studentIds || []).filter(function (id) { return id !== studentId; });
    Store.saveDB(db);
    Store.logActivity(
      teacher.name,
      'teacher',
      'إزالة الطالب "' + (student ? student.name : studentId) + '" من مجموعة "' + group.name + '"'
    );
    Store.showToast(t('studentRemovedToast'), 'info');
    renderAll();
  }

  function openAddStudentModal() {
    var db = Store.getDB();
    var teacher = getFreshTeacher(db);
    var groups = getTeacherGroups(db, teacher.id);
    var currentGroupId = document.getElementById('studentsGroupFilter').value;

    var groupSelect = document.getElementById('addStudentGroupId');
    groupSelect.innerHTML = groups.map(function (g) {
      return '<option value="' + escapeHTML(g.id) + '">' + escapeHTML(g.name) + '</option>';
    }).join('');
    if (currentGroupId && groups.some(function (g) { return g.id === currentGroupId; })) {
      groupSelect.value = currentGroupId;
    }

    populateAddStudentUserOptions(db);
    openModal('addStudentModalBackdrop');
  }

  function populateAddStudentUserOptions(db) {
    var groupId = document.getElementById('addStudentGroupId').value;
    var group = (db.groups || []).find(function (g) { return g.id === groupId; });
    var existingIds = group ? (group.studentIds || []) : [];

    var available = (db.users || []).filter(function (u) {
      return u.role === 'student' && existingIds.indexOf(u.id) === -1;
    });

    var userSelect = document.getElementById('addStudentUserId');
    if (!available.length) {
      userSelect.innerHTML = '<option value="">' + escapeHTML(t('noAvailableStudents')) + '</option>';
    } else {
      userSelect.innerHTML = available.map(function (u) {
        return '<option value="' + escapeHTML(u.id) + '">' + escapeHTML(u.name + ' (' + u.email + ')') + '</option>';
      }).join('');
    }
  }

  /* --------------------------------------------------------------------------
     Section 4: Exams & MCQ Builder
     -------------------------------------------------------------------------- */
  function getExamTypeLabel(type) {
    if (type === 'placement') return t('examTypePlacement');
    if (type === 'final') return t('examTypeFinal');
    return t('examTypePeriodic');
  }

  function renderExamsSection(db, teacher) {
    var courses = getTeacherCourses(db, teacher.id);
    var activeIds = getActiveGroupCourseIds(db, teacher.id);
    var filterEl = document.getElementById('examsCourseFilter');
    var prevVal = filterEl.value || 'all';

    var opts = '<option value="all">' + escapeHTML(t('allCourses')) + '</option>';
    courses.forEach(function (c) {
      opts += '<option value="' + escapeHTML(c.id) + '">' + escapeHTML(c.level + ' — ' + c.title) + '</option>';
    });
    filterEl.innerHTML = opts;
    if ([].slice.call(filterEl.options).some(function (o) { return o.value === prevVal; })) {
      filterEl.value = prevVal;
    }

    var selectedCourse = filterEl.value;
    var teacherCourseIds = courses.map(function (c) { return c.id; });
    var exams = (db.exams || []).filter(function (ex) {
      var belongs = teacherCourseIds.indexOf(ex.courseId) !== -1 || activeIds.indexOf(ex.courseId) !== -1;
      if (!belongs) return false;
      return selectedCourse === 'all' || ex.courseId === selectedCourse;
    });

    var container = document.getElementById('examsListContainer');
    if (!exams.length) {
      container.innerHTML = '<div class="card empty-state" style="grid-column: 1 / -1;">' + escapeHTML(t('noExams')) + '</div>';
      return;
    }

    container.innerHTML = exams.map(function (ex) {
      var course = getCourseById(db, ex.courseId);
      var qCount = Array.isArray(ex.questions) ? ex.questions.length : 0;
      return (
        '<article class="card card-hover group-card">' +
          '<div class="group-card-top">' +
            '<div>' +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">' +
                (course ? '<span class="badge badge-primary">' + escapeHTML(course.level) + '</span>' : '') +
                '<span class="badge badge-info">' + escapeHTML(getExamTypeLabel(ex.type)) + '</span>' +
              '</div>' +
              '<h3 style="font-size:1.05rem;">' + escapeHTML(ex.title) + '</h3>' +
            '</div>' +
          '</div>' +
          '<div class="group-meta-list">' +
            '<div>' + escapeHTML(course ? course.title : '') + '</div>' +
            '<div>' + escapeHTML(t('durationLabel') + (ex.durationMinutes || 20) + ' • ' + t('passingScoreLabel') + (ex.passingScore || 70) + '%') + '</div>' +
            '<div>' + escapeHTML(t('questionsCountLabel') + qCount) + '</div>' +
            (ex.scheduledAt ? '<div>' + escapeHTML(formatDate(ex.scheduledAt)) + '</div>' : '') +
          '</div>' +
          '<div class="group-card-footer">' +
            '<button type="button" class="btn btn-danger btn-sm btn-delete-exam" data-exam-id="' + escapeHTML(ex.id) + '">' + escapeHTML(t('deleteBtn')) + '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    container.querySelectorAll('.btn-delete-exam').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var examId = btn.getAttribute('data-exam-id');
        var freshDb = Store.getDB();
        var freshTeacher = getFreshTeacher(freshDb);
        freshDb.exams = (freshDb.exams || []).filter(function (e) { return e.id !== examId; });
        Store.saveDB(freshDb);
        Store.logActivity(freshTeacher.name, 'teacher', 'حذف امتحان (' + examId + ')');
        Store.showToast(t('examDeletedToast'), 'info');
        renderExamsSection(Store.getDB(), freshTeacher);
      });
    });
  }

  function addMcqQuestionBlock() {
    var container = document.getElementById('mcqQuestionsBuilder');
    var idx = container.children.length + 1;
    var block = document.createElement('div');
    block.className = 'mcq-builder-item';
    block.innerHTML =
      '<div class="mcq-builder-head">' +
        '<span>' + escapeHTML(t('questionLabel') + ' #' + idx) + '</span>' +
        '<button type="button" class="btn btn-ghost btn-sm btn-remove-mcq">' + escapeHTML(t('deleteBtn')) + '</button>' +
      '</div>' +
      '<div class="form-group" style="margin-bottom:10px;">' +
        '<input type="text" class="form-input mcq-question-text" placeholder="' + escapeHTML(t('questionLabel')) + '" required>' +
      '</div>' +
      '<div class="mcq-options-grid">' +
        '<input type="text" class="form-input mcq-opt" placeholder="' + escapeHTML(t('optionLabel')) + ' 1" required>' +
        '<input type="text" class="form-input mcq-opt" placeholder="' + escapeHTML(t('optionLabel')) + ' 2" required>' +
        '<input type="text" class="form-input mcq-opt" placeholder="' + escapeHTML(t('optionLabel')) + ' 3" required>' +
        '<input type="text" class="form-input mcq-opt" placeholder="' + escapeHTML(t('optionLabel')) + ' 4" required>' +
      '</div>' +
      '<div class="form-group" style="margin-top:10px;margin-bottom:0;">' +
        '<label class="form-label">' + escapeHTML(t('correctAnswerLabel')) + '</label>' +
        '<select class="form-select mcq-correct-idx">' +
          '<option value="0">' + escapeHTML(t('optionLabel')) + ' 1</option>' +
          '<option value="1">' + escapeHTML(t('optionLabel')) + ' 2</option>' +
          '<option value="2">' + escapeHTML(t('optionLabel')) + ' 3</option>' +
          '<option value="3">' + escapeHTML(t('optionLabel')) + ' 4</option>' +
        '</select>' +
      '</div>';

    block.querySelector('.btn-remove-mcq').addEventListener('click', function () {
      if (container.children.length > 1) {
        block.remove();
        renumberMcqBlocks();
      } else {
        Store.showToast(t('needOneQuestion'), 'warning');
      }
    });

    container.appendChild(block);
  }

  function renumberMcqBlocks() {
    var container = document.getElementById('mcqQuestionsBuilder');
    [].slice.call(container.children).forEach(function (el, i) {
      var headSpan = el.querySelector('.mcq-builder-head span');
      if (headSpan) headSpan.textContent = t('questionLabel') + ' #' + (i + 1);
    });
  }

  function openExamModal() {
    var db = Store.getDB();
    var teacher = getFreshTeacher(db);
    var courses = getTeacherCourses(db, teacher.id);

    var courseSelect = document.getElementById('examCourseId');
    courseSelect.innerHTML = courses.map(function (c) {
      return '<option value="' + escapeHTML(c.id) + '">' + escapeHTML(c.level + ' — ' + c.title) + '</option>';
    }).join('');

    var activeIds = getActiveGroupCourseIds(db, teacher.id);
    if (activeIds.length && courses.some(function (c) { return c.id === activeIds[0]; })) {
      courseSelect.value = activeIds[0];
    }

    document.getElementById('createExamForm').reset();
    if (activeIds.length) courseSelect.value = activeIds[0];
    document.getElementById('examScheduledAt').value = toDatetimeLocalValue();
    document.getElementById('examDuration').value = '20';
    document.getElementById('examPassingScore').value = '70';

    var builder = document.getElementById('mcqQuestionsBuilder');
    builder.innerHTML = '';
    addMcqQuestionBlock();

    openModal('examModalBackdrop');
  }

  /* --------------------------------------------------------------------------
     Section 5: Submissions & Voice Grading
     -------------------------------------------------------------------------- */
  function renderSubmissionsSection(db, teacher) {
    var courses = getTeacherCourses(db, teacher.id);
    var courseFilter = document.getElementById('subsCourseFilter');
    var prevCourse = courseFilter.value || 'all';

    var opts = '<option value="all">' + escapeHTML(t('allCourses')) + '</option>';
    courses.forEach(function (c) {
      opts += '<option value="' + escapeHTML(c.id) + '">' + escapeHTML(c.level + ' — ' + c.title) + '</option>';
    });
    courseFilter.innerHTML = opts;
    if ([].slice.call(courseFilter.options).some(function (o) { return o.value === prevCourse; })) {
      courseFilter.value = prevCourse;
    }

    var selectedCourse = courseFilter.value;
    var selectedStatus = document.getElementById('subsStatusFilter').value || 'all';
    var teacherCourseIds = courses.map(function (c) { return c.id; });

    var subs = (db.submissions || []).filter(function (s) {
      if (teacherCourseIds.indexOf(s.courseId) === -1) return false;
      if (selectedCourse !== 'all' && s.courseId !== selectedCourse) return false;
      if (selectedStatus !== 'all' && s.status !== selectedStatus) return false;
      return true;
    });

    var container = document.getElementById('submissionsListContainer');
    if (!subs.length) {
      container.innerHTML = '<div class="card empty-state" style="grid-column: 1 / -1;">' + escapeHTML(t('noSubmissions')) + '</div>';
      return;
    }

    container.innerHTML = subs.map(function (sub) {
      var student = (db.users || []).find(function (u) { return u.id === sub.studentId; });
      var course = getCourseById(db, sub.courseId);
      var isGraded = sub.status === 'graded';
      var statusBadge = isGraded
        ? '<span class="badge badge-success">' + escapeHTML(t('statusGraded')) + ' (' + sub.score + '%)</span>'
        : '<span class="badge badge-warning">' + escapeHTML(t('statusPendingReview')) + '</span>';
      var typeBadge = sub.type === 'speaking'
        ? '<span class="badge badge-info">' + escapeHTML(t('typeSpeaking')) + '</span>'
        : '<span class="badge badge-primary">' + escapeHTML(t('typeAssignment')) + '</span>';

      return (
        '<article class="card submission-card">' +
          '<div class="group-card-top">' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
              (course ? '<span class="badge badge-primary">' + escapeHTML(course.level) + '</span>' : '') +
              typeBadge +
            '</div>' +
            statusBadge +
          '</div>' +
          '<div>' +
            '<h3 style="font-size:1.02rem;margin-bottom:4px;">' + escapeHTML(sub.title) + '</h3>' +
            '<div style="font-size:0.85rem;color:var(--text-muted);">' +
              escapeHTML((student ? student.name : sub.studentId) + ' • ' + formatDate(sub.submittedAt)) +
            '</div>' +
          '</div>' +
          (sub.audioNote || sub.audioDuration ? (
            '<div class="audio-preview-box">' +
              '<span>' + escapeHTML(sub.audioNote || '') + '</span>' +
              (sub.audioDuration ? '<span class="badge badge-primary">' + escapeHTML(sub.audioDuration) + '</span>' : '') +
            '</div>'
          ) : '') +
          (sub.content ? '<p style="font-size:0.875rem;color:var(--text-muted);">' + escapeHTML(sub.content) + '</p>' : '') +
          (isGraded && sub.feedback ? (
            '<div class="private-note-item" style="margin-bottom:0;">' +
              '<strong>' + escapeHTML(t('scoreLabel') + sub.score + '/100') + '</strong><br>' +
              escapeHTML(sub.feedback) +
            '</div>'
          ) : '') +
          '<div class="group-card-footer">' +
            '<button type="button" class="btn btn-primary btn-sm btn-open-grade" data-sub-id="' + escapeHTML(sub.id) + '">' +
              escapeHTML(isGraded ? t('editGradeBtn') : t('gradeBtn')) +
            '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    container.querySelectorAll('.btn-open-grade').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openGradeModal(btn.getAttribute('data-sub-id'));
      });
    });
  }

  function openGradeModal(subId) {
    var db = Store.getDB();
    var sub = (db.submissions || []).find(function (s) { return s.id === subId; });
    if (!sub) return;

    var student = (db.users || []).find(function (u) { return u.id === sub.studentId; });
    document.getElementById('gradeSubId').value = sub.id;
    document.getElementById('gradeSubMeta').textContent = (student ? student.name + ' — ' : '') + sub.title;
    document.getElementById('gradeScore').value = sub.score != null ? sub.score : '';
    document.getElementById('gradeFeedback').value = sub.feedback || '';
    openModal('gradeModalBackdrop');
  }

  /* --------------------------------------------------------------------------
     Section 6: Admin Messages
     -------------------------------------------------------------------------- */
  function renderMessagesSection(db, teacher) {
    var staff = (db.users || []).filter(function (u) {
      return u.role === 'admin' || u.role === 'supervisor';
    });

    var recipientSelect = document.getElementById('msgRecipientId');
    var prevRecipient = recipientSelect.value;
    recipientSelect.innerHTML = staff.map(function (u) {
      var roleLabel = u.role === 'admin' ? t('roleAdmin') : t('roleSupervisor');
      return '<option value="' + escapeHTML(u.id) + '">' + escapeHTML(u.name + ' (' + roleLabel + ')') + '</option>';
    }).join('');
    if (prevRecipient && staff.some(function (u) { return u.id === prevRecipient; })) {
      recipientSelect.value = prevRecipient;
    }

    var thread = (db.internalMessages || []).filter(function (m) {
      return m.fromId === teacher.id || m.toId === teacher.id;
    }).sort(function (a, b) {
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    });

    var container = document.getElementById('messagesThreadContainer');
    if (!thread.length) {
      container.innerHTML = '<div class="empty-state">' + escapeHTML(t('noMessages')) + '</div>';
      return;
    }

    container.innerHTML = thread.map(function (m) {
      var isMine = m.fromId === teacher.id;
      var sender = (db.users || []).find(function (u) { return u.id === m.fromId; });
      var senderName = isMine ? t('youLabel') : (sender ? sender.name : m.fromId);
      return (
        '<div class="msg-bubble ' + (isMine ? 'mine' : '') + '">' +
          '<div class="msg-bubble-meta">' +
            '<span>' + escapeHTML(senderName) + '</span>' +
            '<span>' + escapeHTML(formatDate(m.createdAt)) + '</span>' +
          '</div>' +
          '<div>' + escapeHTML(m.text) + '</div>' +
        '</div>'
      );
    }).join('');
  }

  /* --------------------------------------------------------------------------
     Navigation & Full Render
     -------------------------------------------------------------------------- */
  function switchSection(sectionKey) {
    document.querySelectorAll('.sidebar-link').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-section') === sectionKey);
    });
    document.querySelectorAll('.dashboard-section').forEach(function (sec) {
      sec.style.display = sec.id === 'section-' + sectionKey ? 'block' : 'none';
    });
  }

  function renderAll() {
    var db = Store.getDB();
    var teacher = getFreshTeacher(db);
    applyTranslations();
    renderNotifications(db, teacher);
    renderGroupsSection(db, teacher);
    renderLecturesSection(db, teacher);
    renderStudentsSection(db, teacher);
    renderExamsSection(db, teacher);
    renderSubmissionsSection(db, teacher);
    renderMessagesSection(db, teacher);
  }

  /* --------------------------------------------------------------------------
     Event Wiring
     -------------------------------------------------------------------------- */
  function bindEvents() {
    // Sidebar navigation
    document.querySelectorAll('.sidebar-link').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchSection(btn.getAttribute('data-section'));
      });
    });

    // Top utility controls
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

    document.getElementById('btnLogout').addEventListener('click', function () {
      Store.logout();
      window.location.href = 'teacher-login.html';
    });

    // Notifications dropdown
    var btnNotif = document.getElementById('btnNotif');
    var notifDropdown = document.getElementById('notifDropdown');
    btnNotif.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = notifDropdown.classList.toggle('open');
      btnNotif.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (isOpen) markNotificationsRead();
    });

    document.addEventListener('click', function (e) {
      if (!notifDropdown.contains(e.target) && e.target !== btnNotif) {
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
        if (e.target === backdrop) backdrop.classList.remove('open');
      });
    });

    // Section 1: Filter & New Group Request & Quick Announcement
    document.getElementById('groupsCourseFilter').addEventListener('change', function () {
      var db = Store.getDB();
      renderGroupsSection(db, getFreshTeacher(db));
    });

    document.getElementById('btnOpenNewGroupModal').addEventListener('click', function () {
      var db = Store.getDB();
      var select = document.getElementById('newGroupCourseId');
      select.innerHTML = (db.courses || []).map(function (c) {
        return '<option value="' + escapeHTML(c.id) + '">' + escapeHTML(c.level + ' — ' + c.title) + '</option>';
      }).join('');
      document.getElementById('newGroupForm').reset();
      openModal('newGroupModalBackdrop');
    });

    document.getElementById('newGroupForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var db = Store.getDB();
      var teacher = getFreshTeacher(db);
      var courseId = document.getElementById('newGroupCourseId').value;
      var name = document.getElementById('newGroupName').value.trim();
      var schedule = document.getElementById('newGroupSchedule').value.trim();
      if (!courseId || !name || !schedule) return;

      db.groups = db.groups || [];
      db.groups.push({
        id: 'g-' + Date.now(),
        courseId: courseId,
        teacherId: teacher.id,
        name: name,
        schedule: schedule,
        status: 'pending',
        studentIds: []
      });
      Store.saveDB(db);
      Store.logActivity(teacher.name, 'teacher', 'طلب إنشاء مجموعة جديدة: "' + name + '"');
      Store.showToast(t('groupRequestedToast'), 'success');
      closeModal('newGroupModalBackdrop');
      renderAll();
    });

    document.getElementById('quickAnnouncementForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var db = Store.getDB();
      var teacher = getFreshTeacher(db);
      var groupId = document.getElementById('annGroupId').value;
      var title = document.getElementById('annTitle').value.trim();
      var body = document.getElementById('annBody').value.trim();
      var group = (db.groups || []).find(function (g) { return g.id === groupId && g.teacherId === teacher.id; });
      if (!group || !title || !body) return;

      db.announcements = db.announcements || [];
      db.announcements.unshift({
        id: 'ann-' + Date.now(),
        title: title,
        body: body,
        audience: 'group',
        groupId: group.id,
        courseId: group.courseId,
        authorId: teacher.id,
        createdAt: new Date().toISOString()
      });

      db.notifications = db.notifications || [];
      (group.studentIds || []).forEach(function (sid) {
        db.notifications.unshift({
          id: 'notif-' + Date.now() + '-' + sid,
          userId: sid,
          text: '[' + group.name + '] ' + title + ': ' + body,
          read: false,
          createdAt: new Date().toISOString()
        });
      });

      Store.saveDB(db);
      Store.logActivity(teacher.name, 'teacher', 'إرسال إعلان لمجموعة "' + group.name + '": ' + title);
      Store.showToast(t('annSentToast'), 'success');
      document.getElementById('quickAnnouncementForm').reset();
      renderAll();
    });

    // Section 2: Lectures
    document.getElementById('lecturesCourseFilter').addEventListener('change', function () {
      var db = Store.getDB();
      renderLecturesSection(db, getFreshTeacher(db));
    });

    document.getElementById('btnOpenLectureModal').addEventListener('click', function () {
      openLectureModal(document.getElementById('lecturesCourseFilter').value, '');
    });

    document.getElementById('lectureForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var db = Store.getDB();
      var teacher = getFreshTeacher(db);
      var courseId = document.getElementById('lecCourseId').value;
      var editId = document.getElementById('editLectureId').value;
      var title = document.getElementById('lecTitle').value.trim();
      var description = document.getElementById('lecDesc').value.trim();
      var duration = document.getElementById('lecDuration').value.trim();
      var isFree = document.getElementById('lecIsFree').value === 'true';
      var pdfUrl = document.getElementById('lecPdfUrl').value.trim();
      var scheduledVal = document.getElementById('lecScheduledAt').value;
      var scheduledAt = scheduledVal ? new Date(scheduledVal).toISOString() : new Date().toISOString();

      var course = getCourseById(db, courseId);
      if (!course || !title) return;
      course.lectures = course.lectures || [];

      if (editId) {
        var existing = course.lectures.find(function (l) { return l.id === editId; });
        if (existing) {
          existing.title = title;
          existing.description = description;
          existing.duration = duration;
          existing.isFree = isFree;
          existing.pdfUrl = pdfUrl;
          existing.scheduledAt = scheduledAt;
        }
        Store.saveDB(db);
        Store.logActivity(teacher.name, 'teacher', 'تعديل المحاضرة "' + title + '" في ' + course.title);
      } else {
        course.lectures.push({
          id: 'lec-' + Date.now(),
          title: title,
          description: description,
          isFree: isFree,
          pdfUrl: pdfUrl,
          scheduledAt: scheduledAt,
          duration: duration
        });
        Store.saveDB(db);
        Store.logActivity(teacher.name, 'teacher', 'إضافة محاضرة "' + title + '" إلى ' + course.title);
      }

      document.getElementById('lecturesCourseFilter').value = courseId;
      Store.showToast(t('lectureSavedToast'), 'success');
      closeModal('lectureModalBackdrop');
      renderLecturesSection(Store.getDB(), teacher);
    });

    // Section 3: Students & Attendance
    document.getElementById('studentsCourseFilter').addEventListener('change', function () {
      var db = Store.getDB();
      var teacher = getFreshTeacher(db);
      populateStudentsGroupFilter(db, teacher);
      renderStudentsTable(db, teacher);
    });

    document.getElementById('studentsGroupFilter').addEventListener('change', function () {
      var db = Store.getDB();
      renderStudentsTable(db, getFreshTeacher(db));
    });

    document.getElementById('privateNoteForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var db = Store.getDB();
      var teacher = getFreshTeacher(db);
      var studentId = document.getElementById('noteStudentId').value;
      var text = document.getElementById('privateNoteText').value.trim();
      if (!studentId || !text) return;

      db.privateTeacherNotes = db.privateTeacherNotes || [];
      db.privateTeacherNotes.unshift({
        id: 'ptn-' + Date.now(),
        teacherId: teacher.id,
        studentId: studentId,
        text: text,
        createdAt: new Date().toISOString()
      });

      Store.saveDB(db);
      Store.logActivity(teacher.name, 'teacher', 'إضافة ملاحظة سرية للطالب (' + studentId + ')');
      Store.showToast(t('noteSavedToast'), 'success');
      openPrivateNoteModal(studentId);
    });

    document.getElementById('btnOpenAddStudentModal').addEventListener('click', openAddStudentModal);

    document.getElementById('addStudentGroupId').addEventListener('change', function () {
      populateAddStudentUserOptions(Store.getDB());
    });

    document.getElementById('addStudentForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var db = Store.getDB();
      var teacher = getFreshTeacher(db);
      var groupId = document.getElementById('addStudentGroupId').value;
      var studentId = document.getElementById('addStudentUserId').value;
      if (!groupId || !studentId) return;

      var group = (db.groups || []).find(function (g) { return g.id === groupId && g.teacherId === teacher.id; });
      if (!group) return;

      group.studentIds = group.studentIds || [];
      if (group.studentIds.indexOf(studentId) === -1) {
        group.studentIds.push(studentId);
      }
      var student = (db.users || []).find(function (u) { return u.id === studentId; });
      Store.saveDB(db);
      Store.logActivity(
        teacher.name,
        'teacher',
        'إضافة الطالب "' + (student ? student.name : studentId) + '" إلى مجموعة "' + group.name + '"'
      );
      Store.showToast(t('studentAddedToast'), 'success');
      closeModal('addStudentModalBackdrop');
      renderAll();
    });

    // Section 4: Exams
    document.getElementById('examsCourseFilter').addEventListener('change', function () {
      var db = Store.getDB();
      renderExamsSection(db, getFreshTeacher(db));
    });

    document.getElementById('btnOpenExamModal').addEventListener('click', openExamModal);
    document.getElementById('btnAddMcqQuestion').addEventListener('click', addMcqQuestionBlock);

    document.getElementById('createExamForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var db = Store.getDB();
      var teacher = getFreshTeacher(db);
      var courseId = document.getElementById('examCourseId').value;
      var type = document.getElementById('examType').value;
      var title = document.getElementById('examTitle').value.trim();
      var scheduledVal = document.getElementById('examScheduledAt').value;
      var durationMinutes = parseInt(document.getElementById('examDuration').value, 10) || 20;
      var passingScore = parseInt(document.getElementById('examPassingScore').value, 10) || 70;

      var blocks = [].slice.call(document.getElementById('mcqQuestionsBuilder').children);
      if (!blocks.length) {
        Store.showToast(t('needOneQuestion'), 'warning');
        return;
      }

      var questions = [];
      for (var i = 0; i < blocks.length; i++) {
        var b = blocks[i];
        var qText = b.querySelector('.mcq-question-text').value.trim();
        var opts = [].slice.call(b.querySelectorAll('.mcq-opt')).map(function (inp) {
          return inp.value.trim();
        });
        var correctIdx = parseInt(b.querySelector('.mcq-correct-idx').value, 10) || 0;
        if (!qText || opts.some(function (o) { return !o; })) {
          Store.showToast(t('fillAllQuestions'), 'warning');
          return;
        }
        questions.push({
          question: qText,
          options: opts,
          correctIndex: correctIdx
        });
      }

      db.exams = db.exams || [];
      db.exams.push({
        id: 'ex-' + Date.now(),
        courseId: courseId,
        teacherId: teacher.id,
        type: type,
        title: title,
        scheduledAt: scheduledVal ? new Date(scheduledVal).toISOString() : new Date().toISOString(),
        durationMinutes: durationMinutes,
        passingScore: passingScore,
        questions: questions
      });

      Store.saveDB(db);
      Store.logActivity(teacher.name, 'teacher', 'إنشاء امتحان "' + title + '" (' + questions.length + ' أسئلة)');
      Store.showToast(t('examSavedToast'), 'success');
      closeModal('examModalBackdrop');
      renderExamsSection(Store.getDB(), teacher);
    });

    // Section 5: Submissions
    document.getElementById('subsCourseFilter').addEventListener('change', function () {
      var db = Store.getDB();
      renderSubmissionsSection(db, getFreshTeacher(db));
    });

    document.getElementById('subsStatusFilter').addEventListener('change', function () {
      var db = Store.getDB();
      renderSubmissionsSection(db, getFreshTeacher(db));
    });

    document.getElementById('gradeSubmissionForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var db = Store.getDB();
      var teacher = getFreshTeacher(db);
      var subId = document.getElementById('gradeSubId').value;
      var score = parseInt(document.getElementById('gradeScore').value, 10);
      var feedback = document.getElementById('gradeFeedback').value.trim();

      var sub = (db.submissions || []).find(function (s) { return s.id === subId; });
      if (!sub || isNaN(score)) return;

      sub.status = 'graded';
      sub.score = Math.max(0, Math.min(100, score));
      sub.feedback = feedback;
      sub.gradedAt = new Date().toISOString();

      db.notifications = db.notifications || [];
      db.notifications.unshift({
        id: 'notif-' + Date.now(),
        userId: sub.studentId,
        text: 'تم تقييم مهمتك "' + sub.title + '" بدرجة ' + sub.score + '/100.',
        read: false,
        createdAt: new Date().toISOString()
      });

      Store.saveDB(db);
      Store.logActivity(teacher.name, 'teacher', 'تقييم مهمة "' + sub.title + '" بدرجة ' + sub.score + '%');
      Store.showToast(t('gradeSavedToast'), 'success');
      closeModal('gradeModalBackdrop');
      renderAll();
    });

    // Section 6: Internal Messages
    document.getElementById('internalMessageForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var db = Store.getDB();
      var teacher = getFreshTeacher(db);
      var toId = document.getElementById('msgRecipientId').value;
      var text = document.getElementById('msgText').value.trim();
      if (!toId || !text) return;

      db.internalMessages = db.internalMessages || [];
      db.internalMessages.push({
        id: 'msg-' + Date.now(),
        fromId: teacher.id,
        toId: toId,
        text: text,
        createdAt: new Date().toISOString()
      });

      Store.saveDB(db);
      Store.logActivity(teacher.name, 'teacher', 'إرسال رسالة داخلية إلى الإدارة');
      Store.showToast(t('msgSentToast'), 'success');
      document.getElementById('msgText').value = '';
      renderMessagesSection(Store.getDB(), teacher);
    });
  }

  /* --------------------------------------------------------------------------
     Init
     -------------------------------------------------------------------------- */
  Store.initUI();
  bindEvents();
  renderAll();
})();
