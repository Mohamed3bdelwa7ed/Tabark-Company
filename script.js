/* =====================================================
   Tabarak – Construction Materials & Contracting
   script.js
   ===================================================== */

(function () {
  'use strict';

  /* ---------- DOM References ---------- */
  const header       = document.querySelector('header');
  const heroSection  = document.getElementById('home');
  const menuToggle   = document.getElementById('menu-toggle');
  const mobileMenu   = document.getElementById('mobile-menu');
  const navLinks     = document.querySelectorAll('.nav-link');
  const fadeEls      = document.querySelectorAll('.fade-in');
  const sections     = document.querySelectorAll('section[id]');

  /* ---------- 1. Hero entrance ---------- */
  window.addEventListener('load', () => {
    if (heroSection) heroSection.classList.add('loaded');
  });

  /* ---------- 2. Header scroll behavior ---------- */
  function handleHeaderScroll() {
    const scrolled = window.scrollY > 60;
    header.classList.toggle('scrolled', scrolled);
    header.classList.toggle('transparent', !scrolled);
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll(); // run once on load

  /* ---------- 3. Mobile menu toggle ---------- */
  menuToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    menuToggle.innerHTML = isOpen
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile menu on link click
  mobileMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
      document.body.style.overflow = '';
    });
  });

  /* ---------- 4. Smooth scroll ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = 74; // header height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---------- 5. Active nav highlight ---------- */
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          link.classList.toggle('active', href === `#${id}`);
        });
      }
    });
  }, { threshold: 0.25, rootMargin: '-74px 0px 0px 0px' });

  sections.forEach(s => sectionObserver.observe(s));

  /* ---------- 6. Scroll-reveal animations ---------- */
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target); // animate once
      }
    });
  }, { threshold: 0.1 });

  fadeEls.forEach(el => fadeObserver.observe(el));

  /* ---------- 9. Gallery lightbox (simple) ---------- */
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;
      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position:fixed;inset:0;background:rgba(0,0,0,0.92);
        display:flex;align-items:center;justify-content:center;
        z-index:9999;cursor:zoom-out;padding:20px;
      `;
      const clone = document.createElement('img');
      clone.src = img.src;
      clone.style.cssText = 'max-width:90vw;max-height:90vh;object-fit:contain;border-radius:8px;box-shadow:0 20px 60px rgba(0,0,0,0.5);';
      overlay.appendChild(clone);
      overlay.addEventListener('click', () => overlay.remove());
      document.body.appendChild(overlay);
    });
  });

  /* ============================================================
   products.js — Tabarak Products Section
   - Product data (5 categories × 30 items each)
   - Accordion open/close
   - Per-category search + live count
   - Scroll-reveal animations
   ============================================================ */

/* ============================================================
   PRODUCT DATA
   Each item: { name, price }
   ============================================================ */

const PRODUCTS = {

  /* ---- 1. البراميل الصناعية ---- */
  drums: [
    { name: 'درام تنر ناشنول', price: '5' },
    { name: 'درام اس بي ار رقم 1', price: '13' },
    { name: 'درام جيتا ابيض ', price: '6.25' },
    { name: 'درام بستمات GTC', price: '7.75' },
    { name: 'درام أملشن GTC', price: '15' },
    { name: 'درام نص لمعة GTC', price: '17.5' },
    { name: 'درام معجون اكريليك GTC', price: '5' },
    { name: 'درام معجون سميك GTC', price: '4.75' },
    { name: 'درام معجون حوائط GTC', price: '4.5' },
    { name: 'درام جوتن فينومستك', price: '25.5' },
    { name: 'درام تنر BBC', price: '9.5' },
    { name: 'درام بلاستك GTC', price: '9.75' },
    { name: 'درام ربع لمعة GTC', price: '19.25' },
    { name: 'درام معجون جيبسوم بورد', price: '4.5.' },
    { name: 'درام جيتا بوند GTC', price: '9' },
    { name: 'درام جيتاروف عادي', price: '11.25' },
    { name: 'درام جيتاروف بالالياف', price: '11.75.' },
    { name: 'درام املشن SIPES', price: '7' },
    { name: 'درام سيجما همبل', price: '7.5' },
    { name: 'درام زفتة', price: '5' },
    { name: 'درام املشن KPC', price: '7.25' },
    { name: 'درام اساسي KPC', price: '9' },
    { name: 'درام ابيض للطرق', price: '20.5' },
    { name: 'برميل فارغ كبير بغطاء', price: '5' },
    { name: 'برميل فارغ صغير بغطاء', price: '3.25' },
    { name: 'برميل فارغ كبير', price: '3.5' },
    { name: 'برميل فارغ صغير', price: '2.5' },
    { name: 'درام SPR رقم 1', price: '13' },
    { name: 'درام SPR بدون رقم', price: '10.5' },
    { name: 'درام SPR الغانم الاصلي', price: '14.75' }
  ], // 30 عنصر

  paints: [
    { name: 'جالون املشن GTC', price: '3.75' },
    { name: 'جالون بستمات GTC', price: '2.25' },
    { name: 'جالون جيتابوند GTC', price: '3' },
    { name: 'جالون نص لمعة GTC', price: '4' },
    { name: 'جالون ربع لمعة GTC', price: '4.5' },
    { name: 'جالون 410 GTC', price: '5' },
    { name: 'جالون معجون حوائط GTC', price: '1.5' },
    { name: 'جالون جيتاروف GTC', price: '3.25' },
    { name: 'جالون رولتكس وسط GTC', price: '3.25' },
    { name: 'جالون معجون GTC', price: '1.5' },
    { name: 'جالون زنك اصفر GTC', price: '7.25' },
    { name: 'جالون اساس احمر GTC', price: '3.5' },
    { name: 'جالون اسود GTC', price: '5.25' },
    { name: 'جالون زياتي ناشنول لماع 800', price: '5.5' },
    { name: 'جالون زياتي ناشنول نص لمعة 800', price: '5.5' },
    { name: 'جالون زياتي ناشنول مطفي 800', price: '5.5' },
    { name: 'جالون ناري ناشنول لماع 800', price: '8' },
    { name: 'جالون ناري ناشنول نص لمعة 800', price: '8' },
    { name: 'جالون ناري ناشنول مطفي 800', price: '8' },
    { name: 'جالون اساس ناري رمادي', price: '7.75' },
    { name: 'جالون لكر ناري شفاف ناشنول', price: '7.75' },
    { name: 'جالون سيلر ناري ناشنول', price: '7.75' },
    { name: 'جالون اساس ناري ابيض ناشنول', price: '7.75' },
    { name: 'جالون زياتي اسود لماع 890', price: '8.25' },
    { name: 'جالون ناري اسود لماع 890', price: '8.25' },
    { name: 'جالون ناري اسود مطفي 890', price: '8.25' },
    { name: 'جالون تنر ناشنول', price: '2' },
    { name: 'جالون تنر تشطيب ناشنول', price: '4' },
    { name: 'جالون زياتي شكولاتة 752', price: '5.5' },
    { name: 'جالون ناري شكولاتة 752', price: '8.25' },
    { name: 'جالون هامر فنش شكولاتة 752', price: '6' },
    { name: 'جالون زياتي ليموني 345', price: '5.5' },
    { name: 'جالون زياتي جونكوال 818', price: '5.5' },
    { name: 'جالون زياتي اخضر 555', price: '5.5' },
    { name: 'جالون ناري اخضر 555', price: '8.25' },
    { name: 'جالون زياتي احمر 670', price: '5.5' },
    { name: 'جالون زياتي فيروزي 517 ', price: '5.75' },
    { name: 'جالون هامر فنش احمر 670', price: '6.5' },
    { name: 'جالون زياتي ازري 420', price: '5.5' },
    { name: 'جالون هامر 850', price: '6' },
    { name: 'جالون هامر 295', price: '6' },
    { name: 'جالون هامر 895', price: '6' },
    { name: 'جالون هامر 103', price: '6' },
    { name: 'جالون هامر 904', price: '6' },
    { name: 'جالون زياتي اسود للطرق', price: '6' },
    { name: 'جالون زياتي اصفر للطرق', price: '6.5' },
    { name: 'جالون تربنتين Royal', price: '1.5' },
    { name: 'جالون بي بوند Royal', price: '1.5' },
    { name: 'جالون اكريليك ابيض Royal', price: '2' },
    { name: 'جالون ناري ابيض لماع ومطفي BBC', price: '6.25' },
    { name: 'جالون ناري اسود لماع BBC', price: '7' },
    { name: 'جالون ناري بني BBC', price: '7' },
    { name: 'جالون ناري اخضر BBC', price: '7' },
    { name: 'جالون لكر ناري مطفي BBC', price: '5.5' },
    { name: 'جالون لكر ناري لماع BBC', price: '5.5' },
    { name: 'جالون سيلر ناري BBC', price: '5.5' },
    { name: 'جالون املشن SIPES', price: '2.5' },
    { name: 'جالون زياتي لامع ابيض SIPES', price: '4.5' },
    { name: 'جالون معجون SIPES', price: '1.5' },
    { name: 'جالون اساس رمادي سماش SIPES', price: '3.5' },
    { name: 'جالون اساس احمر سماش SIPES', price: '3.5' },
    { name: 'جالون سماش ابيض SIPES', price: '3.5' },
    { name: 'جالون بني موكا 982 SIPES', price: '3.5' },
    { name: 'جالون احمر 902 SIPES', price: '3.5' },
    { name: 'جالون اصفر 966 SIPES', price: '3.5' },
    { name: 'جالون ازرق سماوي 992 SIPES', price: '3.5' },
    { name: 'جالون ناري ابيض واسود كلاش SIPES', price: '5' },
    { name: 'جالون معجون جيبسم بورد امريكي', price: '2' },
    { name: 'جالون تنر عادي', price: '1.25' },
    { name: 'جالون 5 لتر SPR', price: '3' },
    { name: 'تيب 2 انش اصفر صباغ', price: '0.25' },
    { name: 'تيب 1 انش اصفر صباغ', price: '0.15' }
  ], // 68 عنصر

  /* ---- 3. الادوات والمعدات اليومية --- */
 tools: [
  { name: 'زرادية', price: '1' },
  { name: 'مفتاح غراب اصفر', price: '1.5' },
  { name: 'مفتاح غراب 7 انش بهبهاني', price: '1' },
  { name: 'مفتاح غراب 9 انش بهبهاني', price: '1.25' },
  { name: 'مفتاح غراب 10 انش بهبهاني', price: '1.5' },
  { name: 'مفتاح غراب 12 انش بهبهاني', price: '1.75' },
  { name: 'مفتاح فرنسي 6 انش ازرق ', price: '1' },
  { name: 'مفتاح فرنسي 8 انش ازرق ', price: '1.5' },
  { name: 'مفتاح فرنسي 10 انش ازرق ', price: '2' },
  { name: 'مفتاح فرنسي 12 انش ازرق ', price: '2.25' },
  { name: 'مفتاح عادي 12 مم', price: '0.25' },
  { name: 'مفتاح عادي 13 مم', price: '0.5' },
  { name: 'مفتاح عادي 17 مم', price: '0.75' },
  { name: 'مفك كهرباء كبير', price: '0.5' },
  { name: 'مفك كهرباء صغير', price: '0.25' },
  { name: 'مفك لحام 2*1', price: '0.5' },
  { name: 'مفك صليبة', price: '0.5' },
  { name: 'مفك شاكوش', price: '1.5' },
  { name: 'طقم مفك كامل', price: '1.75' },
  { name: 'مجموعة مفتاح النكية صغير ', price: '1' },
  { name: 'مجموعة مفتاح النكية وسط ', price: '1.25' },
  { name: 'مجموعة مفتاح النكية كبير ', price: '1.5' },
  { name: 'مطرقة كيلو', price: '1' },
  { name: 'مطرقة كيلو ونص', price: '1.5' },
  { name: 'مطرقة نجار', price: '1.5' },
  { name: 'مطرقة صغيرة بمقض فايبر', price: '1' },
  { name: 'مطرقة كبيرة بمقض فايبر', price: '1.5' },
  { name: 'مطرقة 8 كيلو', price: '4' },
  { name: 'بلطة', price: '2' },
  { name: 'ازميل نجار 12 مم', price: '1.25' },
  { name: 'قارص أسود  حدادى', price: '1.75' },
  { name: 'منشار ديكور صيني ', price: '1.25' },
  { name: 'منشار ديكور الماني ', price: '2.75' },
  { name: 'منشار خشب ', price: '1' },
  { name: 'منشار طابوق تايواني', price: '6' },
  { name: 'منشار طابوق الماني', price: '11' },
  { name: 'مقص حديد 14 cfc', price: '3.5' },
  { name: 'مقص حديد 18 cfc', price: '4' },
  { name: 'مقص حديد 24 cfc', price: '5' },
  { name: 'دريل 3 كجم BOSS', price: '10.5' },
  { name: 'دريل شحن صغير', price: '10' },
  { name: 'دريل 3 كجم 800Watt', price: '13.5' },
  { name: 'صاروخ 4.5 كجم 980Watt', price: '9' },
  { name: 'صاروخ BOSS', price: '6' },
  { name: 'صاروخ 710Watt', price: '8' },
  { name: 'مكينة طرطشة', price: '8' },
  { name: 'مكينة لحام صحي', price: '13' },
  { name: 'بنطة خلاط هلتي قلاب ', price: '1' },
  { name: 'بنطة تخريم خشب 14 مم', price: '1' },
  { name: 'بنطة تخريم خشب 20 مم', price: '1.5' },
  { name: 'بنطة تخريم خشب 25 مم', price: '1.75' },
  { name: 'بنطة تخريم خشب 60 مم', price: '2' },
  { name: 'بنطة عادية 6*160', price: '0.5' },
  { name: 'بنطة عادية 8*160', price: '0.65' },
  { name: 'بنطة عادية 12*160', price: '0.75' },
  { name: 'بنطة هلتي كبيرة', price: '1.5' },
  { name: 'بنطة هلتي وسط', price: '1' },
  { name: 'بنطة هلتي صغيرة', price: '0.75' },
  { name: 'بنطة دريل حديد 12 مم', price: '0.75' },
  { name: 'بنطة دريل حديد 10 مم', price: '0.65' },
  { name: 'بنطة دريل حديد 8 مم', price: '0.5' },
  { name: 'بنطة دريل حديد 6 مم', price: '0.35' },
  { name: 'ديسك الجمل 9 انش', price: '0.5' },
  { name: 'ديسك الجمل 14 انش', price: '0.75' },
  { name: 'ديسك حديد 4.5 مم', price: '0.25' },
  { name: 'ديسك سنفرة 4.5 انش', price: '0.5' },
  { name: 'ديسك سنفرة 7 انش', price: '0.75' },
  { name: 'ديسك خرسانة 4 انش', price: '1' },
  { name: 'ديسك خرسانة 4.5 انش', price: '1.25' },
  { name: 'ديسك خرسانة 7 انش', price: '1.5' },
  { name: 'ديسك خرسانة 9 انش', price: '2.5' },
  { name: 'ديسك حف 4 انش', price: '0.5' },
  { name: 'ديسك حف خرسانة 4 انش', price: '1.5' },
  { name: 'ديسك حف خرسانة 4.5 انش', price: '1.75' },
  { name: 'ديسك حف خرسانة 7 انش', price: '3' },
  { name: 'ديسك سيراميك تايواني أخضر 4 انش', price: '1.75' },
  { name: 'ديسك سيراميك تايواني أخضر 4.5 انش', price: '2' },
  { name: 'ديسك كوري  صغير', price: '1.5' },
  { name: 'ديسك كوري 4.5 انش', price: '3' },
  { name: 'ديسك خشب 4 انش', price: '1.5' },
  { name: 'ديسك خشب أزرق', price: '2.5' },
  { name: 'ديسك أخضر سيراميك صيني', price: '1.5' },
  { name: 'متر تايوني 5م', price: '1' },
  { name: 'متر تايوني 7.5م بلاستك', price: '1.25' },
  { name: 'متر تايوني 7.5م سيلفر', price: '1.5' },
  { name: 'متر تايواني 10م', price: '1.5' },
  { name: 'متر صيني 5م', price: '0.5' },
  { name: 'متر صيني 7.5م', price: '1' },
  { name: 'متر صيني 10م', price: '1.25' },
  { name: 'متر فيتا', price: '1.5' },
  { name: 'فيتا ازرق', price: '2.25' },
  { name: 'ميزان 30 فرنسي', price: '7.5' },
  { name: 'ميزان 40 فرنسي', price: '8.25' },
  { name: 'ميزان 50 فرنسي', price: '8.75' },
  { name: 'ميزان مية 25 سم', price: '1' },
  { name: 'ميزان مية 30 سم', price: '1.5' },
  { name: 'ميزان مياه 40 سم', price: '1.75' },
  { name: 'ميزان مياه 40 مغناطيس ', price: '1.5' },
  { name: 'ميزان مية 50 سم', price: '2.25' },
  { name: 'ميزان مية 60 سم', price: '2.5' },
  { name: 'هوز ميزان', price: '1.25' },
  { name: 'ميزان خيط', price: '1' },
  { name: 'ميزان ليزر DCA', price: '30' },
  { name: 'ميزان ليزر BOSS', price: '18.5' },
  { name: 'ميزان ارقام صغير', price: '1' },
  { name: 'ميزان ارقام كبير', price: '1.5' },
  { name: 'رولة طويلة صغيرة ', price: '0.5' },
  { name: 'رولة صيني', price: '0.5' },
  { name: 'رولة تركي ', price: '1' },
  { name: 'رولة ايطالي ', price: '1' },
  { name: 'رولة  رولتكس ', price: '1' },
  { name: 'رولة  نص رولة ', price: '0.5' },
  { name: 'رولة كبيرة ايطالي', price: '2.5' },
  { name: 'غيار رولة سفنج ', price: '0.15' },
  { name: 'عصاية رولة 2 متر', price: '1' },
  { name: 'عصاية رولة 3 متر', price: '1.5' },
  { name: 'فرشة اصفر 2 انش', price: '0.25' },
  { name: 'فرشة اصفر 3 انش', price: '0.5' },
  { name: 'فرشة اصفر 4 انش', price: '0.75' },
  { name: 'فرشة فلفيس', price: '0.5' },
  { name: 'فرشة صباغ 2 انش برتقالي ', price: '1.5' },
  { name: 'فرشة سلك ', price: '0.25' },
  { name: 'فرشة تنظيف حمام', price: '0.5' },
  { name: 'سكين معجون 2 انش', price: '0.25' },
  { name: 'سكشن معجون 5 انش', price: '0.5' },
  { name: 'سكين معجون 6 انش', price: '0.75' },
  { name: 'مسطرين 6 انش', price: '0.5' },
  { name: 'مسطرين 8 انش', price: '0.75' },
  { name: 'مسطرين يد بلاستك', price: '1' },
  { name: 'مسطرين ايطالي', price: '1.5' },
  { name: 'مسطرين كبير', price: '2' },
  { name: 'مالج سيراميك 15*15 مم', price: '1.5' },
  { name: 'مالج يد خشب صيني', price: '1' },
  { name: 'مالج بلاستيك', price: '1' },
  { name: 'مالج بلاستيك طويل', price: '1.25' },
  { name: 'مالج حديد طويل', price: '2' },
  { name: 'تلويحة  خشب', price: '0.75' },
  { name: 'مشاطة خرباشة', price: '0.5' },
  { name: 'مقص بايب صحي ', price: '1.5' },
  { name: 'مقص بايب cfc', price: '4' },
  { name: 'تيب صحي', price: '0.1' }
], //118


  /* ---- 4. مواد البناء والتشطيب ---- */
building: [
    { name: 'لاصق جولدن فيكس ', price: '1.5' },
    { name: 'لاصق فيتونيت بريميوم فكس', price: '1.75' },
    { name: 'لاصق سيراميك الطنيب', price: '3.5' },
    { name: 'لاصق الوطنية سيراميك', price: '2.25' },
    { name: 'لاصق سعودي', price: '2' },
    { name: 'لاصق صناعات', price: '2.5' },
    { name: 'طابوق اسود', price: '0.15' },
    { name: 'طابوق ابيض ', price: '0.5' },
    { name: 'شكارة اسمنت اسود', price: '1.3' },
    { name: 'شكارة اسمنت ابيض الفجيرة', price: '3.25' },
    { name: 'اسمنت ابيض صغير ', price: '1.75' },
    { name: 'جبس كويتي', price: '1.25' },
    { name: 'كيس جبس صغير ', price: '0.25' },
    { name: 'كيس رمل صغير', price: '0.25' },
    { name: 'طلبية رمل 3 متر', price: '15' },
    { name: 'عازل درع الصحراء مبحص', price: '10' },
    { name: 'معجون جبسن بورد', price: '4.5' },
    { name: 'معجون جبسن بورد امريكي', price: '5' },
    { name: 'صليبة سيراميك', price: '0.1' },
    { name: 'كيس فواصل سيراميك 2 مم', price: '0.5' },
    { name: 'كيس فواصل سيراميك 1 مم', price: '0.75' },
    { name: 'فوم صيني كبير', price: '1' },
    { name: 'فوم صيني صغير', price: '0.75' },
    { name: 'بودرة طرطشة ناعمة', price: '1.25' },
    { name: 'كوب طرطشة', price: '0.5' },
    { name: 'مكينة طرطشة', price: '3.5' },
    { name: 'اكسيد الوان', price: '1' },
    { name: 'مادة ربط ناعمه سوداء', price: '4.25' },
    { name: 'مادة ربط خشنة سوداء', price: '4.15' },
    { name: 'عازل اهلية زفت كب بيتي كوت', price: '4.5' },
    { name: 'عازل طربال اسود سعودي', price: '9' },
    { name: 'عازل درع سعودي)', price: '9.5' },
    { name: 'تيب جبسمبورد', price: '0.5' },
  ],

  garden: [
    { name: 'خوذة سيفتى', price: '0.5' },
    { name: 'شوز سفتي هندي', price: '3' },
    { name: 'شوز سفتي هندي', price: '3' },
    { name: 'شوز سفتي هندي', price: '3' },
    { name: 'خوذة صفراء', price: '1' },
    { name: 'قلفز خفيف بلاستك', price: '0.25' },
    { name: 'قلفز اسود ثقيل', price: '0.5' },
    { name: 'درزن قلفز قطن', price: '0.5' },
    { name: 'قلفز بني ثقيل', price: '0.75' },
    { name: 'قلفز قطن ثقيل', price: '0.75' },
    { name: 'درزن قلفز ازرق', price: '1' },
    { name: 'نظارة سوداء ', price: '0.25' },
    { name: 'نظارة خضراء ', price: '0.5' },
    { name: 'سلم المونيوم قابل للطي 3*4', price: '17' },
    { name: 'سلم المومنيوم قابل للطي 4*4', price: '20' },
    { name: 'سلم المونيوم قابل للطي 4*5', price: '22' },
    { name: 'سلم المومنيوم قابل للطي 4*6', price: '25.5' },
    { name: 'سلم المونيوم متعدد الاستخدمات 5 خطوات', price: '14' },
    { name: 'سلم المونيوم متعدد الاستخدمات 6 خطوات', price: '16.5' },
    { name: 'سلم المونيوم متعدد الاستخدمات 7 خطوات', price: '19' },
    { name: 'سلم سعودي 7 درجات', price: '20.5' },
    { name: 'سلم سعودي 8 درجات', price: '23.5' },
    { name: 'سلم مزدوج 4 خطوات', price: '12' },
    { name: 'سلم مزدوج 5 خطوات', price: '14' },
    { name: 'سلم مزدوج 8 خطوات', price: '22' },
    { name: 'سلم مزدوج 9 خطوات', price: '24' },
    { name: 'سلم مزدوج 10 خطوات', price: '27' },
    { name: 'عربانة هاردلاين', price: '8' },
    { name: 'عربانة صفراء صيني تاير كبس', price: '7.5' },
    { name: 'عربانة ترولي تاير اصفر', price: '9' },
    { name: 'عربانة أخضر هوا فرنسى', price: '18' },
    { name: 'عربانة صيني', price: '9' },
    { name: 'لقمة عربانة ', price: '1' },
    { name: 'تاير عربانة رمادي ايفرست', price: '2' },
    { name: 'تاير عربانة رمادي', price: '2.5' },
    { name: 'تاير عربانة اسود هواء', price: '2.5.' },
    { name: 'تاير عربانة كبس اصفر', price: '3' },
    { name: 'حبل قطن 6 مم', price: '1' },
    { name: 'حبل قطن 8 مم', price: '1.5' },
    { name: 'حبل قطن 16 مم', price: '4.75' },
    { name: 'حبل قطن 18 مم', price: '5.5' },
    { name: 'سلك لحام كهرباء 2.5 مم', price: '1' },
    { name: 'سلك لحام كهرباء 3.5 مم', price: '2' },
    { name: 'مكنسة ناعمة باليد', price: '0.75' },
    { name: 'مكنسة خشنة معمار', price: '1' },
    { name: 'عصاية مكنسة', price: '0.25' },
    { name: 'مجرفة بمقبض معدني', price: '1.25' },
    { name: 'مرش خرطوم', price: '1' },
    { name: 'طربال 2*3', price: '0.75' },
    { name: 'طربال 3*3', price: '1' },
    { name: 'طربال 3*4', price: '1' },
    { name: 'طربال 4*4', price: '1.25' },
    { name: 'طربال 4*4 ثقيل', price: '4.75' },
    { name: 'طربال 4*6', price: '1.75' },
    { name: 'طربال 4*6 ثقيل', price: '5.25' },
    { name: 'طربال 5*5 ', price: '1.75' },
    { name: 'طربال 5*6', price: '2' },
    { name: 'طربال 5*6 ثقيل', price: '6.75' },
    { name: 'طربال 5*7', price: '2.25' },
    { name: 'طربال 5*10 ثقيل', price: '8.75' },
    { name: 'طربال 6*6', price: '2' },
    { name: 'طربال 6*6 ثقيل', price: '7' },
    { name: 'طربال 6*8', price: '2.75' },
    { name: 'طربال 6*8 ثقيل', price: '6' },
    { name: 'طربال 6*9', price: '3.5' },
    { name: 'طربال 6*10 ثقيل', price: '12' },
    { name: 'طربال 6*14', price: '5' },
    { name: 'طربال 6*14 ثقيل', price: '14' },
    { name: 'طربال 8*10', price: '4.25' },
    { name: 'طربال 9*9', price: '4' },
    { name: 'طربال 9*9 ثقيل', price: '15' },
    { name: 'طربال 10*10', price: '10' },
    { name: 'طربال 10*10 ثقيل', price: '18.75' },
    { name: 'طربال 12*12', price: '7' },
    { name: 'طربال 12*12 ثقيل', price: '21.25' },
    { name: 'رول نايلون 100', price: '0.75' },
    { name: 'رول نايلون 150', price: '1' },
    { name: 'رول نايلون 300', price: '1.25' },
    { name: 'تيب شفاف ', price: '0.25' },
    { name: 'تيب رمادي قماش', price: '0.5' },
    { name: 'تيب اسود', price: '0.25' },
    { name: 'تيب سفتي', price: '1.25' },
  ],

};

/* ============================================================
   RENDER — creates product card HTML (no images, no desc, no badge)
   ============================================================ */
function buildCard(item, phone) {
  const msg = encodeURIComponent(`أهلاً، أرغب في الاستفسار عن: ${item.name}`);
  const wa  = `https://wa.me/${phone}?text=${msg}`;

  return `
    <div class="p-card">
      <p class="p-name">${item.name}</p>
      <div class="p-footer">
        <span class="p-price">${item.price}<span class="currency"> د.ك</span></span>
        <a href="${wa}" target="_blank" rel="noopener" class="p-inquire" title="استفسار عبر واتساب">
          <i class="fab fa-whatsapp"></i>
        </a>
      </div>
    </div>`;
}

