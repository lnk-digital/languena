/* ==========================================================================
   Languena Language Academy — Placement Test Logic
   ========================================================================== */

(function () {
  'use strict';

  const Store = window.LanguenaStore;
  if (!Store) return;

  const I18N = {
    ar: {
      pageTitle: 'اختبار تحديد المستوى — أكاديمية Languena للغات',
      navTitle: 'Languena — تحديد المستوى',
      themeToggle: 'المظهر',
      fontToggle: 'الخط',
      navCourses: 'الكورسات',
      navHome: 'الرئيسية',
      navStudentLogin: 'دخول الطلاب',
      navDashboard: 'لوحة التحكم',
      introTitle: 'اختبار تحديد مستوى اللغة الإنجليزية',
      introSubtitle: 'تقييم سريع ودقيق يحدد مستواك الحالي وفق الإطار الأوروبي (CEFR) ويرشح لك الكورس الأنسب للبدء.',
      pillQuestions: '10 أسئلة اختيار من متعدد',
      pillGrading: 'تصحيح تلقائي فوري',
      pillFree: 'مجاني بالكامل',
      startBtn: 'ابدأ الاختبار',
      prevBtn: 'السابق',
      nextBtn: 'التالي',
      finishBtn: 'إنهاء الاختبار',
      counterTpl: 'السؤال {current} من {total}',
      unansweredWarning: 'يرجى الإجابة عن جميع الأسئلة قبل إنهاء الاختبار. تم تمييز الأسئلة غير المجاب عنها.',
      recommendedBadgeTpl: 'المستوى المقترح: {level}',
      scoreLineTpl: 'النتيجة: {score} / {total}',
      resultDescTpl: 'بناءً على إجاباتك، نوصي بالبدء في المستوى {level} لبناء تقدم متوازن ومستمر.',
      savedToAccountNote: 'تم حفظ مستواك في حسابك',
      recommendedCourseLabel: 'الكورس المناسب لمستواك',
      openCourseBtn: 'افتح الكورس المناسب لمستواك',
      restartBtn: 'إعادة الاختبار',
      currency: 'ج.م',
      billingMonthly: 'شهري',
      billingOneTime: 'مرة واحدة',
      billingFree: 'مجاني'
    },
    en: {
      pageTitle: 'Placement Test — Languena Language Academy',
      navTitle: 'Languena — Placement Test',
      themeToggle: 'Theme',
      fontToggle: 'Font',
      navCourses: 'Courses',
      navHome: 'Home',
      navStudentLogin: 'Student Login',
      navDashboard: 'Dashboard',
      introTitle: 'English Placement Test',
      introSubtitle: 'A quick, accurate assessment to pinpoint your CEFR level and recommend the right course for you.',
      pillQuestions: '10 Multiple-Choice Questions',
      pillGrading: 'Instant Auto-Grading',
      pillFree: '100% Free',
      startBtn: 'Start Test',
      prevBtn: 'Previous',
      nextBtn: 'Next',
      finishBtn: 'Finish Test',
      counterTpl: 'Question {current} of {total}',
      unansweredWarning: 'Please answer all questions before finishing the test. Unanswered questions are highlighted.',
      recommendedBadgeTpl: 'Recommended Level: {level}',
      scoreLineTpl: 'Score: {score} / {total}',
      resultDescTpl: 'Based on your answers, we recommend starting at level {level} for steady progress.',
      savedToAccountNote: 'Your level has been saved to your account',
      recommendedCourseLabel: 'Recommended Course for Your Level',
      openCourseBtn: 'Open Your Recommended Course',
      restartBtn: 'Retake Test',
      currency: 'EGP',
      billingMonthly: 'Monthly',
      billingOneTime: 'One-time',
      billingFree: 'Free'
    }
  };

  const COURSE_EN = {
    'c-a1': 'Level A1 — Beginner Foundation',
    'c-a2': 'Level A2 — Pre-Intermediate',
    'c-b1': 'Level B1 — Intermediate',
    'c-b2': 'Level B2 — Upper-Intermediate',
    'c-c1': 'Level C1 — Advanced',
    'c-c2': 'Level C2 — Mastery & Fluency'
  };

  const state = {
    questions: [],
    currentIndex: 0,
    answers: [],
    view: 'intro', // 'intro' | 'quiz' | 'result'
    showUnansweredHighlight: false,
    result: null
  };

  const els = {
    langLabel: document.getElementById('langLabel'),
    navAuthBtn: document.getElementById('navAuthBtn'),
    btnToggleTheme: document.getElementById('btnToggleTheme'),
    btnCycleFont: document.getElementById('btnCycleFont'),
    btnToggleLang: document.getElementById('btnToggleLang'),
    introView: document.getElementById('introView'),
    quizView: document.getElementById('quizView'),
    resultView: document.getElementById('resultView'),
    btnStartTest: document.getElementById('btnStartTest'),
    quizCounter: document.getElementById('quizCounter'),
    quizPercent: document.getElementById('quizPercent'),
    quizProgressFill: document.getElementById('quizProgressFill'),
    quizDots: document.getElementById('quizDots'),
    questionBox: document.getElementById('questionBox'),
    questionText: document.getElementById('questionText'),
    optionsList: document.getElementById('optionsList'),
    quizWarningMsg: document.getElementById('quizWarningMsg'),
    btnPrevQuestion: document.getElementById('btnPrevQuestion'),
    btnNextQuestion: document.getElementById('btnNextQuestion'),
    resultLevelBadge: document.getElementById('resultLevelBadge'),
    resultScoreLine: document.getElementById('resultScoreLine'),
    resultDesc: document.getElementById('resultDesc'),
    resultSaveNote: document.getElementById('resultSaveNote'),
    recommendedCourseCard: document.getElementById('recommendedCourseCard'),
    recCourseImg: document.getElementById('recCourseImg'),
    recCourseTitle: document.getElementById('recCourseTitle'),
    recCoursePrice: document.getElementById('recCoursePrice'),
    btnOpenRecommended: document.getElementById('btnOpenRecommended'),
    btnRestartTest: document.getElementById('btnRestartTest')
  };

  function getLang() {
    return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'ar';
  }

  function t(key) {
    const lang = getLang();
    return (I18N[lang] && I18N[lang][key]) || I18N.ar[key] || key;
  }

  function mapScoreToLevel(score) {
    if (score <= 2) return { level: 'A1', courseId: 'c-a1' };
    if (score <= 4) return { level: 'A2', courseId: 'c-a2' };
    if (score <= 6) return { level: 'B1', courseId: 'c-b1' };
    if (score <= 8) return { level: 'B2', courseId: 'c-b2' };
    if (score === 9) return { level: 'C1', courseId: 'c-c1' };
    return { level: 'C2', courseId: 'c-c2' };
  }

  function updateNavAuth() {
    const user = Store.getCurrentUser();
    if (user && user.role === 'student') {
      els.navAuthBtn.href = 'student.html';
      els.navAuthBtn.textContent = t('navDashboard');
    } else {
      els.navAuthBtn.href = 'student-login.html';
      els.navAuthBtn.textContent = t('navStudentLogin');
    }
  }

  function applyStaticTranslations() {
    const lang = getLang();
    document.title = t('pageTitle');
    els.langLabel.textContent = lang === 'ar' ? 'EN' : 'AR';

    const nodes = document.querySelectorAll('[data-i18n]');
    nodes.forEach(function (node) {
      const key = node.getAttribute('data-i18n');
      if (key) {
        node.textContent = t(key);
      }
    });

    updateNavAuth();
  }

  function setView(viewName) {
    state.view = viewName;
    els.introView.classList.toggle('active', viewName === 'intro');
    els.quizView.classList.toggle('active', viewName === 'quiz');
    els.resultView.classList.toggle('active', viewName === 'result');
  }

  function loadQuestions() {
    const db = Store.getDB();
    state.questions = Array.isArray(db.placementQuestions) ? db.placementQuestions : [];
    state.answers = new Array(state.questions.length).fill(null);
    state.currentIndex = 0;
    state.showUnansweredHighlight = false;
    state.result = null;
  }

  function renderQuiz() {
    const total = state.questions.length;
    if (!total) return;

    const idx = state.currentIndex;
    const q = state.questions[idx];
    const selectedOption = state.answers[idx];
    const answeredCount = state.answers.filter(function (a) { return a !== null; }).length;
    const progressPct = Math.round((answeredCount / total) * 100);

    els.quizCounter.textContent = t('counterTpl')
      .replace('{current}', String(idx + 1))
      .replace('{total}', String(total));
    els.quizPercent.textContent = progressPct + '%';
    els.quizProgressFill.style.width = progressPct + '%';

    // Render clickable question dots
    els.quizDots.innerHTML = '';
    state.questions.forEach(function (_, dotIndex) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'quiz-dot';
      dot.textContent = String(dotIndex + 1);

      if (dotIndex === idx) {
        dot.classList.add('current');
      } else if (state.answers[dotIndex] !== null) {
        dot.classList.add('answered');
      } else if (state.showUnansweredHighlight) {
        dot.classList.add('unanswered-alert');
      }

      dot.addEventListener('click', function () {
        state.currentIndex = dotIndex;
        renderQuiz();
      });

      els.quizDots.appendChild(dot);
    });

    // Highlight current question box if unanswered warning is active
    const isCurrentUnanswered = state.showUnansweredHighlight && selectedOption === null;
    els.questionBox.classList.toggle('unanswered-highlight', isCurrentUnanswered);

    els.questionText.textContent = q.question;

    // Render options
    els.optionsList.innerHTML = '';
    q.options.forEach(function (optText, optIndex) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-card' + (selectedOption === optIndex ? ' selected' : '');
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', selectedOption === optIndex ? 'true' : 'false');

      const radio = document.createElement('span');
      radio.className = 'option-radio';
      radio.setAttribute('aria-hidden', 'true');

      const label = document.createElement('span');
      label.textContent = optText;

      btn.appendChild(radio);
      btn.appendChild(label);

      btn.addEventListener('click', function () {
        state.answers[idx] = optIndex;
        if (state.answers.every(function (a) { return a !== null; })) {
          state.showUnansweredHighlight = false;
        }
        renderQuiz();
      });

      els.optionsList.appendChild(btn);
    });

    // Warning banner
    const hasUnanswered = state.answers.some(function (a) { return a === null; });
    if (state.showUnansweredHighlight && hasUnanswered) {
      els.quizWarningMsg.textContent = t('unansweredWarning');
      els.quizWarningMsg.classList.add('visible');
    } else {
      els.quizWarningMsg.classList.remove('visible');
    }

    // Navigation buttons
    els.btnPrevQuestion.disabled = idx === 0;
    els.btnNextQuestion.textContent = idx === total - 1 ? t('finishBtn') : t('nextBtn');
  }

  function formatCoursePrice(course) {
    if (!course) return '';
    if (!course.price || course.price <= 0) return t('billingFree');
    const period = course.billingType === 'monthly' ? t('billingMonthly') : t('billingOneTime');
    return course.price + ' ' + t('currency') + ' / ' + period;
  }

  function saveStudentLevelIfLoggedIn(level, score, total) {
    const currentUser = Store.getCurrentUser();
    if (!currentUser || currentUser.role !== 'student') {
      return false;
    }

    const db = Store.getDB();
    const userIndex = (db.users || []).findIndex(function (u) {
      return u.id === currentUser.id;
    });

    if (userIndex !== -1) {
      db.users[userIndex].level = level;
      db.users[userIndex].lastActiveAt = new Date().toISOString();
      Store.saveDB(db);
      Store.setCurrentUser(db.users[userIndex]);
    } else {
      currentUser.level = level;
      Store.setCurrentUser(currentUser);
    }

    Store.logActivity(
      currentUser.name,
      'student',
      'أتم اختبار تحديد المستوى بنتيجة ' + score + '/' + total + ' (المستوى المقترح: ' + level + ')'
    );

    return true;
  }

  function renderResult() {
    if (!state.result) return;

    const lang = getLang();
    const { score, total, level, courseId, savedToAccount } = state.result;
    const db = Store.getDB();
    const course = (db.courses || []).find(function (c) { return c.id === courseId; });

    els.resultLevelBadge.textContent = t('recommendedBadgeTpl').replace('{level}', level);
    els.resultScoreLine.textContent = t('scoreLineTpl')
      .replace('{score}', String(score))
      .replace('{total}', String(total));
    els.resultDesc.textContent = t('resultDescTpl').replace('{level}', level);

    if (savedToAccount) {
      els.resultSaveNote.textContent = t('savedToAccountNote');
      els.resultSaveNote.classList.add('visible');
    } else {
      els.resultSaveNote.classList.remove('visible');
    }

    if (course) {
      els.recommendedCourseCard.style.display = 'flex';
      els.recCourseImg.src = course.image;
      els.recCourseImg.alt = lang === 'en' && COURSE_EN[course.id] ? COURSE_EN[course.id] : course.title;
      els.recCourseTitle.textContent = lang === 'en' && COURSE_EN[course.id] ? COURSE_EN[course.id] : course.title;
      els.recCoursePrice.textContent = formatCoursePrice(course);
      els.btnOpenRecommended.href = 'course-details.html?id=' + encodeURIComponent(course.id);
    } else {
      els.recommendedCourseCard.style.display = 'none';
      els.btnOpenRecommended.href = 'courses.html';
    }
  }

  function finishQuiz() {
    const firstUnanswered = state.answers.findIndex(function (a) { return a === null; });
    if (firstUnanswered !== -1) {
      state.showUnansweredHighlight = true;
      state.currentIndex = firstUnanswered;
      renderQuiz();
      Store.showToast(t('unansweredWarning'), 'warning');
      return;
    }

    let score = 0;
    state.questions.forEach(function (q, index) {
      if (state.answers[index] === q.correctIndex) {
        score += 1;
      }
    });

    const total = state.questions.length;
    const mapping = mapScoreToLevel(score);
    const savedToAccount = saveStudentLevelIfLoggedIn(mapping.level, score, total);

    state.result = {
      score: score,
      total: total,
      level: mapping.level,
      courseId: mapping.courseId,
      savedToAccount: savedToAccount
    };

    setView('result');
    renderResult();
  }

  function bindEvents() {
    els.btnToggleTheme.addEventListener('click', function () {
      Store.toggleTheme();
    });

    els.btnCycleFont.addEventListener('click', function () {
      Store.cycleFontSize();
    });

    els.btnToggleLang.addEventListener('click', function () {
      Store.toggleLang();
      applyStaticTranslations();
      if (state.view === 'quiz') renderQuiz();
      if (state.view === 'result') renderResult();
    });

    els.btnStartTest.addEventListener('click', function () {
      loadQuestions();
      setView('quiz');
      renderQuiz();
    });

    els.btnPrevQuestion.addEventListener('click', function () {
      if (state.currentIndex > 0) {
        state.currentIndex -= 1;
        renderQuiz();
      }
    });

    els.btnNextQuestion.addEventListener('click', function () {
      if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex += 1;
        renderQuiz();
      } else {
        finishQuiz();
      }
    });

    els.btnRestartTest.addEventListener('click', function () {
      loadQuestions();
      setView('quiz');
      renderQuiz();
    });
  }

  function init() {
    applyStaticTranslations();
    loadQuestions();
    setView('intro');
    bindEvents();
  }

  init();
})();
