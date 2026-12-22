/* ==========================================================================
   Languena Language Academy — Course Details & Lecture Modal
   ========================================================================== */

(function () {
  'use strict';

  const Store = window.LanguenaStore;
  if (!Store) return;

  const I18N = {
    ar: {
      pageTitleSuffix: 'أكاديمية Languena للغات',
      navTitle: 'Languena — الكورس',
      themeToggle: 'المظهر',
      fontToggle: 'الخط',
      navCourses: 'الكورسات',
      navHome: 'الرئيسية',
      navStudentLogin: 'دخول الطلاب',
      navDashboard: 'لوحة التحكم',
      backToCourses: 'رجوع للكورسات',
      teacherPrefix: 'المعلم:',
      lecturesCount: 'محاضرة',
      billingMonthly: 'شهري',
      billingOneTime: 'مرة واحدة',
      billingFree: 'مجاني',
      currency: 'ج.م',
      enrolledBadge: 'مشترك',
      pendingBadge: 'قيد المراجعة',
      subscribeBtn: 'اشتراك',
      progressLabel: 'نسبة الإنجاز',
      joinWhatsappBtn: 'الانضمام لجروب المجموعة',
      whatsappOpenedToast: 'تم فتح رابط جروب المجموعة',
      lecturesSectionTitle: 'محتوى الكورس والمحاضرات',
      freeBadge: 'مجانية',
      openBtn: 'فتح',
      lockedToast: 'هذه المحاضرة متاحة للمشتركين فقط',
      lecturePrefix: 'محاضرة',
      playLectureBtn: 'تشغيل المحاضرة',
      downloadPdfBtn: 'تحميل ملف PDF',
      playbackActiveTitle: 'جاري تشغيل المحاضرة',
      playbackActiveDesc: 'تم بدء التشغيل بنجاح. يمكنك متابعة الدرس وتدوين ملاحظاتك بالأسفل.',
      playbackCompletedToast: 'تم تسجيل حضور المحاضرة وتحديث نسبة الإنجاز',
      pdfDownloadedToast: 'جاري تحميل ملف المحاضرة PDF',
      notesLabel: 'ملاحظاتك الشخصية على المحاضرة',
      notesPlaceholder: 'اكتب ملاحظاتك هنا...',
      saveNoteBtn: 'حفظ الملاحظة',
      noteSavedToast: 'تم حفظ الملاحظة بنجاح',
      notesLoginPrompt: 'سجّل الدخول بحساب الطالب لحفظ ملاحظاتك الشخصية.',
      closeBtn: 'إغلاق'
    },
    en: {
      pageTitleSuffix: 'Languena Language Academy',
      navTitle: 'Languena — Course',
      themeToggle: 'Theme',
      fontToggle: 'Font',
      navCourses: 'Courses',
      navHome: 'Home',
      navStudentLogin: 'Student Login',
      navDashboard: 'Dashboard',
      backToCourses: 'Back to Courses',
      teacherPrefix: 'Instructor:',
      lecturesCount: 'Lectures',
      billingMonthly: 'Monthly',
      billingOneTime: 'One-time',
      billingFree: 'Free',
      currency: 'EGP',
      enrolledBadge: 'Enrolled',
      pendingBadge: 'Under Review',
      subscribeBtn: 'Subscribe',
      progressLabel: 'Progress',
      joinWhatsappBtn: 'Join Group Chat',
      whatsappOpenedToast: 'Group chat link opened',
      lecturesSectionTitle: 'Course Lectures',
      freeBadge: 'Free',
      openBtn: 'Open',
      lockedToast: 'This lecture is available for enrolled students only',
      lecturePrefix: 'Lecture',
      playLectureBtn: 'Play Lecture',
      downloadPdfBtn: 'Download PDF',
      playbackActiveTitle: 'Playing Lecture',
      playbackActiveDesc: 'Playback started. You can follow the lesson and save your notes below.',
      playbackCompletedToast: 'Lecture marked completed and progress updated',
      pdfDownloadedToast: 'Downloading lecture PDF attachment',
      notesLabel: 'Your personal notes for this lecture',
      notesPlaceholder: 'Write your notes here...',
      saveNoteBtn: 'Save Note',
      noteSavedToast: 'Note saved successfully',
      notesLoginPrompt: 'Sign in with your student account to save personal notes.',
      closeBtn: 'Close'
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
    courseId: 'c-a1',
    activeLectureId: null,
    activeLectureNumber: 1
  };

  function getLang() {
    return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'ar';
  }

  function t(key) {
    const lang = getLang();
    return (I18N[lang] && I18N[lang][key]) || I18N.ar[key] || key;
  }

  function getCourseLocalized(course) {
    if (getLang() === 'en' && COURSE_EN[course.id]) {
      return COURSE_EN[course.id];
    }
    return {
      title: course.title,
      description: course.description
    };
  }

  function getLectureLocalizedTitle(lecture, index) {
    if (getLang() === 'en') {
      if (index === 0) {
        return 'Lecture 1 — Level Introduction & Core Concepts';
      }
      return 'Lecture ' + (index + 1) + ' — Practice & Level Skills';
    }
    return lecture.title;
  }

  function getLocalizedDuration(duration) {
    if (!duration) return '';
    if (getLang() === 'en') {
      return duration.replace('دقيقة', 'min');
    }
    return duration;
  }

  function formatBilling(billingType) {
    if (billingType === 'monthly') return t('billingMonthly');
    if (billingType === 'one-time') return t('billingOneTime');
    return t('billingFree');
  }

  function resolveCourseFromUrl(db) {
    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get('id');
    const courses = db.courses || [];
    const found = courses.find(function (c) { return c.id === requestedId; });
    if (found) return found;
    return courses.find(function (c) { return c.id === 'c-a1'; }) || courses[0] || null;
  }

  function getStudentContext(db, courseId) {
    const currentUser = Store.getCurrentUser();
    const isStudent = Boolean(currentUser && currentUser.role === 'student');
    if (!isStudent) {
      return {
        currentUser: currentUser,
        isStudent: false,
        enrollment: null,
        pendingPayment: null
      };
    }

    const enrollment = (db.enrollments || []).find(function (e) {
      return e.studentId === currentUser.id && e.courseId === courseId && e.status === 'active';
    }) || null;

    const pendingPayment = !enrollment ? (db.payments || []).find(function (p) {
      return p.studentId === currentUser.id && p.courseId === courseId && p.status === 'pending';
    }) || null : null;

    return {
      currentUser: currentUser,
      isStudent: true,
      enrollment: enrollment,
      pendingPayment: pendingPayment
    };
  }

  function updateNavAuthButton() {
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

  function applyStaticTranslations(course) {
    const lang = getLang();
    const loc = course ? getCourseLocalized(course) : null;
    document.title = loc ? (loc.title + ' — ' + t('pageTitleSuffix')) : t('pageTitleSuffix');

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    const langLabel = document.getElementById('langLabel');
    if (langLabel) {
      langLabel.textContent = lang === 'ar' ? 'EN' : 'AR';
    }

    updateNavAuthButton();
  }

  function renderCourseSummary(db, course, ctx) {
    const container = document.getElementById('courseSummarySection');
    if (!container || !course) return;

    const loc = getCourseLocalized(course);
    const lecturesCount = (course.lectures || []).length;

    container.innerHTML = '';

    const card = document.createElement('article');
    card.className = 'course-summary-card';

    const thumb = document.createElement('img');
    thumb.className = 'course-summary-thumb';
    thumb.src = course.image;
    thumb.alt = loc.title;
    card.appendChild(thumb);

    const body = document.createElement('div');
    body.className = 'course-summary-body';

    // Top row: level badge + enrollment/pending status
    const top = document.createElement('div');
    top.className = 'course-summary-top';

    const badges = document.createElement('div');
    badges.className = 'course-summary-badges';

    const levelBadge = document.createElement('span');
    levelBadge.className = 'course-level-badge';
    levelBadge.textContent = course.level;
    badges.appendChild(levelBadge);

    if (ctx.enrollment) {
      const enrBadge = document.createElement('span');
      enrBadge.className = 'badge badge-success';
      enrBadge.textContent = t('enrolledBadge');
      badges.appendChild(enrBadge);
    } else if (ctx.pendingPayment) {
      const pendBadge = document.createElement('span');
      pendBadge.className = 'badge badge-warning';
      pendBadge.textContent = t('pendingBadge');
      badges.appendChild(pendBadge);
    }

    top.appendChild(badges);
    body.appendChild(top);

    // Title & Description
    const textWrap = document.createElement('div');
    const titleEl = document.createElement('h1');
    titleEl.className = 'course-summary-title';
    titleEl.textContent = loc.title;
    textWrap.appendChild(titleEl);

    const descEl = document.createElement('p');
    descEl.className = 'course-summary-desc';
    descEl.textContent = loc.description;
    textWrap.appendChild(descEl);
    body.appendChild(textWrap);

    // Meta row: teacher + lecture count
    const metaRow = document.createElement('div');
    metaRow.className = 'course-meta-row';

    const teacherItem = document.createElement('span');
    teacherItem.className = 'course-meta-item';
    teacherItem.innerHTML = t('teacherPrefix') + ' <strong></strong>';
    teacherItem.querySelector('strong').textContent = course.teacherName || 'Languena';
    metaRow.appendChild(teacherItem);

    const countItem = document.createElement('span');
    countItem.className = 'course-meta-item';
    countItem.innerHTML = '<strong>' + lecturesCount + '</strong> ' + t('lecturesCount');
    metaRow.appendChild(countItem);

    body.appendChild(metaRow);

    // Actions row: price + enrollment progress/WhatsApp OR subscribe link
    const actionsRow = document.createElement('div');
    actionsRow.className = 'course-summary-actions';

    const priceBox = document.createElement('div');
    const priceTag = document.createElement('span');
    priceTag.className = 'course-price-tag';
    priceTag.textContent = course.price + ' ' + t('currency') + ' ';
    priceBox.appendChild(priceTag);

    const billingSpan = document.createElement('span');
    billingSpan.className = 'course-price-billing';
    billingSpan.textContent = '/ ' + formatBilling(course.billingType);
    priceBox.appendChild(billingSpan);
    actionsRow.appendChild(priceBox);

    if (ctx.enrollment) {
      const progressVal = Math.min(100, Math.max(0, Number(ctx.enrollment.progress) || 0));

      const progBox = document.createElement('div');
      progBox.className = 'enrollment-progress-box';

      const progLabel = document.createElement('div');
      progLabel.className = 'enrollment-progress-label';
      progLabel.innerHTML = '<span>' + t('progressLabel') + '</span><strong>' + progressVal + '%</strong>';
      progBox.appendChild(progLabel);

      const progBar = document.createElement('div');
      progBar.className = 'progress-bar';
      const progFill = document.createElement('div');
      progFill.className = 'progress-bar-fill';
      progFill.style.width = progressVal + '%';
      progBar.appendChild(progFill);
      progBox.appendChild(progBar);

      actionsRow.appendChild(progBox);

      if (course.whatsappLink && ctx.enrollment.whatsappOpened === false) {
        const waBtn = document.createElement('button');
        waBtn.type = 'button';
        waBtn.className = 'btn btn-success btn-sm';
        waBtn.textContent = t('joinWhatsappBtn');
        waBtn.addEventListener('click', function () {
          handleOpenWhatsapp(course);
        });
        actionsRow.appendChild(waBtn);
      }
    } else if (!ctx.pendingPayment) {
      const subBtn = document.createElement('a');
      subBtn.href = 'courses.html';
      subBtn.className = 'btn btn-primary';
      subBtn.textContent = t('subscribeBtn');
      actionsRow.appendChild(subBtn);
    }

    body.appendChild(actionsRow);
    card.appendChild(body);
    container.appendChild(card);
  }

  function handleOpenWhatsapp(course) {
    const db = Store.getDB();
    const currentUser = Store.getCurrentUser();
    if (!currentUser) return;

    const enrollment = (db.enrollments || []).find(function (e) {
      return e.studentId === currentUser.id && e.courseId === course.id && e.status === 'active';
    });

    if (enrollment) {
      enrollment.whatsappOpened = true;
      Store.saveDB(db);
      Store.logActivity(currentUser.name, currentUser.role, 'انضم لجروب الواتساب لكورس ' + course.title);
    }

    window.open(course.whatsappLink, '_blank', 'noopener,noreferrer');
    Store.showToast(t('whatsappOpenedToast'), 'success');
    renderPage();
  }

  function renderLecturesList(course, ctx) {
    const listEl = document.getElementById('lecturesList');
    const countLabel = document.getElementById('lecturesCountLabel');
    if (!listEl || !course) return;

    const lectures = course.lectures || [];
    if (countLabel) {
      countLabel.textContent = lectures.length + ' ' + t('lecturesCount');
    }

    listEl.innerHTML = '';

    lectures.forEach(function (lecture, index) {
      const num = index + 1;
      const isUnlocked = Boolean(lecture.isFree || ctx.enrollment);

      const row = document.createElement('div');
      row.className = 'lecture-row';

      const main = document.createElement('div');
      main.className = 'lecture-row-main';

      const numBox = document.createElement('div');
      numBox.className = 'lecture-num';
      numBox.textContent = String(num);
      main.appendChild(numBox);

      const info = document.createElement('div');
      info.className = 'lecture-info';

      const titleLine = document.createElement('div');
      titleLine.className = 'lecture-title-line';

      const titleEl = document.createElement('span');
      titleEl.className = 'lecture-title';
      titleEl.textContent = getLectureLocalizedTitle(lecture, index);
      titleLine.appendChild(titleEl);

      if (lecture.isFree === true) {
        const freeBadge = document.createElement('span');
        freeBadge.className = 'badge badge-success';
        freeBadge.textContent = t('freeBadge');
        titleLine.appendChild(freeBadge);
      }

      info.appendChild(titleLine);

      if (lecture.duration) {
        const durEl = document.createElement('div');
        durEl.className = 'lecture-duration';
        durEl.textContent = getLocalizedDuration(lecture.duration);
        info.appendChild(durEl);
      }

      main.appendChild(info);
      row.appendChild(main);

      const actions = document.createElement('div');
      actions.className = 'lecture-row-actions';

      const openBtn = document.createElement('button');
      openBtn.type = 'button';
      openBtn.textContent = t('openBtn');

      if (isUnlocked) {
        openBtn.className = 'btn btn-outline btn-sm';
        openBtn.addEventListener('click', function () {
          openLectureModal(course, lecture, num);
        });
      } else {
        openBtn.className = 'btn btn-locked btn-sm';
        openBtn.addEventListener('click', function () {
          Store.showToast(t('lockedToast'), 'warning');
        });
      }

      actions.appendChild(openBtn);
      row.appendChild(actions);
      listEl.appendChild(row);
    });
  }

  function getSavedNote(db, studentId, courseId, lectureId) {
    const notes = db.studentNotes || [];
    return notes.find(function (n) {
      return n.studentId === studentId && n.courseId === courseId && n.lectureId === lectureId;
    }) || null;
  }

  function openLectureModal(course, lecture, num) {
    state.activeLectureId = lecture.id;
    state.activeLectureNumber = num;

    const db = Store.getDB();
    const ctx = getStudentContext(db, course.id);

    const modalTitle = document.getElementById('lectureModalTitle');
    const modalNum = document.getElementById('lectureModalNumber');
    const modalDur = document.getElementById('lectureModalDuration');
    const modalFree = document.getElementById('lectureModalFreeBadge');
    const btnPdf = document.getElementById('btnDownloadPdf');
    const playbackBox = document.getElementById('playbackStatusBox');
    const notesFormWrap = document.getElementById('notesFormWrap');
    const notesLoginHint = document.getElementById('notesLoginHint');
    const noteInput = document.getElementById('lectureNoteInput');

    if (modalTitle) modalTitle.textContent = getLectureLocalizedTitle(lecture, num - 1);
    if (modalNum) modalNum.textContent = t('lecturePrefix') + ' ' + num;
    if (modalDur) modalDur.textContent = getLocalizedDuration(lecture.duration);

    if (modalFree) {
      if (lecture.isFree === true) {
        modalFree.style.display = 'inline-flex';
        modalFree.textContent = t('freeBadge');
      } else {
        modalFree.style.display = 'none';
      }
    }

    if (btnPdf) {
      btnPdf.style.display = lecture.pdfUrl ? 'inline-flex' : 'none';
      btnPdf.onclick = function () {
        handleDownloadPdf(lecture);
      };
    }

    if (playbackBox) {
      playbackBox.classList.remove('visible');
    }

    if (ctx.isStudent && ctx.currentUser) {
      if (notesFormWrap) notesFormWrap.style.display = 'block';
      if (notesLoginHint) notesLoginHint.style.display = 'none';
      const existingNote = getSavedNote(db, ctx.currentUser.id, course.id, lecture.id);
      if (noteInput) {
        noteInput.value = existingNote ? existingNote.text : '';
      }
    } else {
      if (notesFormWrap) notesFormWrap.style.display = 'none';
      if (notesLoginHint) notesLoginHint.style.display = 'flex';
    }

    const backdrop = document.getElementById('lectureModalBackdrop');
    if (backdrop) {
      backdrop.classList.add('open');
    }
  }

  function closeLectureModal() {
    const backdrop = document.getElementById('lectureModalBackdrop');
    if (backdrop) {
      backdrop.classList.remove('open');
    }
    state.activeLectureId = null;
  }

  function handlePlayLecture() {
    const db = Store.getDB();
    const course = resolveCourseFromUrl(db);
    if (!course || !state.activeLectureId) return;

    const lecture = (course.lectures || []).find(function (l) {
      return l.id === state.activeLectureId;
    });
    if (!lecture) return;

    const playbackBox = document.getElementById('playbackStatusBox');
    const playbackTitle = document.getElementById('playbackStatusTitle');
    const playbackDesc = document.getElementById('playbackStatusDesc');

    if (playbackTitle) playbackTitle.textContent = t('playbackActiveTitle');
    if (playbackDesc) playbackDesc.textContent = t('playbackActiveDesc');
    if (playbackBox) playbackBox.classList.add('visible');

    const ctx = getStudentContext(db, course.id);
    if (ctx.isStudent && ctx.enrollment) {
      const enr = ctx.enrollment;
      if (!Array.isArray(enr.completedLectures)) {
        enr.completedLectures = [];
      }

      if (enr.completedLectures.indexOf(lecture.id) === -1) {
        enr.completedLectures.push(lecture.id);
      }

      const totalLectures = (course.lectures || []).length || 1;
      const computedProgress = Math.round((enr.completedLectures.length / totalLectures) * 100);
      enr.progress = Math.min(100, Math.max(Number(enr.progress) || 0, computedProgress));

      Store.saveDB(db);
      Store.logActivity(
        ctx.currentUser.name,
        ctx.currentUser.role,
        'شاهد المحاضرة ' + state.activeLectureNumber + ' في كورس ' + course.title
      );
      Store.showToast(t('playbackCompletedToast'), 'success');
      renderCourseSummary(db, course, getStudentContext(db, course.id));
    }
  }

  function handleDownloadPdf(lecture) {
    if (!lecture || !lecture.pdfUrl) return;
    Store.showToast(t('pdfDownloadedToast'), 'info');
  }

  function handleSaveNote() {
    const db = Store.getDB();
    const course = resolveCourseFromUrl(db);
    const currentUser = Store.getCurrentUser();
    const noteInput = document.getElementById('lectureNoteInput');

    if (!course || !state.activeLectureId || !currentUser || currentUser.role !== 'student' || !noteInput) {
      return;
    }

    const text = noteInput.value.trim();
    db.studentNotes = db.studentNotes || [];

    const existing = getSavedNote(db, currentUser.id, course.id, state.activeLectureId);
    if (existing) {
      existing.text = text;
      existing.updatedAt = new Date().toISOString();
    } else {
      db.studentNotes.push({
        id: 'sn-' + Date.now(),
        studentId: currentUser.id,
        courseId: course.id,
        lectureId: state.activeLectureId,
        text: text,
        createdAt: new Date().toISOString()
      });
    }

    Store.saveDB(db);
    Store.showToast(t('noteSavedToast'), 'success');
  }

  function renderPage() {
    const db = Store.getDB();
    const course = resolveCourseFromUrl(db);
    if (!course) return;

    state.courseId = course.id;
    const ctx = getStudentContext(db, course.id);

    applyStaticTranslations(course);
    renderCourseSummary(db, course, ctx);
    renderLecturesList(course, ctx);
  }

  function bindEvents() {
    const btnTheme = document.getElementById('btnToggleTheme');
    const btnFont = document.getElementById('btnCycleFont');
    const btnLang = document.getElementById('btnToggleLang');

    if (btnTheme) {
      btnTheme.addEventListener('click', function () {
        Store.toggleTheme();
      });
    }

    if (btnFont) {
      btnFont.addEventListener('click', function () {
        Store.cycleFontSize();
      });
    }

    if (btnLang) {
      btnLang.addEventListener('click', function () {
        Store.toggleLang();
        renderPage();
        if (state.activeLectureId) {
          const db = Store.getDB();
          const course = resolveCourseFromUrl(db);
          const lecture = course && (course.lectures || []).find(function (l) {
            return l.id === state.activeLectureId;
          });
          if (course && lecture) {
            openLectureModal(course, lecture, state.activeLectureNumber);
          }
        }
      });
    }

    const btnClose = document.getElementById('btnCloseLectureModal');
    const btnFooterClose = document.getElementById('btnFooterCloseModal');
    const backdrop = document.getElementById('lectureModalBackdrop');

    if (btnClose) btnClose.addEventListener('click', closeLectureModal);
    if (btnFooterClose) btnFooterClose.addEventListener('click', closeLectureModal);
    if (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) closeLectureModal();
      });
    }

    const btnPlay = document.getElementById('btnPlayLecture');
    if (btnPlay) {
      btnPlay.addEventListener('click', handlePlayLecture);
    }

    const btnSaveNote = document.getElementById('btnSaveNote');
    if (btnSaveNote) {
      btnSaveNote.addEventListener('click', handleSaveNote);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    Store.initUI();
    bindEvents();
    renderPage();
  });
})();