function renderCategory(categoryKey, gridId, phone) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  const items = PRODUCTS[categoryKey] || [];
  grid.innerHTML = items.map(item => buildCard(item, phone)).join('');
}

/* ============================================================
   ACCORDION — open / close with smooth animation
   ============================================================ */
function initAccordion() {
  const blocks = document.querySelectorAll('.cat-block');

  blocks.forEach(block => {
    const banner   = block.querySelector('.cat-banner');
    const panel    = block.querySelector('.cat-products');
    if (!banner || !panel) return;

    banner.addEventListener('click', () => {
      const isOpen = block.classList.contains('is-open');

      // Close all others
      blocks.forEach(b => {
        if (b !== block) {
          b.classList.remove('is-open');
          b.querySelector('.cat-banner').setAttribute('aria-expanded', 'false');
          const p = b.querySelector('.cat-products');
          p.style.maxHeight = '0';
          setTimeout(() => { p.hidden = true; p.style.maxHeight = ''; }, 400);
        }
      });

      if (isOpen) {
        // Close this one
        block.classList.remove('is-open');
        banner.setAttribute('aria-expanded', 'false');
        panel.style.maxHeight = panel.scrollHeight + 'px';
        requestAnimationFrame(() => {
          panel.style.transition = 'max-height 0.45s ease';
          panel.style.maxHeight  = '0';
        });
        setTimeout(() => {
          panel.hidden = true;
          panel.style.maxHeight = '';
          panel.style.transition = '';
        }, 450);
      } else {
        // Open this one
        block.classList.add('is-open');
        banner.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
        panel.style.maxHeight = '0';
        panel.style.transition = 'max-height 0.5s ease';
        requestAnimationFrame(() => {
          panel.style.maxHeight = panel.scrollHeight + 'px';
        });
        setTimeout(() => {
          panel.style.maxHeight = '';
          panel.style.transition = '';
          // Scroll into view with offset for header
          const top = block.getBoundingClientRect().top + window.scrollY - 90;
          window.scrollTo({ top, behavior: 'smooth' });
        }, 520);
      }
    });
  });
}

