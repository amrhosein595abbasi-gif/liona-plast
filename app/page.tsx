const phone = "09154955846";
const phoneLink = `tel:${phone}`;

const products = [
  {
    number: "01",
    title: "نایلکس دسته‌دار",
    description: "مناسب فروشگاه‌ها، مراکز خرید و بسته‌بندی کالا",
    sizes: "۳۵×۲۵ تا ۶۵×۵۵",
    image: "/images/handle-bag.webp",
    alt: "نمونه نایلکس دسته‌دار",
  },
  {
    number: "02",
    title: "کیسه زباله",
    description: "تولید در ابعاد متنوع برای مصارف خانگی و صنعتی",
    sizes: "۷۰×۵۵ تا ۱۲۰×۹۰",
    image: "/images/garbage-bag.webp",
    alt: "نمونه کیسه زباله",
  },
  {
    number: "03",
    title: "نایلون فروشگاهی",
    description: "مناسب بسته‌بندی و مصارف عمومی فروشگاهی",
    sizes: "تولید در ابعاد سفارشی",
    image: "/images/shopping-bag.webp",
    alt: "نمونه نایلون فروشگاهی",
  },
  {
    number: "04",
    title: "نایلون بسته‌بندی",
    description: "راهکار بسته‌بندی متناسب با نیاز کسب‌وکارها",
    sizes: "قابل سفارش در ابعاد مختلف",
    image: "/images/packaging-roll.webp",
    alt: "رول نایلون بسته‌بندی",
  },
  {
    number: "05",
    title: "پلاستیک فونداسیون",
    description: "نایلون عریض ساختمانی برای زیر فونداسیون و کف‌سازی",
    sizes: "عرض و ضخامت طبق سفارش",
    image: "/images/packaging-roll.webp",
    alt: "پلاستیک فونداسیون",
  },
];

