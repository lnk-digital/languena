/* ==========================================================================
   Languena Language Academy — Unified LocalStorage State Engine
   Key: languena_db_v2
   ========================================================================== */

(function (global) {
  'use strict';

  const DB_KEY = 'languena_db_v2';
  const SESSION_KEY = 'languena_current_user';
  const UI_PREFS_KEY = 'languena_ui_prefs';

  function daysFromNowISO(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString();
  }

  function createRng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function pick(rng, arr) {
    return arr[Math.floor(rng() * arr.length)];
  }

  function randInt(rng, min, max) {
    return Math.floor(rng() * (max - min + 1)) + min;
  }

  const AR_MALE_NAMES = [
    'أحمد', 'محمد', 'عمر', 'يوسف', 'كريم', 'طارق', 'محمود', 'خالد', 'مصطفى', 'علي',
    'حسن', 'إبراهيم', 'عبدالله', 'زياد', 'آدم', 'مروان', 'ياسين', 'شريف', 'هشام', 'رامي'
  ];
  const AR_FEMALE_NAMES = [
    'سارة', 'مريم', 'نور', 'سلمى', 'منة', 'ندى', 'ياسمين', 'هنا', 'فرح', 'دينا'
  ];
  const EN_MALE_NAMES = [
    'Ahmed', 'Mohamed', 'Omar', 'Youssef', 'Karim', 'Tarek', 'Mahmoud', 'Khaled', 'Mostafa', 'Ali',
    'Hassan', 'Ibrahim', 'Abdallah', 'Ziad', 'Adam', 'Marwan', 'Yassin', 'Sherif', 'Hesham', 'Ramy'
  ];
  const EN_FEMALE_NAMES = [
    'Sara', 'Mariam', 'Nour', 'Salma', 'Menna', 'Nada', 'Yasmin', 'Hana', 'Farah', 'Dina'
  ];

  function generateUniqueName(rng, usedNames, preferLang) {
    for (let attempt = 0; attempt < 500; attempt++) {
      const lang = preferLang || (rng() < 0.55 ? 'ar' : 'en');
      const malePool = lang === 'ar' ? AR_MALE_NAMES : EN_MALE_NAMES;
      const femalePool = lang === 'ar' ? AR_FEMALE_NAMES : EN_FEMALE_NAMES;
      const isMaleFirst = rng() < 0.65;
      const firstName = isMaleFirst ? pick(rng, malePool) : pick(rng, femalePool);
      const fatherName = pick(rng, malePool);
      if (firstName === fatherName) continue;
      const fullName = firstName + ' ' + fatherName;
      if (!usedNames.has(fullName)) {
        usedNames.add(fullName);
        return { name: fullName, lang: lang, isMale: isMaleFirst };
      }
    }
    const langs = preferLang ? [preferLang] : ['ar', 'en'];
    for (let l = 0; l < langs.length; l++) {
      const lang = langs[l];
      const malePool = lang === 'ar' ? AR_MALE_NAMES : EN_MALE_NAMES;
      const firstPool = malePool.concat(lang === 'ar' ? AR_FEMALE_NAMES : EN_FEMALE_NAMES);
      for (let i = 0; i < firstPool.length; i++) {
        for (let j = 0; j < malePool.length; j++) {
          if (firstPool[i] === malePool[j]) continue;
          const fullName = firstPool[i] + ' ' + malePool[j];
          if (!usedNames.has(fullName)) {
            usedNames.add(fullName);
            return { name: fullName, lang: lang, isMale: i < malePool.length };
          }
        }
      }
    }
    throw new Error('Exhausted unique name combinations');
  }

  function buildLectures(prefix, firstTitle, count, duration) {
    const list = [];
    for (let i = 1; i <= count; i++) {
      list.push({
        id: 'lec-' + prefix + '-' + i,
        title: i === 1 ? firstTitle : 'المحاضرة ' + i + ' — تطبيقات ومهارات المستوى',
        isFree: i === 1,
        pdfUrl: 'assets/' + prefix + '-lesson-' + i + '.pdf',
        scheduledAt: daysFromNowISO(i * 2 - 4),
        duration: duration
      });
    }
    return list;
  }

  function buildSeedData() {
    const rng = createRng(20261223);
    const usedNames = new Set([
      'أحمد طارق',
      'منى حسن',
      'أ. سارة محمود',
      'سارة محمود',
      'أ. كريم عادل',
      'كريم عادل',
      'م. نورهان علي',
      'نورهان علي',
      'إدارة Languena'
    ]);

    const AVATARS = [
      '../assets/images/ofr-avatar-b-a7844a10.png',
      '../assets/images/ofr-avatar-m-c4250c78.png',
      '../assets/images/ofr-avatar-r-84a998b1.png',
      '../assets/images/ofr-avatar-i-9205034e.png',
      '../assets/images/ofr-avatar-n-589645d6.png'
    ];
    const CERT_IMAGE = '../assets/images/img-·-certificates-placeholder-from-reference-1-974a2766.webp';
    const DEVICES = [
      'Android — Redmi Note 10S',
      'Android — Samsung Galaxy A54',
      'iPhone 14 — Safari',
      'iPhone 13 — Safari',
      'Windows 11 — Chrome',
      'MacBook Air — Chrome',
      'Android — Realme 11 Pro',
      'iPad Air — Safari'
    ];
    const PHONE_PREFIXES = ['010', '011', '012', '015'];
    const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

    function randomPhone() {
      let num = pick(rng, PHONE_PREFIXES);
      for (let d = 0; d < 8; d++) {
        num += String(randInt(rng, 0, 9));
      }
      return num;
    }

    // 1. Users (515 total: 1 Admin, 4 Supervisors, 10 Teachers, 500 Students)
    const users = [];

    // Core Student 1
    users.push({
      id: 'u-stu-1',
      role: 'student',
      name: 'أحمد طارق',
      email: 'student@languena.com',
      password: '123456',
      status: 'active',
      phone: '01011223344',
      whatsapp: '01011223344',
      avatar: '../assets/images/ofr-avatar-b-a7844a10.png',
      level: 'B1',
      deviceLocked: true,
      deviceName: 'Android — Redmi Note 10S',
      lastActiveAt: daysFromNowISO(0),
      createdAt: daysFromNowISO(-120)
    });

    // Core Student 2 (inactive > 7 days)
    users.push({
      id: 'u-stu-2',
      role: 'student',
      name: 'منى حسن',
      email: 'mona@languena.com',
      password: '123456',
      status: 'active',
      phone: '01055667788',
      whatsapp: '01055667788',
      avatar: '../assets/images/ofr-avatar-m-c4250c78.png',
      level: 'A1',
      deviceLocked: false,
      deviceName: '',
      lastActiveAt: daysFromNowISO(-9),
      createdAt: daysFromNowISO(-45)
    });

    // Remaining 498 Students (u-stu-3 .. u-stu-500)
    for (let i = 3; i <= 500; i++) {
      const gen = generateUniqueName(rng, usedNames);
      const phone = randomPhone();
      const locked = rng() < 0.80;
      const isInactive = i <= 41; // 39 + u-stu-2 = 40 inactive students (>7 days)
      const createdDaysAgo = randInt(rng, 2, 364);
      const lastActiveDaysAgo = isInactive
        ? randInt(rng, 8, 25)
        : randInt(rng, 0, Math.min(6, createdDaysAgo));
      const slug = gen.lang === 'en'
        ? gen.name.toLowerCase().replace(/[^a-z]+/g, '.') + '.' + i
        : 'student.' + i;

      users.push({
        id: 'u-stu-' + i,
        role: 'student',
        name: gen.name,
        email: slug + '@languena.com',
        password: '123456',
        status: 'active',
        phone: phone,
        whatsapp: phone,
        avatar: pick(rng, AVATARS),
        level: pick(rng, LEVELS),
        deviceLocked: locked,
        deviceName: locked ? pick(rng, DEVICES) : '',
        lastActiveAt: daysFromNowISO(-lastActiveDaysAgo),
        createdAt: daysFromNowISO(-createdDaysAgo)
      });
    }

    // Core Teacher 1 (approved, percentage 30)
    users.push({
      id: 'u-tch-1',
      role: 'teacher',
      name: 'أ. سارة محمود',
      email: 'teacher@languena.com',
      password: '123456',
      status: 'approved',
      phone: '01122334455',
      avatar: '../assets/images/ofr-avatar-r-84a998b1.png',
      specialty: 'اللغة الإنجليزية B1/B2 والمحادثة',
      payoutModel: { type: 'percentage', value: 30 },
      createdAt: daysFromNowISO(-350)
    });

    // Core Teacher 2 (pending)
    users.push({
      id: 'u-tch-2',
      role: 'teacher',
      name: 'أ. كريم عادل',
      email: 'new.teacher@languena.com',
      password: '123456',
      status: 'pending',
      phone: '01233445566',
      avatar: '../assets/images/ofr-avatar-i-9205034e.png',
      specialty: 'إنجليزي تأسيس A1/A2',
      payoutModel: { type: 'percentage', value: 35 },
      createdAt: daysFromNowISO(-2)
    });

    // 8 Additional Approved Teachers (u-tch-3 .. u-tch-10)
    const teacherConfigs = [
      { preferLang: 'en', specialty: 'General English A1 & Phonics', payoutModel: { type: 'percentage', value: 30 } },
      { preferLang: 'ar', specialty: 'المستويات المتقدمة C1 وكتابة المقالات', payoutModel: { type: 'percentage', value: 32 } },
      { preferLang: 'en', specialty: 'Mastery C2 & Academic Speaking', payoutModel: { type: 'percentage', value: 35 } },
      { preferLang: 'ar', specialty: 'قواعد اللغة الإنجليزية A2/B1', payoutModel: { type: 'per_student', value: 160 } },
      { preferLang: 'en', specialty: 'Business & Professional Communication', payoutModel: { type: 'per_student', value: 180 } },
      { preferLang: 'ar', specialty: 'إعداد اختبار تحديد المستوى والمحادثة', payoutModel: { type: 'per_lecture', value: 350 } },
      { preferLang: 'en', specialty: 'Fluency & Pronunciation Coaching', payoutModel: { type: 'per_lecture', value: 400 } },
      { preferLang: 'ar', specialty: 'تأسيس المبتدئين A1 ومهارات الاستماع', payoutModel: { type: 'per_student', value: 150 } }
    ];

    const approvedTeacherIds = ['u-tch-1'];
    const teacherNameMap = { 'u-tch-1': 'أ. سارة محمود' };

    for (let t = 0; t < teacherConfigs.length; t++) {
      const idx = t + 3;
      const cfg = teacherConfigs[t];
      const gen = generateUniqueName(rng, usedNames, cfg.preferLang);
      const tid = 'u-tch-' + idx;
      approvedTeacherIds.push(tid);
      teacherNameMap[tid] = gen.name;

      users.push({
        id: tid,
        role: 'teacher',
        name: gen.name,
        email: 'teacher' + idx + '@languena.com',
        password: '123456',
        status: 'approved',
        phone: randomPhone(),
        avatar: pick(rng, AVATARS),
        specialty: cfg.specialty,
        payoutModel: cfg.payoutModel,
        createdAt: daysFromNowISO(-randInt(rng, 180, 360))
      });
    }

    // Core Supervisor 1 (full permissions)
    users.push({
      id: 'u-sup-1',
      role: 'supervisor',
      name: 'م. نورهان علي',
      email: 'supervisor@languena.com',
      password: '123456',
      status: 'active',
      avatar: '../assets/images/ofr-avatar-n-589645d6.png',
      permissions: {
        payments: true,
        students: true,
        groups: true,
        tickets: true
      },
      createdAt: daysFromNowISO(-340)
    });

    // 3 Additional Supervisors (u-sup-2 .. u-sup-4)
    const supervisorSpecs = [
      { preferLang: 'en', permissions: { payments: true, students: false, groups: true, tickets: true } },
      { preferLang: 'ar', permissions: { payments: false, students: true, groups: true, tickets: true } },
      { preferLang: 'en', permissions: { payments: true, students: true, groups: false, tickets: false } }
    ];
    for (let s = 0; s < supervisorSpecs.length; s++) {
      const idx = s + 2;
      const spec = supervisorSpecs[s];
      const gen = generateUniqueName(rng, usedNames, spec.preferLang);
      users.push({
        id: 'u-sup-' + idx,
        role: 'supervisor',
        name: gen.name,
        email: 'supervisor' + idx + '@languena.com',
        password: '123456',
        status: 'active',
        avatar: pick(rng, AVATARS),
        permissions: spec.permissions,
        createdAt: daysFromNowISO(-randInt(rng, 150, 330))
      });
    }

    // Core Admin 1
    users.push({
      id: 'u-adm-1',
      role: 'admin',
      name: 'إدارة Languena',
      email: 'admin@languena.com',
      password: '123456',
      status: 'active',
      avatar: '../assets/images/cropped-logo-1-1-192x192-5ab104f9.png',
      permissions: {
        payments: true,
        students: true,
        groups: true,
        tickets: true,
        teachers: true,
        settings: true,
        finance: true
      },
      createdAt: daysFromNowISO(-365)
    });

    // 2. Courses (c-a1 .. c-c2)
    const courses = [
      {
        id: 'c-a1',
        title: 'المستوى A1 — تأسيس المبتدئين',
        level: 'A1',
        price: 600,
        billingType: 'monthly',
        teacherId: 'u-tch-3',
        teacherName: teacherNameMap['u-tch-3'],
        image: '../assets/images/course-a1.webp',
        whatsappLink: 'https://chat.whatsapp.com/languena-a1-demo',
        description: 'تأسيس شامل للمبتدئين في القواعد الأساسية، المفردات اليومية، وبناء الجمل البسيطة بثقة.',
        lectures: buildLectures('a1', 'الأبجدية الصوتية والتعريف بالنفس', 12, '60 دقيقة')
      },
      {
        id: 'c-a2',
        title: 'المستوى A2 — ما قبل المتوسط',
        level: 'A2',
        price: 650,
        billingType: 'monthly',
        teacherId: 'u-tch-1',
        teacherName: teacherNameMap['u-tch-1'],
        image: '../assets/images/course-a2.webp',
        whatsappLink: 'https://chat.whatsapp.com/languena-a2-demo',
        description: 'توسيع المفردات والتعبير عن الماضي والمستقبل والتعامل مع مواقف الحياة اليومية والسفر.',
        lectures: buildLectures('a2', 'الماضي البسيط وسرد الأحداث اليومية', 14, '60 دقيقة')
      },
      {
        id: 'c-b1',
        title: 'المستوى B1 — المتوسط',
        level: 'B1',
        price: 750,
        billingType: 'monthly',
        teacherId: 'u-tch-1',
        teacherName: teacherNameMap['u-tch-1'],
        image: '../assets/images/course-b1.webp',
        whatsappLink: 'https://chat.whatsapp.com/languena-b1-demo',
        description: 'تطوير الطلاقة في التحدث والكتابة وفهم النصوص المتوسطة والتعبير عن الآراء بوضوح.',
        lectures: buildLectures('b1', 'سرد التجارب باستخدام المضارع التام', 15, '75 دقيقة')
      },
      {
        id: 'c-b2',
        title: 'المستوى B2 — فوق المتوسط',
        level: 'B2',
        price: 850,
        billingType: 'monthly',
        teacherId: 'u-tch-1',
        teacherName: teacherNameMap['u-tch-1'],
        image: '../assets/images/course-b2.webp',
        whatsappLink: 'https://chat.whatsapp.com/languena-b2-demo',
        description: 'الانتقال إلى الطلاقة المتقدمة، التراكيب اللغوية المعقدة، وفهم المناظرات والمقالات التحليلية.',
        lectures: buildLectures('b2', 'الجمل الشرطية المتقدمة والمبني للمجهول', 16, '75 دقيقة')
      },
      {
        id: 'c-c1',
        title: 'المستوى C1 — المتقدم',
        level: 'C1',
        price: 950,
        billingType: 'monthly',
        teacherId: 'u-tch-4',
        teacherName: teacherNameMap['u-tch-4'],
        image: '../assets/images/course-c1.webp',
        whatsappLink: 'https://chat.whatsapp.com/languena-c1-demo',
        description: 'إتقان التعبيرات الاصطلاحية الدقيقة، الخطابة المتقدمة، وفهم السياقات المعقدة بطلاقة.',
        lectures: buildLectures('c1', 'التراكيب البلاغية والأسلوب المتقدم (Inversion)', 18, '90 دقيقة')
      },
      {
        id: 'c-c2',
        title: 'المستوى C2 — الإتقان والطلاقة',
        level: 'C2',
        price: 1100,
        billingType: 'monthly',
        teacherId: 'u-tch-5',
        teacherName: teacherNameMap['u-tch-5'],
        image: '../assets/images/course-c2.webp',
        whatsappLink: 'https://chat.whatsapp.com/languena-c2-demo',
        description: 'الوصول إلى مستوى قريب من المتحدث الأصلي في الفهم الدقيق، البلاغة، والتعبير التلقائي.',
        lectures: buildLectures('c2', 'الفروق الدقيقة في المعاني واللهجات', 20, '90 دقيقة')
      }
    ];

    const courseIds = courses.map(function (c) { return c.id; });
    const courseById = {};
    courses.forEach(function (c) { courseById[c.id] = c; });

    // 3. Groups (32 total: 29 approved + 3 pending; every approved teacher has 1-5 groups)
    const schedules = [
      'السبت والثلاثاء — 8:00 م',
      'الأحد والأربعاء — 9:00 م',
      'الإثنين والخميس — 7:30 م',
      'السبت والإثنين — 6:00 م',
      'الثلاثاء والخميس — 8:30 م',
      'الجمعة والسبت — 5:00 م'
    ];

    function pickStudentSlice(count, requiredIds) {
      const set = new Set(requiredIds || []);
      while (set.size < count) {
        set.add('u-stu-' + randInt(rng, 1, 500));
      }
      return Array.from(set);
    }

    const groups = [
      {
        id: 'g-b1-1',
        courseId: 'c-b1',
        teacherId: 'u-tch-1',
        name: 'المستوى B1 — مجموعة 1',
        schedule: 'السبت والثلاثاء — 8:00 م',
        status: 'approved',
        studentIds: pickStudentSlice(18, ['u-stu-1'])
      },
      {
        id: 'g-b1-2',
        courseId: 'c-b1',
        teacherId: 'u-tch-1',
        name: 'المستوى B1 — مجموعة 2',
        schedule: 'الأحد والأربعاء — 9:00 م',
        status: 'approved',
        studentIds: pickStudentSlice(16, ['u-stu-2'])
      },
      {
        id: 'g-b2-1',
        courseId: 'c-b2',
        teacherId: 'u-tch-1',
        name: 'المستوى B2 — مجموعة 1',
        schedule: 'الإثنين والخميس — 7:30 م',
        status: 'approved',
        studentIds: pickStudentSlice(17, ['u-stu-1'])
      },
      {
        id: 'g-a2-1',
        courseId: 'c-a2',
        teacherId: 'u-tch-1',
        name: 'المستوى A2 — مجموعة 1',
        schedule: 'السبت والإثنين — 6:00 م',
        status: 'approved',
        studentIds: pickStudentSlice(15, [])
      }
    ];

    // Assign 25 more approved groups across u-tch-3 .. u-tch-10 (total 29 approved)
    const extraGroupDistribution = [
      { teacherId: 'u-tch-3', courses: ['c-a1', 'c-a1', 'c-a2', 'c-b1'] },
      { teacherId: 'u-tch-4', courses: ['c-c1', 'c-c1', 'c-b2', 'c-b1'] },
      { teacherId: 'u-tch-5', courses: ['c-c2', 'c-c2', 'c-c1'] },
      { teacherId: 'u-tch-6', courses: ['c-a2', 'c-b1', 'c-a1'] },
      { teacherId: 'u-tch-7', courses: ['c-b2', 'c-c1', 'c-b1'] },
      { teacherId: 'u-tch-8', courses: ['c-a1', 'c-a2', 'c-b2'] },
      { teacherId: 'u-tch-9', courses: ['c-b1', 'c-b2', 'c-c1'] },
      { teacherId: 'u-tch-10', courses: ['c-a1', 'c-a2'] }
    ];

    const courseGroupCounter = { 'c-a1': 0, 'c-a2': 1, 'c-b1': 2, 'c-b2': 1, 'c-c1': 0, 'c-c2': 0 };
    let groupSeq = 5;
    extraGroupDistribution.forEach(function (entry) {
      entry.courses.forEach(function (cid) {
        courseGroupCounter[cid]++;
        const c = courseById[cid];
        groups.push({
          id: 'g-' + c.level.toLowerCase() + '-' + courseGroupCounter[cid] + '-' + groupSeq,
          courseId: cid,
          teacherId: entry.teacherId,
          name: 'المستوى ' + c.level + ' — مجموعة ' + courseGroupCounter[cid],
          schedule: schedules[(groupSeq - 1) % schedules.length],
          status: 'approved',
          studentIds: pickStudentSlice(randInt(rng, 12, 22), [])
        });
        groupSeq++;
      });
    });

    // 3 pending group requests for Admin approval
    const pendingGroupsSpec = [
      { id: 'g-pend-1', courseId: 'c-a2', teacherId: 'u-tch-6', name: 'المستوى A2 — مجموعة مسائية مقترحة', schedule: 'السبت والثلاثاء — 9:30 م' },
      { id: 'g-pend-2', courseId: 'c-b2', teacherId: 'u-tch-7', name: 'المستوى B2 — مجموعة محادثة مكثفة', schedule: 'الأحد والأربعاء — 7:00 م' },
      { id: 'g-pend-3', courseId: 'c-a1', teacherId: 'u-tch-10', name: 'المستوى A1 — مجموعة تأسيس جديدة', schedule: 'الإثنين والخميس — 6:30 م' }
    ];
    pendingGroupsSpec.forEach(function (pg) {
      groups.push({
        id: pg.id,
        courseId: pg.courseId,
        teacherId: pg.teacherId,
        name: pg.name,
        schedule: pg.schedule,
        status: 'pending',
        studentIds: pickStudentSlice(randInt(rng, 12, 16), [])
      });
    });

    // 4. Coupons (8 total)
    const coupons = [
      { id: 'cpn-1', code: 'LANGUENA20', type: 'percentage', value: 20, active: true, usageCount: 42 },
      { id: 'cpn-2', code: 'WELCOME100', type: 'fixed', value: 100, active: true, usageCount: 28 },
      { id: 'cpn-3', code: 'RAMADAN15', type: 'percentage', value: 15, active: true, usageCount: 19 },
      { id: 'cpn-4', code: 'SUMMER150', type: 'fixed', value: 150, active: false, usageCount: 14 },
      { id: 'cpn-5', code: 'FLUENCY25', type: 'percentage', value: 25, active: true, usageCount: 11 },
      { id: 'cpn-6', code: 'BACK2STUDY', type: 'fixed', value: 120, active: true, usageCount: 9 },
      { id: 'cpn-7', code: 'VIP30', type: 'percentage', value: 30, active: false, usageCount: 5 },
      { id: 'cpn-8', code: 'REFER75', type: 'fixed', value: 75, active: true, usageCount: 16 }
    ];

    // 5. Enrollments (~650 total)
    const enrollments = [
      {
        id: 'enr-1',
        studentId: 'u-stu-1',
        courseId: 'c-b1',
        progress: 68,
        status: 'active',
        enrolledAt: daysFromNowISO(-28),
        expiresAt: daysFromNowISO(2),
        whatsappOpened: false
      },
      {
        id: 'enr-2',
        studentId: 'u-stu-1',
        courseId: 'c-b2',
        progress: 30,
        status: 'active',
        enrolledAt: daysFromNowISO(-8),
        expiresAt: daysFromNowISO(22),
        whatsappOpened: true
      },
      {
        id: 'enr-3',
        studentId: 'u-stu-1',
        courseId: 'c-a1',
        progress: 100,
        status: 'completed',
        enrolledAt: daysFromNowISO(-120),
        expiresAt: daysFromNowISO(-90),
        whatsappOpened: true
      },
      {
        id: 'enr-4',
        studentId: 'u-stu-2',
        courseId: 'c-a1',
        progress: 20,
        status: 'active',
        enrolledAt: daysFromNowISO(-20),
        expiresAt: daysFromNowISO(10),
        whatsappOpened: true
      }
    ];

    for (let e = 5; e <= 650; e++) {
      const stuId = e <= 502 ? 'u-stu-' + (e - 2) : 'u-stu-' + randInt(rng, 3, 500);
      const cid = pick(rng, courseIds);
      const enrolledDaysAgo = randInt(rng, 1, 360);
      const progress = randInt(rng, 10, 100);
      const isCompleted = progress >= 95 || enrolledDaysAgo > 45;
      const finalProgress = isCompleted && rng() < 0.55 ? 100 : progress;
      const status = finalProgress === 100 ? 'completed' : 'active';
      const expiresDaysFromNow = status === 'completed'
        ? -randInt(rng, 1, Math.max(1, enrolledDaysAgo - 1))
        : randInt(rng, 2, 29);

      enrollments.push({
        id: 'enr-' + e,
        studentId: stuId,
        courseId: cid,
        progress: finalProgress,
        status: status,
        enrolledAt: daysFromNowISO(-enrolledDaysAgo),
        expiresAt: daysFromNowISO(expiresDaysFromNow),
        whatsappOpened: rng() < 0.72
      });
    }

    // 6. Payments (600 total: 560 approved, 22 pending, 18 rejected)
    const payments = [
      {
        id: 'pay-1',
        studentId: 'u-stu-1',
        courseId: 'c-b1',
        amount: 750,
        discount: 0,
        method: 'vodafone_cash',
        reference: 'VC-884120',
        status: 'approved',
        reason: '',
        createdAt: daysFromNowISO(-28)
      },
      {
        id: 'pay-2',
        studentId: 'u-stu-1',
        courseId: 'c-b2',
        amount: 680,
        discount: 170,
        couponCode: 'LANGUENA20',
        method: 'instapay',
        reference: 'IP-993214',
        status: 'pending',
        reason: '',
        createdAt: daysFromNowISO(-1)
      },
      {
        id: 'pay-3',
        studentId: 'u-stu-2',
        courseId: 'c-a2',
        amount: 650,
        discount: 0,
        method: 'vodafone_cash',
        reference: 'VC-441009',
        status: 'rejected',
        reason: 'صورة إيصال التحويل غير واضحة، يرجى إعادة الرفع برقم العملية.',
        createdAt: daysFromNowISO(-4)
      }
    ];

    const rejectionReasons = [
      'صورة إيصال التحويل غير واضحة، يرجى إعادة الرفع برقم العملية.',
      'المبلغ المحول أقل من قيمة الاشتراك المطلوبة.',
      'Transfer reference number does not match our wallet statement.',
      'تم إرسال إيصال مكرر لعملية سابقة، يرجى مراجعة التحويل.',
      'Screenshot is cropped and missing the transaction timestamp.'
    ];

    // 559 more approved (total 560), 21 more pending (total 22), 17 more rejected (total 18)
    for (let p = 4; p <= 600; p++) {
      const stuId = 'u-stu-' + randInt(rng, 1, 500);
      const course = pick(rng, courses);
      const method = rng() < 0.55 ? 'vodafone_cash' : 'instapay';
      const refPrefix = method === 'vodafone_cash' ? 'VC-' : 'IP-';
      const reference = refPrefix + String(100000 + p * 137 + randInt(rng, 0, 89));

      let status = 'approved';
      if (p > 562 && p <= 583) {
        status = 'pending';
      } else if (p > 583) {
        status = 'rejected';
      }

      const monthsMultiplier = status === 'approved' && rng() < 0.25 ? 2 : 1;
      const baseAmount = course.price * monthsMultiplier;
      let discount = 0;
      let couponCode = '';
      if (rng() < 0.20) {
        const cpn = pick(rng, coupons);
        couponCode = cpn.code;
        discount = cpn.type === 'percentage'
          ? Math.round((baseAmount * cpn.value) / 100)
          : Math.min(baseAmount - 100, cpn.value);
      }
      const finalAmount = baseAmount - discount;
      const createdDaysAgo = status === 'pending' ? randInt(rng, 0, 3) : randInt(rng, 1, 364);

      const rec = {
        id: 'pay-' + p,
        studentId: stuId,
        courseId: course.id,
        amount: finalAmount,
        discount: discount,
        method: method,
        reference: reference,
        status: status,
        reason: status === 'rejected' ? pick(rng, rejectionReasons) : '',
        createdAt: daysFromNowISO(-createdDaysAgo)
      };
      if (couponCode) rec.couponCode = couponCode;
      payments.push(rec);
    }

    // 7. Expenses (36 total — 3/month x 12 months, totaling ~150,000 EGP)
    const expenses = [];
    const monthlyTemplates = [
      { title: 'استضافة المنصة والخدمات السحابية', category: 'infrastructure', min: 2200, max: 2800 },
      { title: 'حملات إعلانية وتسويق رقمي', category: 'marketing', min: 5200, max: 6800 },
      { title: 'تشغيل المنصة والدعم الإداري', category: 'operations', min: 4100, max: 5200 }
    ];
    let expIdx = 1;
    for (let m = 0; m < 12; m++) {
      for (let k = 0; k < 3; k++) {
        const tpl = monthlyTemplates[k];
        const daysAgo = m * 30 + (k * 9 + 3);
        expenses.push({
          id: 'exp-' + expIdx,
          title: tpl.title,
          amount: randInt(rng, tpl.min, tpl.max),
          category: tpl.category,
          date: daysFromNowISO(-Math.min(364, daysAgo))
        });
        expIdx++;
      }
    }

    // 8. Placement Questions (12 total — 2 per A1..C2)
    const placementQuestions = [
      { id: 'pq-1', levelWeight: 'A1', question: 'My name ___ Omar, and I live in Cairo.', options: ['am', 'is', 'are', 'be'], correctIndex: 1 },
      { id: 'pq-2', levelWeight: 'A1', question: 'She ___ coffee every morning before work.', options: ['drink', 'drinking', 'drinks', 'drank'], correctIndex: 2 },
      { id: 'pq-3', levelWeight: 'A2', question: 'We ___ to Alexandria last summer.', options: ['go', 'went', 'gone', 'going'], correctIndex: 1 },
      { id: 'pq-4', levelWeight: 'A2', question: 'This book is ___ than the one I read yesterday.', options: ['interesting', 'more interesting', 'most interesting', 'interestingly'], correctIndex: 1 },
      { id: 'pq-5', levelWeight: 'B1', question: 'I have lived in this neighborhood ___ five years.', options: ['since', 'during', 'for', 'from'], correctIndex: 2 },
      { id: 'pq-6', levelWeight: 'B1', question: 'If it rains tomorrow, we ___ the outdoor session.', options: ['cancel', 'will cancel', 'would cancel', 'canceled'], correctIndex: 1 },
      { id: 'pq-7', levelWeight: 'B2', question: 'By the time the lecture started, most students ___ their seats.', options: ['have taken', 'took', 'had taken', 'were taking'], correctIndex: 2 },
      { id: 'pq-8', levelWeight: 'B2', question: 'He spoke so quietly that I could ___ hear a word he said.', options: ['hard', 'hardly', 'nearly', 'mostly'], correctIndex: 1 },
      { id: 'pq-9', levelWeight: 'C1', question: 'Not until the final results were announced ___ how close the competition was.', options: ['we realized', 'did we realize', 'we did realize', 'had we realized'], correctIndex: 1 },
      { id: 'pq-10', levelWeight: 'C1', question: 'The author’s argument is compelling; ___, it overlooks several key linguistic factors.', options: ['moreover', 'nonetheless', 'consequently', 'therefore'], correctIndex: 1 },
      { id: 'pq-11', levelWeight: 'C2', question: 'Had it not been for her astute intervention, the negotiations ___ collapsed entirely.', options: ['will have', 'would have', 'had', 'should'], correctIndex: 1 },
      { id: 'pq-12', levelWeight: 'C2', question: 'The diplomat’s remarks were deliberately ___, leaving room for multiple interpretations.', options: ['equivocal', 'loquacious', 'perfunctory', 'ostentatious'], correctIndex: 0 }
    ];

    // 9. Exams (12 total — Midterm & Final per course with 4-5 real English MCQs each)
    const examBank = {
      'c-a1': {
        midterm: [
          { question: 'Choose the correct form: "They ___ students at Languena."', options: ['is', 'am', 'are', 'be'], correctIndex: 2 },
          { question: 'What is the plural of "child"?', options: ['childs', 'children', 'childes', 'childrens'], correctIndex: 1 },
          { question: 'I wake up ___ 7:00 AM every day.', options: ['in', 'on', 'at', 'to'], correctIndex: 2 },
          { question: '___ you like tea or coffee?', options: ['Does', 'Are', 'Do', 'Is'], correctIndex: 2 }
        ],
        final: [
          { question: 'She ___ to school by bus every morning.', options: ['go', 'goes', 'going', 'is go'], correctIndex: 1 },
          { question: 'There ___ two books on the desk.', options: ['is', 'are', 'has', 'be'], correctIndex: 1 },
          { question: 'This is ___ brother, Karim.', options: ['me', 'I', 'my', 'mine'], correctIndex: 2 },
          { question: 'We do not have ___ sugar left.', options: ['many', 'any', 'some', 'a'], correctIndex: 1 },
          { question: 'Where ___ he live?', options: ['do', 'is', 'does', 'are'], correctIndex: 2 }
        ]
      },
      'c-a2': {
        midterm: [
          { question: 'Yesterday, we ___ a great documentary.', options: ['watch', 'watched', 'watching', 'watches'], correctIndex: 1 },
          { question: 'Mount Everest is the ___ mountain in the world.', options: ['high', 'higher', 'highest', 'most high'], correctIndex: 2 },
          { question: 'While I was cooking, the phone ___.', options: ['ring', 'rang', 'rung', 'was ring'], correctIndex: 1 },
          { question: 'She is going ___ visit her aunt next weekend.', options: ['for', 'to', 'at', 'in'], correctIndex: 1 }
        ],
        final: [
          { question: 'Have you ___ been to Luxor?', options: ['ever', 'never', 'yet', 'ago'], correctIndex: 0 },
          { question: 'You ___ wear a seatbelt when driving.', options: ['must', 'can', 'might', 'could'], correctIndex: 0 },
          { question: 'I am interested ___ learning English.', options: ['on', 'at', 'in', 'with'], correctIndex: 2 },
          { question: 'This bag is too heavy; I ___ carry it for you.', options: ['will', 'am', 'going', 'did'], correctIndex: 0 },
          { question: 'He arrived ___ the airport early.', options: ['to', 'at', 'on', 'into'], correctIndex: 1 }
        ]
      },
      'c-b1': {
        midterm: [
          { question: 'I have known my best friend ___ 2018.', options: ['for', 'since', 'during', 'from'], correctIndex: 1 },
          { question: 'If I ___ enough time, I would join the evening club.', options: ['have', 'had', 'will have', 'having'], correctIndex: 1 },
          { question: 'The email ___ sent yesterday afternoon.', options: ['is', 'was', 'has', 'were'], correctIndex: 1 },
          { question: 'She asked me where I ___.', options: ['live', 'lived', 'am living', 'will live'], correctIndex: 1 }
        ],
        final: [
          { question: 'We need to ___ up with a new plan before Monday.', options: ['come', 'take', 'make', 'put'], correctIndex: 0 },
          { question: 'Despite ___ tired, he finished the assignment.', options: ['be', 'being', 'was', 'been'], correctIndex: 1 },
          { question: 'That is the teacher ___ helped me improve my pronunciation.', options: ['which', 'who', 'whom', 'whose'], correctIndex: 1 },
          { question: 'I used to ___ in Alexandria when I was younger.', options: ['living', 'lived', 'live', 'lives'], correctIndex: 2 },
          { question: 'She has been studying English ___ three hours.', options: ['since', 'for', 'ago', 'by'], correctIndex: 1 }
        ]
      },
      'c-b2': {
        midterm: [
          { question: 'By next June, they ___ the new language center.', options: ['will complete', 'will have completed', 'completed', 'are completing'], correctIndex: 1 },
          { question: 'I wish I ___ more attention during the grammar workshop.', options: ['paid', 'had paid', 'pay', 'would pay'], correctIndex: 1 },
          { question: 'The report must ___ before the end of the week.', options: ['submit', 'be submitted', 'submitting', 'have submit'], correctIndex: 1 },
          { question: 'Scarcely ___ arrived when the session began.', options: ['had we', 'we had', 'did we', 'we did'], correctIndex: 0 }
        ],
        final: [
          { question: 'She would have passed the interview if she ___ more confident.', options: ['was', 'were', 'had been', 'has been'], correctIndex: 2 },
          { question: 'The manager insisted ___ reviewing the proposal himself.', options: ['in', 'on', 'at', 'to'], correctIndex: 1 },
          { question: 'It is high time we ___ our study schedule.', options: ['update', 'updated', 'updating', 'will update'], correctIndex: 1 },
          { question: 'His explanation was clear; ___, several details remained unaddressed.', options: ['therefore', 'however', 'furthermore', 'likewise'], correctIndex: 1 },
          { question: 'They are believed ___ the project ahead of schedule.', options: ['to finish', 'to have finished', 'finishing', 'finished'], correctIndex: 1 }
        ]
      },
      'c-c1': {
        midterm: [
          { question: 'Seldom ___ such a nuanced analysis of modern syntax.', options: ['have I read', 'I have read', 'did I read', 'I read'], correctIndex: 0 },
          { question: 'Were the committee ___ the proposal, implementation would begin immediately.', options: ['approve', 'to approve', 'approving', 'approved'], correctIndex: 1 },
          { question: 'The speaker’s tone was measured, ___ a deep familiarity with the subject.', options: ['betraying', 'denying', 'evading', 'refuting'], correctIndex: 0 },
          { question: 'Little ___ that the policy would reshape the entire department.', options: ['they knew', 'did they know', 'knew they', 'had they known'], correctIndex: 1 }
        ],
        final: [
          { question: 'No sooner ___ the announcement than questions poured in.', options: ['had she made', 'she had made', 'did she make', 'was she making'], correctIndex: 0 },
          { question: 'The essay’s thesis is ___, supported by empirical evidence throughout.', options: ['tenuous', 'cogent', 'cursory', 'ambivalent'], correctIndex: 1 },
          { question: '___ the initial setback, the research team persevered.', options: ['Notwithstanding', 'Whereas', 'Albeit', 'Provided'], correctIndex: 0 },
          { question: 'She has a knack ___ distilling complex theories into clear examples.', options: ['of', 'for', 'with', 'at'], correctIndex: 1 },
          { question: 'So intricate ___ that only specialists could follow it.', options: ['the argument was', 'was the argument', 'it was the argument', 'argument was'], correctIndex: 1 }
        ]
      },
      'c-c2': {
        midterm: [
          { question: 'The novelist’s prose is praised for its ___ precision and restraint.', options: ['epigrammatic', 'prolix', 'turgid', 'pedestrian'], correctIndex: 0 },
          { question: 'But for your timely counsel, the venture ___ foundered.', options: ['might have', 'will have', 'must have', 'had'], correctIndex: 0 },
          { question: 'His demeanor remained ___, even under intense cross-examination.', options: ['imperturbable', 'mercurial', 'irascible', 'diffident'], correctIndex: 0 },
          { question: 'The treaty was drafted in ___ terms to appease both factions.', options: ['conciliatory', 'incendiary', 'peremptory', 'trenchant'], correctIndex: 0 }
        ],
        final: [
          { question: 'Only by scrutinizing the primary sources ___ the discrepancy.', options: ['can one discern', 'one can discern', 'discerns one', 'did one discerned'], correctIndex: 0 },
          { question: 'The critic dismissed the sequel as a ___ imitation of the original.', options: ['pallid', 'luminescent', 'seminal', 'incisive'], correctIndex: 0 },
          { question: '___ he may be, his grasp of idiomatic nuance is unmatched.', options: ['Young as', 'As young', 'However young', 'Though young'], correctIndex: 0 },
          { question: 'The lecture ___ traditional assumptions about second-language acquisition.', options: ['upended', 'corroborated', 'replicated', 'conceded'], correctIndex: 0 },
          { question: 'Her rebuttal was both ___ and devastatingly polite.', options: ['incisive', 'circuitous', 'oblique', 'gratuitous'], correctIndex: 0 }
        ]
      }
    };

    const exams = [];
    let examIdx = 1;
    courses.forEach(function (c) {
      const bank = examBank[c.id];
      exams.push({
        id: 'ex-' + examIdx++,
        courseId: c.id,
        title: 'تقييم منتصف المستوى ' + c.level,
        durationMinutes: 20,
        passingScore: 70,
        isFinal: false,
        questions: bank.midterm
      });
      exams.push({
        id: 'ex-' + examIdx++,
        courseId: c.id,
        title: 'الاختبار النهائي للمستوى ' + c.level,
        durationMinutes: 30,
        passingScore: 75,
        isFinal: true,
        questions: bank.final
      });
    });

    // 10. Submissions (60 total: 22 pending_review, 38 graded)
    const submissions = [
      {
        id: 'sub-1',
        studentId: 'u-stu-1',
        courseId: 'c-b1',
        type: 'speaking',
        title: 'مهمة التحدث: وصف روتينك الأسبوعي',
        audioDuration: '01:24',
        audioNote: 'تسجيل صوتي تجريبي — التحدث عن الروتين والهوايات باللغة الإنجليزية',
        status: 'pending_review',
        score: null,
        feedback: '',
        submittedAt: daysFromNowISO(-1)
      }
    ];

    const speakingTasks = [
      'مهمة التحدث: وصف روتينك الأسبوعي',
      'مهمة التحدث: الحديث عن خططك المستقبلية',
      'مهمة التحدث: تلخيص مقال قصير بالإنجليزية',
      'مهمة التحدث: مقارنة بين مدينتين',
      'مهمة التحدث: عرض تقديمي عن مجال عملك'
    ];
    const gradedFeedbacks = [
      'نطق واضح وتسلسل ممتاز للأفكار.',
      'أداء جيد جداً، يرجى الانتباه لاستخدام الأزمنة المركبة.',
      'طلاقة ملحوظة ومفردات مناسبة للمستوى.',
      'تحتاج لمزيد من التدريب على مخارج الحروف والربط بين الجمل.'
    ];

    for (let s = 2; s <= 60; s++) {
      const isPending = s <= 22; // 22 pending_review total (sub-1..sub-22), 38 graded
      const cid = pick(rng, courseIds);
      const stuId = 'u-stu-' + randInt(rng, 1, 500);
      const isSpeaking = s % 3 !== 0;
      submissions.push({
        id: 'sub-' + s,
        studentId: stuId,
        courseId: cid,
        type: isSpeaking ? 'speaking' : 'exam',
        title: isSpeaking ? pick(rng, speakingTasks) : 'تقييم منتصف المستوى ' + courseById[cid].level,
        audioDuration: isSpeaking ? '01:' + String(randInt(rng, 12, 55)) : undefined,
        audioNote: isSpeaking ? 'تسجيل صوتي لمهمة المحادثة الأسبوعية.' : undefined,
        status: isPending ? 'pending_review' : 'graded',
        score: isPending ? null : randInt(rng, 72, 98),
        feedback: isPending ? '' : pick(rng, gradedFeedbacks),
        submittedAt: daysFromNowISO(-randInt(rng, 0, isPending ? 4 : 180))
      });
    }

    // 11. Certificates (110 total — including 2 for u-stu-1)
    const certificates = [
      {
        id: 'cert-1',
        studentId: 'u-stu-1',
        courseId: 'c-a1',
        courseTitle: 'المستوى A1 — تأسيس المبتدئين',
        serial: 'LNG-2026-A1-0142',
        issuedAt: daysFromNowISO(-90),
        image: CERT_IMAGE
      },
      {
        id: 'cert-2',
        studentId: 'u-stu-1',
        courseId: 'c-a2',
        courseTitle: 'المستوى A2 — ما قبل المتوسط',
        serial: 'LNG-2026-A2-0289',
        issuedAt: daysFromNowISO(-42),
        image: CERT_IMAGE
      }
    ];

    for (let c = 3; c <= 110; c++) {
      const course = pick(rng, courses);
      certificates.push({
        id: 'cert-' + c,
        studentId: 'u-stu-' + randInt(rng, 2, 500),
        courseId: course.id,
        courseTitle: course.title,
        serial: 'LNG-2026-' + course.level + '-' + String(1000 + c),
        issuedAt: daysFromNowISO(-randInt(rng, 2, 350)),
        image: CERT_IMAGE
      });
    }

    // 12. Tickets (32 total — open/in_progress/closed)
    const tickets = [
      {
        id: 'tkt-1',
        userId: 'u-stu-1',
        subject: 'استفسار حول تجديد اشتراك مستوى B1',
        message: 'أرغب في تفعيل كود الخصم عند تجديد الشهر القادم.',
        status: 'open',
        reply: '',
        createdAt: daysFromNowISO(-1)
      }
    ];

    const ticketSubjects = [
      { subject: 'مشكلة في فتح ملف PDF للمحاضرة', message: 'الملف لا يظهر على الهاتف، يرجى المساعدة.', reply: 'تم تحديث رابط الملف، يمكنك المحاولة الآن.' },
      { subject: 'طلب تغيير موعد المجموعة المسائية', message: 'هل يمكن الانتقال إلى مجموعة الأحد والأربعاء؟', reply: 'تم تحويل طلبك للمشرف المختص وسيتم النقل اليوم.' },
      { subject: 'تأكيد تفعيل إيصال InstaPay', message: 'قمت برفع الإيصال منذ ساعتين وأنتظر التفعيل.', reply: 'تمت مراجعة الإيصال وتفعيل اشتراكك بنجاح.' },
      { subject: 'إعادة ضبط الجهاز المسجل', message: 'قمت بشراء هاتف جديد وأحتاج لفك قفل الجهاز.', reply: 'تم فك ارتباط الجهاز القديم، يمكنك تسجيل الدخول الآن.' },
      { subject: 'استفسار عن شهادة إتمام المستوى', message: 'أنهيت الاختبار النهائي ولم تظهر الشهادة بعد.', reply: 'تم إصدار الشهادة وإضافتها لحسابك.' }
    ];
    const ticketStatuses = ['open', 'in_progress', 'closed'];

    for (let tk = 2; tk <= 32; tk++) {
      const tpl = pick(rng, ticketSubjects);
      const st = ticketStatuses[tk % 3];
      tickets.push({
        id: 'tkt-' + tk,
        userId: 'u-stu-' + randInt(rng, 2, 500),
        subject: tpl.subject,
        message: tpl.message,
        status: st,
        reply: st === 'open' ? '' : tpl.reply,
        createdAt: daysFromNowISO(-randInt(rng, 0, 90))
      });
    }

    // 13. Announcements (12 total)
    const announcementTemplates = [
      { title: 'تحديث مواعيد نادي المحادثة', body: 'تُعقد جلسات نادي المحادثة والنطق يومي الثلاثاء والخميس الساعة 8:00 مساءً بتوقيت القاهرة.', audience: 'all' },
      { title: 'إتاحة اختبارات تحديد المستوى المحدثة', body: 'تمت إضافة أسئلة جديدة لتقييم المستويات المتقدمة C1 وC2 بدقة أعلى.', audience: 'students' },
      { title: 'تذكير برفع تسجيلات التحدث الأسبوعية', body: 'يرجى من جميع الطلاب رفع مهام التحدث قبل نهاية يوم الجمعة ليتم تقييمها.', audience: 'students' },
      { title: 'اجتماع المعلمين الشهري لتطوير المناهج', body: 'يعقد الاجتماع الدوري للمعلمين يوم السبت الساعة 4:00 عصراً لمراجعة خطة الشهر الجديد.', audience: 'teachers' },
      { title: 'خصم خاص لتجديد الاشتراكات السنوية', body: 'استخدم كود LANGUENA20 للحصول على خصم 20% عند تجديد مستواك الحالي.', audience: 'all' },
      { title: 'إطلاق مجموعات جديدة لمستوى B1 وB2', body: 'تم فتح باب الحجز في المجموعات المسائية الجديدة لهذا الشهر.', audience: 'all' }
    ];
    const announcements = [];
    for (let a = 1; a <= 12; a++) {
      const tpl = announcementTemplates[(a - 1) % announcementTemplates.length];
      announcements.push({
        id: 'ann-' + a,
        title: tpl.title,
        body: tpl.body,
        audience: tpl.audience,
        createdAt: daysFromNowISO(-(a * 14 - 12))
      });
    }

    // 14. Notifications (36 total)
    const notifications = [
      {
        id: 'notif-1',
        userId: 'u-stu-1',
        text: 'اشتراكك في كورس المستوى B1 ينتهي خلال يومين.',
        read: false,
        createdAt: daysFromNowISO(0)
      }
    ];
    const notifTexts = [
      'تم اعتماد دفعتك البنكية وتفعيل اشتراكك بنجاح.',
      'تم تقييم مهمة التحدث الخاصة بك، يمكنك الاطلاع على الدرجة.',
      'تذكير: موعد المحاضرة المباشرة اليوم الساعة 8:00 مساءً.',
      'تم الرد على تذكرة الدعم الفني الخاصة بك.',
      'صدرت شهادة إتمام المستوى الجديدة في حسابك.'
    ];
    for (let n = 2; n <= 36; n++) {
      const targetUser = n <= 6
        ? 'u-stu-1'
        : n <= 12
          ? 'u-tch-1'
          : n <= 16
            ? 'u-sup-1'
            : 'u-stu-' + randInt(rng, 2, 120);
      notifications.push({
        id: 'notif-' + n,
        userId: targetUser,
        text: pick(rng, notifTexts),
        read: n > 14,
        createdAt: daysFromNowISO(-randInt(rng, 0, 30))
      });
    }

    // 15. Student Notes (25 total)
    const studentNotes = [
      {
        id: 'sn-1',
        studentId: 'u-stu-1',
        courseId: 'c-b1',
        text: 'مراجعة قاعدة المضارع التام قبل المحاضرة القادمة.',
        createdAt: daysFromNowISO(-2)
      }
    ];
    const stuNoteSamples = [
      'تلخيص أهم المفردات الجديدة من المحاضرة الثالثة.',
      'التدرب على الجمل الشرطية النوع الثاني والثالث.',
      'مراجعة ملاحظات المعلم على النطق الصوتي.',
      'حل تدريبات القراءة قبل موعد الاختبار النصفي.'
    ];
    for (let sn = 2; sn <= 25; sn++) {
      studentNotes.push({
        id: 'sn-' + sn,
        studentId: sn <= 5 ? 'u-stu-1' : 'u-stu-' + randInt(rng, 2, 100),
        courseId: pick(rng, courseIds),
        text: pick(rng, stuNoteSamples),
        createdAt: daysFromNowISO(-randInt(rng, 1, 90))
      });
    }

    // 16. Private Teacher Notes (30 total)
    const privateTeacherNotes = [
      {
        id: 'ptn-1',
        teacherId: 'u-tch-1',
        studentId: 'u-stu-1',
        text: 'نطق ممتاز، يحتاج فقط إلى مزيد من التدريب على استخدام الروابط الزمنية.',
        createdAt: daysFromNowISO(-3)
      }
    ];
    const tchNoteSamples = [
      'مشاركة فعالة في المحادثة، مستعد للانتقال للمستوى التالي.',
      'يحتاج إلى متابعة إضافية في استخدام أزمنة الماضي.',
      'تقدم ملحوظ في مهارة الاستماع خلال الأسابيع الأخيرة.',
      'أداء منضبط وحضور منتظم في جميع المحاضرات.'
    ];
    for (let ptn = 2; ptn <= 30; ptn++) {
      privateTeacherNotes.push({
        id: 'ptn-' + ptn,
        teacherId: ptn <= 10 ? 'u-tch-1' : pick(rng, approvedTeacherIds),
        studentId: 'u-stu-' + randInt(rng, 1, 200),
        text: pick(rng, tchNoteSamples),
        createdAt: daysFromNowISO(-randInt(rng, 1, 120))
      });
    }

    // 17. Internal Messages (24 total)
    const internalMessages = [
      {
        id: 'msg-1',
        fromId: 'u-sup-1',
        toId: 'u-adm-1',
        text: 'تمت مراجعة إيصال الطالب أحمد طارق لكورس B2 وهو بانتظار الاعتماد النهائي.',
        createdAt: daysFromNowISO(-1)
      }
    ];
    const staffIds = ['u-adm-1', 'u-sup-1', 'u-sup-2', 'u-sup-3', 'u-sup-4', 'u-tch-1', 'u-tch-3', 'u-tch-4'];
    const msgSamples = [
      'يرجى مراجعة طلب فتح المجموعة المسائية الجديدة لمستوى A2.',
      'تم التواصل مع الطلاب المتغيبين أكثر من أسبوع وتنشيط حساباتهم.',
      'تم رفع ملفات المحاضرة الجديدة ومراجعتها بالكامل.',
      'نرجو اعتماد الدفعات المعلقة قبل نهاية اليوم الدراسي.'
    ];
    for (let m = 2; m <= 24; m++) {
      const fromId = pick(rng, staffIds);
      let toId = pick(rng, staffIds);
      if (toId === fromId) toId = fromId === 'u-adm-1' ? 'u-sup-1' : 'u-adm-1';
      internalMessages.push({
        id: 'msg-' + m,
        fromId: fromId,
        toId: toId,
        text: pick(rng, msgSamples),
        createdAt: daysFromNowISO(-randInt(rng, 0, 60))
      });
    }

    // 18. Activity Log (120 total spanning 12 months)
    const activityLog = [
      {
        id: 'act-1',
        actorName: 'إدارة Languena',
        role: 'admin',
        message: 'تم تهيئة بيانات المنصة وتحديث السجل السنوي',
        createdAt: daysFromNowISO(-1)
      }
    ];
    const actActors = [
      { actorName: 'إدارة Languena', role: 'admin', message: 'اعتماد دفعة مالية جديدة وتفعيل الاشتراك' },
      { actorName: 'م. نورهان علي', role: 'supervisor', message: 'مراجعة تذكرة دعم فني والرد على الطالب' },
      { actorName: 'أ. سارة محمود', role: 'teacher', message: 'تقييم مهمة تحدث وإضافة ملاحظة للطالب' },
      { actorName: 'نظام المنصة', role: 'system', message: 'إصدار شهادة إتمام مستوى بعد اجتياز الاختبار النهائي' }
    ];
    for (let a = 2; a <= 120; a++) {
      const tpl = pick(rng, actActors);
      activityLog.push({
        id: 'act-' + a,
        actorName: tpl.actorName,
        role: tpl.role,
        message: tpl.message,
        createdAt: daysFromNowISO(-Math.floor(((a - 1) * 364) / 120))
      });
    }

    return {
      settings: {
        academyName: 'أكاديمية Languena للغات',
        vodafoneCash: '01098765432',
        instaPay: 'languena@instapay',
        maintenanceMode: false,
        inactivityDays: 7
      },
      users: users,
      courses: courses,
      enrollments: enrollments,
      payments: payments,
      coupons: coupons,
      placementQuestions: placementQuestions,
      exams: exams,
      submissions: submissions,
      certificates: certificates,
      tickets: tickets,
      announcements: announcements,
      notifications: notifications,
      studentNotes: studentNotes,
      privateTeacherNotes: privateTeacherNotes,
      expenses: expenses,
      activityLog: activityLog,
      internalMessages: internalMessages,
      groups: groups
    };
  }

  function getDB() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      if (!raw) {
        const seed = buildSeedData();
        localStorage.setItem(DB_KEY, JSON.stringify(seed));
        return seed;
      }
      const db = JSON.parse(raw);
      const seededIds = ['c-a1', 'c-a2', 'c-b1', 'c-b2', 'c-c1', 'c-c2'];
      const needsCourseSync = !Array.isArray(db.courses) ||
        !db.courses.some(function (c) { return c.id === 'c-a2'; }) ||
        db.courses.some(function (c) {
          return seededIds.indexOf(c.id) !== -1 && !c.teacherName;
        });
      if (needsCourseSync) {
        db.courses = buildSeedData().courses;
        localStorage.setItem(DB_KEY, JSON.stringify(db));
      } else {
        const courseImageMap = {
          'c-a1': '../assets/images/course-a1.webp',
          'c-a2': '../assets/images/course-a2.webp',
          'c-b1': '../assets/images/course-b1.webp',
          'c-b2': '../assets/images/course-b2.webp',
          'c-c1': '../assets/images/course-c1.webp',
          'c-c2': '../assets/images/course-c2.webp'
        };
        let courseImagesChanged = false;
        db.courses.forEach(function (c) {
          if (courseImageMap[c.id] && (!c.image || c.image.indexOf('.jpg') !== -1)) {
            c.image = courseImageMap[c.id];
            courseImagesChanged = true;
          }
        });
        if (courseImagesChanged) {
          localStorage.setItem(DB_KEY, JSON.stringify(db));
        }
      }
      if (!Array.isArray(db.groups)) {
        db.groups = buildSeedData().groups;
        localStorage.setItem(DB_KEY, JSON.stringify(db));
      }
      const seedUsers = buildSeedData().users;
      if (!Array.isArray(db.users)) {
        db.users = seedUsers;
        localStorage.setItem(DB_KEY, JSON.stringify(db));
      } else {
        let usersChanged = false;
        seedUsers.forEach(function (su) {
          const exists = db.users.some(function (u) {
            return u.id === su.id || u.email === su.email;
          });
          if (!exists) {
            db.users.push(su);
            usersChanged = true;
          }
        });
        if (usersChanged) {
          localStorage.setItem(DB_KEY, JSON.stringify(db));
        }
      }
      return db;
    } catch (err) {
      const seed = buildSeedData();
      localStorage.setItem(DB_KEY, JSON.stringify(seed));
      return seed;
    }
  }

  function saveDB(db) {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
    return db;
  }

  function resetDemoData() {
    const seed = buildSeedData();
    saveDB(seed);
    localStorage.removeItem(SESSION_KEY);
    return seed;
  }

  function getCurrentUser() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return null;
    }
  }

  function setCurrentUser(user) {
    if (!user) {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    return user;
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
  }

  function logActivity(actorName, role, message) {
    const db = getDB();
    db.activityLog = db.activityLog || [];
    db.activityLog.unshift({
      id: 'act-' + Date.now(),
      actorName: actorName || 'نظام المنصة',
      role: role || 'system',
      message: message,
      createdAt: new Date().toISOString()
    });
    saveDB(db);
  }

  /* ------------------------------------------------------------------------
     UI Preferences (Theme, Font Size, Language/Direction) & Toast Helper
     ------------------------------------------------------------------------ */
  function getUIPrefs() {
    try {
      const raw = localStorage.getItem(UI_PREFS_KEY);
      return raw ? JSON.parse(raw) : { theme: 'light', font: 'md', lang: 'ar' };
    } catch (err) {
      return { theme: 'light', font: 'md', lang: 'ar' };
    }
  }

  function applyUIPrefs(prefs) {
    const root = document.documentElement;
    root.setAttribute('data-theme', prefs.theme || 'light');
    root.setAttribute('data-font', prefs.font || 'md');
    const lang = prefs.lang || 'ar';
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'en' ? 'ltr' : 'rtl');
  }

  function initUI() {
    const prefs = getUIPrefs();
    applyUIPrefs(prefs);
    return prefs;
  }

  function toggleTheme() {
    const prefs = getUIPrefs();
    prefs.theme = prefs.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(UI_PREFS_KEY, JSON.stringify(prefs));
    applyUIPrefs(prefs);
    return prefs.theme;
  }

  function cycleFontSize() {
    const order = ['sm', 'md', 'lg'];
    const prefs = getUIPrefs();
    const nextIndex = (order.indexOf(prefs.font) + 1) % order.length;
    prefs.font = order[nextIndex];
    localStorage.setItem(UI_PREFS_KEY, JSON.stringify(prefs));
    applyUIPrefs(prefs);
    return prefs.font;
  }

  function toggleLang() {
    const prefs = getUIPrefs();
    prefs.lang = prefs.lang === 'ar' ? 'en' : 'ar';
    localStorage.setItem(UI_PREFS_KEY, JSON.stringify(prefs));
    applyUIPrefs(prefs);
    return prefs.lang;
  }

  function showToast(message, type) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    const variant = type ? 'toast-' + type : 'toast-info';
    toast.className = 'toast ' + variant;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
      setTimeout(function () {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 220);
    }, 3200);
  }

  // Auto-apply UI preferences on load
  if (typeof document !== 'undefined') {
    initUI();
  }

  global.LanguenaStore = {
    DB_KEY: DB_KEY,
    getDB: getDB,
    saveDB: saveDB,
    resetDemoData: resetDemoData,
    getCurrentUser: getCurrentUser,
    setCurrentUser: setCurrentUser,
    logout: logout,
    logActivity: logActivity,
    initUI: initUI,
    toggleTheme: toggleTheme,
    cycleFontSize: cycleFontSize,
    toggleLang: toggleLang,
    showToast: showToast
  };
})(window);
