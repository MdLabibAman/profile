(() => {
  const I18N = {
    en: {
      navAbout: 'About',
      navConnect: 'Connect',
      heroMeta: 'Student · HSC ’27 · Bangladesh',
      shareBtn: 'Copy Link',
      coverTag: 'Still unbothered',
      aboutKicker: '01 · ABOUT',
      aboutTitle: 'Keep it simple, stay focused',
      hlStatusLabel: 'Current Chapter',
      hlStatusValue: 'Student · HSC ’27',
      hlRegionLabel: 'Country',
      hlRegionValue: 'Bangladesh',
      hlMindsetLabel: 'Mindset',
      hlMindsetValue: 'Still unbothered',
      connectKicker: '02 · CONNECT',
      connectTitle: 'Say hello safely',
      connectSub: 'Reach out via direct message on Facebook or Instagram.',
      privacyNote: 'For privacy, phone numbers, home addresses, and school details are not listed publicly on this page.',
      footerText: '© 2026 MD LABIB AMAN',
      linkCopied: 'Link copied!',
    },
    bn: {
      navAbout: 'পরিচিতি',
      navConnect: 'যোগাযোগ',
      heroMeta: 'ছাত্র · এইচএসসি ’২৭ · বাংলাদেশ',
      shareBtn: 'লিংক কপি',
      coverTag: 'তবুও নির্বিকার',
      aboutKicker: '০১ · পরিচিতি',
      aboutTitle: 'সহজ থাকা, নিজের লক্ষ্যে স্থির থাকা',
      hlStatusLabel: 'বর্তমান অধ্যায়',
      hlStatusValue: 'ছাত্র · এইচএসসি ’২৭',
      hlRegionLabel: 'দেশ',
      hlRegionValue: 'বাংলাদেশ',
      hlMindsetLabel: 'জীবনদর্শন',
      hlMindsetValue: 'নির্বিকার ও অবিচল',
      connectKicker: '০২ · যোগাযোগ',
      connectTitle: 'নিরাপদে যুক্ত হও',
      connectSub: 'Facebook বা Instagram-এ সরাসরি মেসেজ দিতে পারো।',
      privacyNote: 'নিরাপত্তা ও গোপনীয়তার জন্য এই পেজে কোনো ফোন নম্বর, বাসার ঠিকানা বা শিক্ষাপ্রতিষ্ঠানের নাম প্রকাশ করা হয়নি।',
      footerText: '© ২০২৬ MD LABIB AMAN',
      linkCopied: 'লিংক কপি হয়েছে!',
    },
    both: {
      navAbout: 'About',
      navConnect: 'Connect',
      heroMeta: 'Student · HSC ’27 · Bangladesh',
      shareBtn: 'Copy Link',
      coverTag: 'Still unbothered · নির্বিকার',
      aboutKicker: '01 · ABOUT / পরিচিতি',
      aboutTitle: 'Keep it simple, stay focused · সহজ ও স্থির',
      hlStatusLabel: 'Current Chapter / বর্তমান',
      hlStatusValue: 'Student · HSC ’27',
      hlRegionLabel: 'Country / দেশ',
      hlRegionValue: 'Bangladesh · বাংলাদেশ',
      hlMindsetLabel: 'Mindset / দর্শন',
      hlMindsetValue: 'Still unbothered · নির্বিকার',
      connectKicker: '02 · CONNECT / যোগাযোগ',
      connectTitle: 'Say hello safely · নিরাপদে যুক্ত হও',
      connectSub: 'Direct message on Facebook or Instagram · Facebook বা Instagram-এ মেসেজ দাও।',
      privacyNote: 'For privacy, phone numbers, home addresses, and school details are not listed publicly · গোপনীয়তার জন্য ফোন নম্বর, ঠিকানা ও শিক্ষাপ্রতিষ্ঠানের নাম এখানে দেওয়া হয়নি।',
      footerText: '© 2026 MD LABIB AMAN',
      linkCopied: 'Link copied / লিংক কপি হয়েছে!',
    },
  };

  let currentLang = 'both';
  let toastTimer = null;

  try {
    const saved = localStorage.getItem('la_pub_lang');
    if (saved && I18N[saved]) currentLang = saved;
  } catch (_) {}

  function applyLang(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    document.body.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang === 'bn' ? 'bn' : 'en');
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-set-lang') === lang);
    });
    try {
      localStorage.setItem('la_pub_lang', lang);
    } catch (_) {}
  }

  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.getAttribute('data-set-lang')));
  });

  const header = document.getElementById('siteHeader');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 16);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const toastEl = document.getElementById('toast');
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  async function copyPageLink() {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(I18N[currentLang].linkCopied);
  }

  document.getElementById('shareBtn').addEventListener('click', copyPageLink);
  document.getElementById('footerCopyBtn').addEventListener('click', copyPageLink);

  const lightbox = document.getElementById('lightbox');
  const closeLb = () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  };
  document.getElementById('openCoverBtn').addEventListener('click', () => {
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  });
  document.getElementById('lbClose').addEventListener('click', closeLb);
  document.getElementById('lbBackdrop').addEventListener('click', closeLb);
  document.addEventListener('keydown', (e) => {
    if (!lightbox.hidden && e.key === 'Escape') closeLb();
  });

  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in-view'));
  }

  applyLang(currentLang);
})();