export default function Home() {
  return (
    <main dir="rtl" className="site-shell">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800;900&display=swap');
        *{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:90px}body{margin:0}a{color:inherit;text-decoration:none}
        .site-shell{--navy:#061f31;--navy2:#0b3045;--teal:#10bdb5;--ink:#102b3c;--muted:#637582;font-family:'Vazirmatn',Tahoma,sans-serif;color:var(--ink);background:#f2f5f7;overflow:hidden}
        .container{width:min(1240px,94%);margin:0 auto}
        .top-header{min-height:82px;background:var(--navy);border-bottom:1px solid rgba(17,189,180,.28);display:flex;align-items:center;position:relative;z-index:5}
        .header-inner{width:min(1320px,94%);margin:auto;display:flex;align-items:center;justify-content:space-between;gap:22px}
        .brand{display:flex;align-items:center;gap:12px;color:#fff;white-space:nowrap}.brand-symbol{width:53px;height:53px;border:6px solid var(--teal);border-left-color:#e7ffff;border-radius:50%;display:grid;place-items:center;font-size:31px;font-weight:900;line-height:1}.brand-name{font-size:21px;font-weight:900;line-height:1.35}.brand-en{display:block;color:#8ddbd7;font-size:10px;letter-spacing:3px;direction:ltr;text-align:right}
        .nav{display:flex;align-items:center;gap:30px;color:#d8e5eb;font-size:13px;font-weight:700}.nav a{padding:10px 0;border-bottom:3px solid transparent}.nav a:hover,.nav a.active{color:#fff;border-color:var(--teal)}
        .header-cta,.primary-btn{display:inline-flex;align-items:center;justify-content:center;background:var(--teal);color:#062536;border-radius:9px;padding:12px 21px;font-weight:900;font-size:13px;transition:.2s ease;white-space:nowrap}.header-cta:hover,.primary-btn:hover{background:#65ded6;transform:translateY(-2px)}
        .hero{position:relative;color:white;background:radial-gradient(circle at 12% 20%,rgba(17,189,180,.17),transparent 30%),linear-gradient(125deg,#061f31 0%,#0b3045 70%,#10465a 100%);padding:24px 0 34px;isolation:isolate}
        .hero-grid{display:grid;grid-template-columns:1.04fr .96fr;align-items:center;gap:36px;min-height:390px}.hero-copy-wrap{padding:10px 0}.eyebrow{display:inline-flex;align-items:center;gap:9px;color:#a6f1eb;font-size:12px;font-weight:800;border:1px solid rgba(17,189,180,.55);border-radius:30px;padding:7px 14px;background:rgba(0,0,0,.12)}.hero h1{font-size:clamp(34px,4.2vw,56px);line-height:1.45;margin:18px 0 12px;font-weight:900}.hero h1 span{color:var(--teal)}.hero-copy{max-width:560px;color:#d0dce2;font-size:14px;line-height:2.1;margin:0 0 22px}.hero-actions{display:flex;flex-wrap:wrap;align-items:center;gap:12px}.outline-btn{display:inline-flex;align-items:center;justify-content:center;border:1px solid #8aa1ad;color:white;padding:11px 20px;border-radius:9px;font-size:13px;font-weight:800}.outline-btn:hover{border-color:var(--teal);color:#8be4df}.hero-points{display:flex;flex-wrap:wrap;gap:0;margin-top:27px;color:#c3d5de;font-size:12px}.hero-points span{padding:0 18px;border-left:1px solid rgba(255,255,255,.2)}.hero-points span:first-child{padding-right:0}.hero-points span:before{content:'✓';color:var(--teal);font-weight:900;margin-left:7px}
        .hero-visual{position:relative;min-width:0}.hero-image-wrap{height:390px;overflow:hidden;border-radius:15px 0 0 15px;background:#15394a;box-shadow:0 22px 55px rgba(0,0,0,.25);position:relative}.hero-image-wrap img{width:100%;height:100%;object-fit:cover;display:block}.hero-image-wrap:after{content:'';position:absolute;inset:50% 0 0;background:linear-gradient(transparent,rgba(3,22,34,.25))}
        .products-section{background:#f2f5f7;padding:24px 0 58px}.products-heading{display:flex;align-items:center;justify-content:space-between;gap:18px;margin-bottom:18px}.products-heading h2{font-size:25px;color:var(--navy);margin:0;font-weight:900;border-right:5px solid var(--teal);padding-right:14px}.products-heading p{color:#526774;font-size:13px;margin:0;flex:1;text-align:center}.text-link{color:#078f8a;font-size:13px;font-weight:900;white-space:nowrap}.product-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.product-card{background:#fff;border:1px solid #e4ebef;border-radius:14px;overflow:hidden;box-shadow:0 7px 20px rgba(13,43,60,.06);display:grid;grid-template-columns:43% 57%;align-items:center;min-height:178px;padding:10px;transition:.2s}.product-card:hover{transform:translateY(-4px);box-shadow:0 14px 28px rgba(13,43,60,.1)}.product-image{height:150px;min-width:0;border-radius:10px;overflow:hidden;background:#eef3f5}.product-image img{width:100%;height:100%;object-fit:cover;display:block}.product-body{padding:8px 10px 8px 4px;min-width:0}.product-number{color:#0aa9a2;font-size:9px;font-weight:900;letter-spacing:.5px}.product-body h3{margin:4px 0 5px;color:var(--navy);font-size:15px;font-weight:900}.product-body p{margin:0;min-height:38px;color:var(--muted);font-size:10px;line-height:1.9}.product-meta{margin-top:7px;padding:7px 8px;background:#e1f7f5;border-radius:7px;color:#087e7b;font-size:10px;font-weight:800}.product-button{display:flex;justify-content:center;margin-top:7px;background:#078f95;color:white;border-radius:7px;padding:8px 5px;font-size:11px;font-weight:900}.product-button:hover{background:#056f78}
        .section{padding:76px 0}.about-section{background:#fff}.about-grid{display:grid;grid-template-columns:.95fr 1.05fr;align-items:center;gap:55px}.about-visual{height:330px;border-radius:16px;overflow:hidden;background:#d9e3e8}.about-visual img{width:100%;height:100%;object-fit:cover}.section-kicker{color:#0b9f99;font-size:12px;font-weight:900}.about-content h2{color:var(--navy);font-size:30px;line-height:1.6;margin:10px 0 13px}.about-content p{color:var(--muted);line-height:2.2;font-size:14px}.about-list{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:20px}.about-list div{background:#f1f7f7;border-right:3px solid var(--teal);padding:12px;border-radius:7px;color:#29495a;font-size:12px;font-weight:800}
        .contact-band{background:linear-gradient(110deg,#062337,#0b4053);padding:42px 0;color:#fff}.contact-inner{display:flex;justify-content:space-between;align-items:center;gap:25px}.contact-inner h2{font-size:24px;margin:0 0 8px}.contact-inner p{margin:0;color:#c1d4dc;font-size:13px}.contact-actions{display:flex;gap:12px;flex-wrap:wrap}.footer{background:#041725;color:#d5e0e5;padding:45px 0 20px}.footer-grid{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:40px}.footer h3{color:#fff;margin:0 0 13px;font-size:15px}.footer p,.footer a{color:#aebfc8;font-size:12px;line-height:2.2}.footer a:hover{color:var(--teal)}.footer-links{display:flex;flex-direction:column;gap:4px}.copyright{border-top:1px solid rgba(255,255,255,.1);margin-top:30px;padding-top:16px;text-align:center;color:#8298a4;font-size:11px}
        @media(max-width:1050px){.nav{gap:16px}.product-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.hero-grid{gap:24px}.hero-image-wrap{height:340px}}
        @media(max-width:700px){.top-header{min-height:70px}.header-inner{width:92%;gap:10px}.brand-symbol{width:43px;height:43px;font-size:25px;border-width:5px}.brand-name{font-size:16px}.brand-en{font-size:8px;letter-spacing:2px}.nav{display:none}.header-cta{padding:10px 12px;font-size:11px}.hero{padding:22px 0 28px}.hero-grid{grid-template-columns:1fr;gap:20px}.hero-copy-wrap{order:1}.hero-visual{order:2}.hero h1{font-size:34px;margin:14px 0 8px}.hero-copy{font-size:12px;margin-bottom:17px}.hero-image-wrap{height:245px;border-radius:12px}.hero-points{gap:8px;margin-top:18px}.hero-points span{padding:0 8px;font-size:10px}.products-section{padding:25px 0 40px}.products-heading{align-items:flex-start;flex-wrap:wrap}.products-heading h2{font-size:20px}.products-heading p{order:3;flex-basis:100%;text-align:right;font-size:11px}.product-grid{grid-template-columns:1fr;gap:11px}.product-card{min-height:145px;grid-template-columns:38% 62%;padding:8px}.product-image{height:130px}.product-body h3{font-size:14px}.product-body p{font-size:10px;min-height:0}.product-meta{font-size:10px}.section{padding:52px 0}.about-grid{grid-template-columns:1fr;gap:25px}.about-visual{height:230px}.about-content h2{font-size:24px}.about-content p{font-size:12px}.about-list{grid-template-columns:1fr 1fr;gap:8px}.about-list div{font-size:10px;padding:10px}.contact-inner{align-items:flex-start;flex-direction:column}.contact-inner h2{font-size:20px}.footer-grid{grid-template-columns:1fr;gap:20px}}
        @media(min-width:701px) and (max-width:1050px){.product-card{grid-template-columns:40% 60%}.product-body h3{font-size:14px}}
      `}</style>

      <header className="top-header">
        <div className="header-inner">
          <a className="header-cta" href={phoneLink}>استعلام قیمت</a>
          <nav className="nav" aria-label="منوی اصلی">
            <a className="active" href="#home">صفحه اصلی</a>
            <a href="#products">محصولات</a>
            <a href="#about">درباره ما</a>
            <a href="#contact">تماس با ما</a>
          </nav>
          <a className="brand" href="#home" aria-label="لیونا پلاست">
            <span className="brand-symbol">L</span>
            <span><span className="brand-name">لیونا پلاست</span><span className="brand-en">LIONA PLAST</span></span>
          </a>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="container hero-grid">
          <div className="hero-visual"><div className="hero-image-wrap"><img src="/images/factory-hero.webp" alt="خط تولید و محصولات پلاستیکی لیونا پلاست" /></div></div>
          <div className="hero-copy-wrap">
            <span className="eyebrow">تولیدکننده محصولات نایلون و نایلکس</span>
            <h1>کیفیت در تولید،<br /><span>اعتماد در همکاری</span></h1>
            <p className="hero-copy">لیونا پلاست؛ تولیدکننده انواع نایلون و نایلکس با تمرکز بر کیفیت، تنوع محصولات و تأمین سفارش‌های عمده در سراسر کشور.</p>
            <div className="hero-actions"><a className="primary-btn" href="#products">مشاهده محصولات</a><a className="outline-btn" href="#about">آشنایی با لیونا پلاست</a></div>
            <div className="hero-points"><span>فروش عمده</span><span>تنوع ابعاد و محصولات</span><span>ارسال به سراسر ایران</span></div>
          </div>
        </div>
      </section>

      <section className="products-section" id="products">
        <div className="container">
          <div className="products-heading"><h2>محصولات لیونا پلاست</h2><p>تولید انواع محصولات پلاستیکی متناسب با نیاز بازار و سفارش مشتریان</p><a className="text-link" href="#contact">درخواست همکاری ←</a></div>
          <div className="product-grid">{products.map((product) => (
            <article className="product-card" key={product.number}>
              <div className="product-image"><img src={product.image} alt={product.alt} loading="lazy" /></div>
              <div className="product-body"><span className="product-number">{product.number} / PRODUCT</span><h3>{product.title}</h3><p>{product.description}</p><div className="product-meta">ابعاد: {product.sizes}</div><a className="product-button" href={phoneLink}>استعلام قیمت</a></div>
            </article>
          ))}</div>
        </div>
      </section>

      <section className="section about-section" id="about"><div className="container about-grid">
        <div className="about-visual"><img src="/images/factory-hero.webp" alt="نمایی از محیط تولید محصولات پلاستیکی" loading="lazy" /></div>
        <div className="about-content"><span className="section-kicker">درباره لیونا پلاست</span><h2>همراه مطمئن کسب‌وکارها در تأمین محصولات پلاستیکی</h2><p>لیونا پلاست با تمرکز بر تولید انواع نایلون و نایلکس، نیاز فروشگاه‌ها، مراکز پخش و مجموعه‌های صنعتی را با محصولات متنوع و امکان سفارش در ابعاد موردنیاز پاسخ می‌دهد. محل فعالیت مجموعه در شهرک صنعتی بیرجند، خراسان جنوبی است.</p><div className="about-list"><div>تولید و عرضه مستقیم</div><div>سفارش در ابعاد متنوع</div><div>همکاری با عمده‌فروشان</div><div>ارسال به سراسر ایران</div></div></div>
      </div></section>

      <section className="contact-band" id="contact"><div className="container contact-inner"><div><h2>برای ثبت سفارش و دریافت مشاوره آماده‌ایم</h2><p>برای استعلام محصولات و هماهنگی سفارش با ما در ارتباط باشید.</p></div><div className="contact-actions"><a className="primary-btn" href={phoneLink}>تماس: {phone}</a><a className="outline-btn" href="https://wa.me/9891554955846">ارتباط در واتساپ</a></div></div></section>

      <footer className="footer"><div className="container"><div className="footer-grid"><div><h3>لیونا پلاست | LIONA PLAST</h3><p>تولیدکننده انواع نایلون و نایلکس؛ ارائه محصولات پلاستیکی برای مصارف فروشگاهی، بسته‌بندی و صنعتی.</p></div><div><h3>دسترسی سریع</h3><div className="footer-links"><a href="#home">صفحه اصلی</a><a href="#products">محصولات</a><a href="#about">درباره ما</a><a href="#contact">تماس با ما</a></div></div><div><h3>اطلاعات تماس</h3><p>تلفن: <a href={phoneLink}>{phone}</a></p><p>آدرس: خراسان جنوبی، بیرجند، شهرک صنعتی</p></div></div><div className="copyright">© تمامی حقوق این وب‌سایت برای لیونا پلاست محفوظ است.</div></div></footer>
    </main>
  );
}
