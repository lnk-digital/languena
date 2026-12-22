/* ==========================================================================
   Languena Language Academy — Shared Mobile UI & Drawer Controller
   Handles:
   1. Dashboard off-canvas RTL sidebar drawer (< 992px)
   2. Public portal navbar mobile drawer (< 769px)
   3. Elementor header mobile drawer on portal/courses.html (<= 1024px)
   4. Automatic responsive table wrapper safety net
   ========================================================================== */
(function () {
  'use strict';

  function createHamburgerIcon() {
    return (
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<line x1="3" y1="6" x2="21" y2="6"></line>' +
      '<line x1="3" y1="12" x2="21" y2="12"></line>' +
      '<line x1="3" y1="18" x2="21" y2="18"></line>' +
      '</svg>'
    );
  }

  function wrapBareTables() {
    var tables = document.querySelectorAll('table.data-table');
    for (var i = 0; i < tables.length; i++) {
      var tbl = tables[i];
      if (!tbl.closest('.table-responsive')) {
        var wrapper = document.createElement('div');
        wrapper.className = 'table-responsive';
        tbl.parentNode.insertBefore(wrapper, tbl);
        wrapper.appendChild(tbl);
      }
    }
  }

  function createUtilityMirrorRow() {
    var specs = [
      { id: 'btnToggleTheme', fallback: 'المظهر' },
      { id: 'btnCycleFont', fallback: 'الخط' },
      { id: 'btnToggleLang', fallback: 'EN' }
    ];
    var row = document.createElement('div');
    row.className = 'lgn-drawer-utilities';
    var hasAny = false;

    specs.forEach(function (spec) {
      var target = document.getElementById(spec.id);
      if (!target) return;
      hasAny = true;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lgn-drawer-util-btn';
      btn.textContent = (target.textContent || spec.fallback).trim();
      btn.addEventListener('click', function () {
        target.click();
        setTimeout(function () {
          btn.textContent = (target.textContent || spec.fallback).trim();
        }, 30);
      });
      row.appendChild(btn);
    });

    return hasAny ? row : null;
  }

  function buildPublicDrawer() {
    if (document.getElementById('lgn-mobile-drawer')) {
      return {
        backdrop: document.getElementById('lgn-mobile-backdrop'),
        drawer: document.getElementById('lgn-mobile-drawer')
      };
    }

    var current = (window.location.pathname.split('/').pop() || '').toLowerCase();

    var backdrop = document.createElement('div');
    backdrop.id = 'lgn-mobile-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');

    var drawer = document.createElement('aside');
    drawer.id = 'lgn-mobile-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-label', 'القائمة الرئيسية');
    drawer.setAttribute('aria-hidden', 'true');

    function linkClass(target) {
      return current === target ? 'lgn-drawer-link is-active' : 'lgn-drawer-link';
    }

    drawer.innerHTML =
      '<div class="lgn-drawer-header">' +
        '<a href="../index.html" class="lgn-drawer-brand">' +
          '<img src="../assets/images/cropped-logo-1-1-192x192-5ab104f9.png" alt="Languena">' +
          '<span>أكاديمية Languena</span>' +
        '</a>' +
        '<button type="button" class="lgn-drawer-close" id="lgnDrawerCloseBtn" aria-label="إغلاق القائمة">×</button>' +
      '</div>' +
      '<nav class="lgn-drawer-nav" aria-label="روابط التنقل">' +
        '<a href="../index.html" class="lgn-drawer-link">الرئيسية</a>' +
        '<a href="courses.html" class="' + linkClass('courses.html') + '">الكورسات والعروض</a>' +
        '<a href="placement-test.html" class="' + linkClass('placement-test.html') + '">اختبار تحديد المستوى</a>' +
      '</nav>' +
      '<div class="lgn-drawer-footer">' +
        '<a href="placement-test.html" class="lgn-drawer-cta">ابدأ اختبار تحديد المستوى</a>' +
        '<a href="courses.html" class="lgn-drawer-cta-outline">تصفح الكورسات والعروض</a>' +
      '</div>';

    var utilRow = createUtilityMirrorRow();
    if (utilRow) {
      var footerEl = drawer.querySelector('.lgn-drawer-footer');
      drawer.insertBefore(utilRow, footerEl);
    }

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    return { backdrop: backdrop, drawer: drawer };
  }

  function initDashboardSidebar(sidebar) {
    var navbar = document.querySelector('.portal-navbar');
    if (!navbar) return;

    if (!document.getElementById('lgnSidebarToggleBtn')) {
      var toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.id = 'lgnSidebarToggleBtn';
      toggleBtn.className = 'lgn-sidebar-toggle-btn';
      toggleBtn.setAttribute('aria-label', 'فتح القائمة الجانبية');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.innerHTML = createHamburgerIcon();
      navbar.insertBefore(toggleBtn, navbar.firstChild);
    }

    var backdrop = document.getElementById('lgnSidebarBackdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'lgnSidebarBackdrop';
      backdrop.className = 'lgn-sidebar-backdrop';
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.appendChild(backdrop);
    }

    if (!sidebar.querySelector('.lgn-sidebar-drawer-header')) {
      var header = document.createElement('div');
      header.className = 'lgn-sidebar-drawer-header';
      header.innerHTML =
        '<span class="lgn-sidebar-drawer-title">القائمة</span>' +
        '<button type="button" class="lgn-sidebar-close-btn" id="lgnSidebarCloseBtn" aria-label="إغلاق القائمة">×</button>';
      sidebar.insertBefore(header, sidebar.firstChild);
    }

    if (!sidebar.querySelector('.lgn-mobile-only-controls')) {
      var mobileControls = document.createElement('div');
      mobileControls.className = 'lgn-mobile-only-controls';

      var utilRow = createUtilityMirrorRow();
      if (utilRow) {
        mobileControls.appendChild(utilRow);
      }

      var homeLink = document.createElement('a');
      homeLink.href = '../index.html';
      homeLink.className = 'lgn-drawer-cta-outline';
      homeLink.textContent = 'الرئيسية';
      mobileControls.appendChild(homeLink);

      var logoutTarget = document.getElementById('btnLogout');
      if (logoutTarget) {
        var logoutBtn = document.createElement('button');
        logoutBtn.type = 'button';
        logoutBtn.className = 'lgn-drawer-cta';
        logoutBtn.textContent = (logoutTarget.textContent || 'تسجيل الخروج').trim();
        logoutBtn.addEventListener('click', function () {
          logoutTarget.click();
        });
        mobileControls.appendChild(logoutBtn);
      }

      sidebar.appendChild(mobileControls);
    }

    var btn = document.getElementById('lgnSidebarToggleBtn');
    var closeBtn = document.getElementById('lgnSidebarCloseBtn');

    function openSidebar() {
      sidebar.classList.add('is-open');
      backdrop.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      backdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeSidebar() {
      sidebar.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    btn.addEventListener('click', function () {
      if (sidebar.classList.contains('is-open')) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });

    if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
    backdrop.addEventListener('click', closeSidebar);

    sidebar.addEventListener('click', function (e) {
      if (e.target.closest('.sidebar-link')) {
        closeSidebar();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sidebar.classList.contains('is-open')) {
        closeSidebar();
      }
    });
  }

  function initPublicPortalNavbar() {
    var navbar = document.querySelector('.portal-navbar');
    var elementorToggles = document.querySelectorAll('.elementor-menu-toggle');
    if (!navbar && elementorToggles.length === 0) return;

    var refs = buildPublicDrawer();
    var backdrop = refs.backdrop;
    var drawer = refs.drawer;
    var closeBtn = document.getElementById('lgnDrawerCloseBtn');

    function openDrawer() {
      backdrop.classList.add('is-open');
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      backdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      backdrop.classList.remove('is-open');
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    if (navbar && !document.getElementById('lgnPortalMenuBtn')) {
      navbar.classList.add('lgn-public-navbar');
      var menuBtn = document.createElement('button');
      menuBtn.type = 'button';
      menuBtn.id = 'lgnPortalMenuBtn';
      menuBtn.className = 'lgn-portal-menu-btn';
      menuBtn.setAttribute('aria-label', 'فتح قائمة التنقل');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.innerHTML = createHamburgerIcon();
      navbar.insertBefore(menuBtn, navbar.firstChild);

      menuBtn.addEventListener('click', function () {
        if (drawer.classList.contains('is-open')) {
          closeDrawer();
          menuBtn.setAttribute('aria-expanded', 'false');
        } else {
          openDrawer();
          menuBtn.setAttribute('aria-expanded', 'true');
        }
      });
    }

    if (elementorToggles.length > 0) {
      document.addEventListener('click', function (e) {
        var toggle = e.target.closest('.elementor-menu-toggle');
        if (toggle) {
          e.preventDefault();
          e.stopPropagation();
          if (drawer.classList.contains('is-open')) {
            closeDrawer();
          } else {
            openDrawer();
          }
        }
      }, true);
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        closeDrawer();
        var pb = document.getElementById('lgnPortalMenuBtn');
        if (pb) pb.setAttribute('aria-expanded', 'false');
      });
    }

    backdrop.addEventListener('click', function () {
      closeDrawer();
      var pb = document.getElementById('lgnPortalMenuBtn');
      if (pb) pb.setAttribute('aria-expanded', 'false');
    });

    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        closeDrawer();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  function init() {
    wrapBareTables();
    var sidebar = document.querySelector('.dashboard-sidebar');
    if (sidebar) {
      initDashboardSidebar(sidebar);
    } else {
      initPublicPortalNavbar();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