/* ============================================================
   SEARCH — live filter within each category
   ============================================================ */
function initSearch() {
  document.querySelectorAll('.search-input').forEach(input => {
    const catKey  = input.dataset.category;
    const gridId  = `grid-${catKey}`;
    const grid    = document.getElementById(gridId);
    const countEl = input.closest('.products-wrap')?.querySelector('.count-num');
    if (!grid) return;

    // Build (or re-use) empty state message
    let emptyEl = grid.nextElementSibling;
    if (!emptyEl || !emptyEl.classList.contains('empty-state')) {
      emptyEl = document.createElement('div');
      emptyEl.className = 'empty-state';
      emptyEl.innerHTML = '<i class="fas fa-search"></i>لا توجد نتائج مطابقة';
      grid.after(emptyEl);
    }

    input.addEventListener('input', () => {
      const q     = input.value.trim().toLowerCase();
      const cards = grid.querySelectorAll('.p-card');
      let visible = 0;

      cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        const show = !q || text.includes(q);
        card.classList.toggle('hidden', !show);
        if (show) visible++;
      });

      if (countEl) countEl.textContent = visible;
      emptyEl.style.display = visible === 0 ? 'block' : 'none';
    });
  });
}

/* ============================================================
   SCROLL-REVEAL
   ============================================================ */
function initFadeIn() {
  const els = document.querySelectorAll('.fade-in');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  els.forEach(el => obs.observe(el));
}

/* ============================================================
   BOOT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '96560967467';

  // Render product grids
  renderCategory('drums',    'grid-drums',    WHATSAPP_NUMBER);
  renderCategory('paints',   'grid-paints',   WHATSAPP_NUMBER);
  renderCategory('tools',    'grid-tools',    WHATSAPP_NUMBER);
  renderCategory('building', 'grid-building', WHATSAPP_NUMBER);
  renderCategory('garden',   'grid-garden',   WHATSAPP_NUMBER);

  initAccordion();
  initSearch();
  initFadeIn();
});
})();