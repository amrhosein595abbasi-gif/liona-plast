const products = [
  {
    number: "01",
    title: "نایلکس دسته‌دار",
    description: "مناسب فروشگاه‌ها، مراکز خرید و بسته‌بندی کالا",
    sizes: "۲۵×۳۵ تا ۶۵×۵۵",
    image: "https://www.everpack.net/wp-content/uploads/2024/08/plastic-bag-small.png",
    alt: "نمونه نایلکس دسته‌دار",
  },
  {
    number: "02",
    title: "کیسه زباله",
    description: "تولید در ابعاد متنوع برای مصارف خانگی و صنعتی",
    sizes: "۵۵×۷۰ تا ۱۲۰×۹۰",
    image: "https://cdn.shopify.com/s/files/1/0498/3324/6870/products/gbr_dc268fc0-9189-48fe-870e-6e7a83d81f75_2_1000x1000.jpg?v=1629099563",
    alt: "نمونه کیسه زباله",
  },
  {
    number: "03",
    title: "نایلون فروشگاهی",
    description: "مناسب بسته‌بندی و مصارف عمومی فروشگاهی",
    sizes: "تولید در ابعاد سفارشی",
    image: "https://www.rawpixel.com/image/28545107/transparent-white-plastic-shopping-bag-isolated-white-background",
    alt: "نمونه نایلون فروشگاهی",
  },
  {
    number: "04",
    title: "نایلون بسته‌بندی",
    description: "راهکار بسته‌بندی متناسب با نیاز کسب‌وکارها",
    sizes: "قابل سفارش در ابعاد مختلف",
    image: "https://www.mallasyplasticos.com/3101-medium_default/plastico-para-solera-galga-1000.jpg",
    alt: "رول نایلون بسته‌بندی",
  },
  {
    number: "05",
    title: "پلاستیک فونداسیون",
    description: "نایلون عریض ساختمانی برای زیر فونداسیون و کف‌سازی",
    sizes: "عرض و ضخامت طبق سفارش",
    image: "https://www.mallasyplasticos.com/3101-medium_default/plastico-para-solera-galga-1000.jpg",
    alt: "پلاستیک فونداسیون",
  },
];

const phone = "09154955846";
const phoneLink = `tel:${phone}`;

export default function Home() {
  return (
    <main dir="rtl" className="site-shell">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800;900&display=swap');

        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; }
        a { color: inherit; text-decoration: none; }
        .site-shell {
          --navy: #061f31;
          --navy2: #0b3045;
          --teal: #11bdb4;
          --ink: #102b3c;
          --muted: #637582;
          font-family: 'Vazirmatn', Tahoma, sans-serif;
          color: var(--ink);
          background: #f2f5f7;
          overflow: hidden;
        }
        .container { width: min(1180px, 92%); margin: 0 auto; }
        .top-header {
          min-height: 84px;
          background: var(--navy);
          border-bottom: 1px solid rgba(17,189,180,.28);
          display: flex;
          align-items: center;
          position: relative;
          z-index: 5;
        }
        .header-inner {
          width: min(1240px, 92%);
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }
        .brand { display: flex; align-items: center; gap: 13px; color: white; }
        .brand-symbol {
          width: 54px; height: 54px; border: 6px solid var(--teal);
          border-left-color: #e7ffff; border-radius: 50%; display: grid;
          place-items: center; font-size: 32px; font-weight: 900; line-height: 1;
        }
        .brand-name { font-size: 21px; font-weight: 900; line-height: 1.4; }
        .brand-en { display: block; color: #8ddbd7; font-size: 10px; letter-spacing: 3px; direction: ltr; text-align: right; }
        .nav { display: flex; align-items: center; gap: 30px; color: #d8e5eb; font-size: 13px; }
        .nav a:hover { color: var(--teal); }
        .header-cta, .primary-btn {
          display: inline-flex; align-items: center; justify-content: center;
          background: var(--teal); color: #062536; border-radius: 8px;
          padding: 12px 21px; font-weight: 800; font-size: 13px;
          transition: .2s ease;
        }
        .header-cta:hover, .primary-btn:hover { background: #65ded6; transform: translateY(-2px); }
        .hero {
          position: relative; color: white; background:
          radial-gradient(circle at 12% 20%, rgba(17,189,180,.17), transparent 30%),
          linear-gradient(125deg, #061f31 0%, #0b3045 70%, #10465a 100%);
          padding: 78px 0 95px; isolation: isolate;
        }
        .hero:after {
          content: ""; position: absolute; z-index: -1; width: 70%; height: 90px;
          bottom: -48px; right: -5%; background: var(--teal);
          transform: rotate(-4deg); opacity: .9; border-radius: 50%;
        }
        .hero-grid { display: grid; grid-template-columns: 1.02fr .98fr; align-items: center; gap: 58px; }
        .eyebrow { display: inline-flex; align-items: center; gap: 9px; color: #8be4df; font-size: 12px; font-weight: 700; }
        .eyebrow:before { content: ""; width: 27px; height: 2px; background: var(--teal); }
        .hero h1 { font-size: clamp(32px, 4.5vw, 55px); line-height: 1.55; margin: 18px 0 16px; font-weight: 900; }
        .hero h1 span { color: var(--teal); }
        .hero-copy { max-width: 540px; color: #c2d2dc; font-size: 15px; line-height: 2.2; margin: 0 0 27px; }
        .hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 13px; }
        .outline-btn { display: inline-flex; align-items: center; justify-content: center; border: 1px solid #648292; color: white; padding: 11px 20px; border-radius: 8px; font-size: 13px; font-weight: 700; }
        .outline-btn:hover { border-color: var(--teal); color: #8be4df; }
        .hero-points { display: flex; flex-wrap: wrap; gap: 23px; margin-top: 35px; color: #c3d5de; font-size: 12px; }
        .hero-points span:before { content: "✓"; color: var(--teal); font-weight: 900; margin-left: 7px; }
        .hero-visual { position: relative; }
        .hero-image-wrap {
          position: relative; min-height: 390px; overflow: hidden; border-radius: 18px;
          border: 1px solid rgba(255,255,255,.18); background:
          linear-gradient(135deg, rgba(17,189,180,.2), rgba(255,255,255,.04)),
          url('https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1200&q=85') center/cover,
          #244b5c;
          box-shadow: 0 25px 65px rgba(0,0,0,.28);
        }
        .hero-image-wrap:after { content: ""; position: absolute; inset: 45% 0 0; background: linear-gradient(transparent, rgba(3,22,34,.65)); }
        .hero-stamp {
          position: absolute; z-index: 2; bottom: 22px; right: 22px;
          background: rgba(4,31,47,.88); border: 1px solid rgba(17,189,180,.5);
          border-radius: 12px; padding: 15px 19px; color: white;
        }
        .hero-stamp strong { display: block; color: var(--teal); font-size: 22px; }
        .hero-stamp small { color: #d4e2e8; font-size: 11px; }
        .section { padding: 88px 0; }
        .section-head { text-align: center; max-width: 680px; margin: 0 auto 42px; }
        .section-kicker { color: #0b9f99; font-size: 12px; font-weight: 900; }
        .section-head h2 { margin: 9px 0 10px; font-size: clamp(25px, 3vw, 35px); color: var(--navy); font-weight: 900; }
        .section-head p { margin: 0; color: var(--muted); font-size: 14px; line-height: 2; }
        .products-section { background: #f2f5f7; }
        .product-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
        .product-card {
          background: white; border: 1px solid #e4ebef; border-radius: 14px;
          overflow: hidden; box-shadow: 0 8px 25px rgba(13,43,60,.045);
          transition: .25s ease;
        }
        .product-card:hover { transform: translateY(-6px); box-shadow: 0 17px 35px rgba(13,43,60,.1); }
        .product-image { height: 205px; background: #e8eef1; overflow: hidden; }
        .product-image img { width: 100%; height: 100%; object-fit: cover; display: block; transition: .35s ease; }
        .product-card:hover .product-image img { transform: scale(1.05); }
        .product-body { padding: 21px; }
        .product-number { color: #0aa9a2; font-size: 11px; font-weight: 900; letter-spacing: 1px; }
        .product-body h3 { margin: 7px 0 8px; color: var(--navy); font-size: 18px; }
        .product-body p { margin: 0; min-height: 48px; color: var(--muted); font-size: 12px; line-height: 2; }
        .product-meta { margin-top: 14px; padding-top: 13px; border-top: 1px solid #edf1f3; display: flex; justify-content: space-between; gap: 8px; color: #54707f; font-size: 11px; }
        .product-meta strong { color: #0a9993; }
        .about-section { background: white; }
        .about-grid { display: grid; grid-template-columns: .9fr 1.1fr; align-items: center; gap: 65px; }
        .about-visual {
          min-height: 350px; border-radius: 16px; position: relative; overflow: hidden;
          background: linear-gradient(135deg, rgba(4,31,49,.15), rgba(4,31,49,.35)),
          url('https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1100&q=85') center/cover,
          #d9e3e8;
        }
        .about-visual:after { content: "LIONA PLAST"; position: absolute; bottom: 20px; left: 22px; color: rgba(255,255,255,.85); font-size: 18px; font-weight: 900; letter-spacing: 4px; direction: ltr; }
        .about-content h2 { color: var(--navy); font-size: 32px; line-height: 1.6; margin: 10px 0 15px; }
        .about-content p { color: var(--muted); line-height: 2.25; font-size: 14px; }
        .about-list { display: grid; grid-template-columns: 1fr 1fr; gap: 13px; margin-top: 24px; }
        .about-list div { background: #f1f7f7; border-right: 3px solid var(--teal); padding: 12px 14px; border-radius: 7px; color: #29495a; font-size: 12px; font-weight: 700; }
        .contact-band { background: linear-gradient(110deg, #062337, #0b4053); padding: 48px 0; color: white; }
        .contact-inner { display: flex; justify-content: space-between; align-items: center; gap: 25px; }
        .contact-inner h2 { font-size: 25px; margin: 0 0 8px; }
        .contact-inner p { margin: 0; color: #c1d4dc; font-size: 13px; }
        .contact-actions { display: flex; gap: 12px; flex-wrap: wrap; }
        .footer { background: #041725; color: #d5e0e5; padding: 48px 0 20px; }
        .footer-grid { display: grid; grid-template-columns: 1.3fr 1fr 1fr; gap: 45px; }
        .footer h3 { color: white; margin: 0 0 15px; font-size: 16px; }
        .footer p, .footer a { color: #aebfc8; font-size: 12px; line-height: 2.2; }
        .footer a:hover { color: var(--teal); }
        .footer-links { display: flex; flex-direction: column; gap: 5px; }
        .copyright { border-top: 1px solid rgba(255,255,255,.1); margin-top: 35px; padding-top: 17px; text-align: center; color: #8298a4; font-size: 11px; }
        @media (max-width: 850px) {
          .nav { display: none; }
          .hero-grid, .about-grid { grid-template-columns: 1fr; gap: 35px; }
          .hero { padding: 58px 0 75px; }
          .hero-image-wrap { min-height: 310px; }
          .product-grid { grid-template-columns: repeat(2, 1fr); }
          .about-visual { min-height: 290px; }
        }
        @media (max-width: 560px) {
          .top-header { min-height: 72px; }
          .brand-symbol { width: 45px; height: 45px; font-size: 26px; border-width: 5px; }
          .brand-name { font-size: 17px; }
          .brand-en { font-size: 8px; }
          .header-cta { padding: 10px 12px; font-size: 11px; }
          .hero h1 { font-size: 32px; }
          .hero-copy { font-size: 13px; }
          .hero-image-wrap { min-height: 245px; }
          .product-grid { grid-template-columns: 1fr; }
          .product-image { height: 220px; }
          .section { padding: 65px 0; }
          .about-content h2 { font-size: 26px; }
          .about-list { grid-template-columns: 1fr; }
          .contact-inner { align-items: flex-start; flex-direction: column; }
          .contact-inner h2 { font-size: 21px; }
          .footer-grid { grid-template-columns: 1fr; gap: 25px; }
        }
      `}</style>

      <header className="top-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label="لیونا پلاست">
            <span className="brand-symbol">L</span>
            <span>
              <span className="brand-name">لیونا پلاست</span>
              <span className="brand-en">LIONA PLAST</span>
            </span>
          </a>
          <nav className="nav" aria-label="منوی اصلی">
            <a href="#home">صفحه اصلی</a>
            <a href="#products">محصولات</a>
            <a href="#about">درباره ما</a>
            <a href="#contact">تماس با ما</a>
          </nav>
          <a className="header-cta" href={phoneLink}>تماس با واحد فروش</a>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">تولیدکننده انواع محصولات پلاستیکی</span>
            <h1>کیفیت در تولید،<br /><span>اعتماد در همکاری</span></h1>
            <p className="hero-copy">
              لیونا پلاست، تولیدکننده انواع نایلون و نایلکس در بیرجند؛
              همراه کسب‌وکارها برای تأمین محصولات پلاستیکی باکیفیت،
              در ابعاد و سفارش‌های متنوع.
            </p>
            <div className="hero-actions">
              <a className="primary-btn" href="#products">مشاهده محصولات</a>
              <a className="outline-btn" href={phoneLink}>۰۹۱۵۴۹۵۵۸۴۶</a>
            </div>
            <div className="hero-points">
              <span>تولید مستقیم</span>
              <span>پذیرش سفارش عمده</span>
              <span>ارسال به سراسر کشور</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-wrap" role="img" aria-label="نمایی از محیط تولید و صنعت پلاستیک">
              <div className="hero-stamp">
                <strong>تولید مستقیم</strong>
                <small>از تولید تا تأمین سفارش شما</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section products-section" id="products">
        <div className="container">
          <div className="section-head">
            <span className="section-kicker">محصولات لیونا پلاست</span>
            <h2>محصولات متنوع، متناسب با نیاز شما</h2>
            <p>برای دریافت اطلاعات بیشتر درباره ابعاد، مشخصات و ثبت سفارش با واحد فروش تماس بگیرید.</p>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.number}>
                <div className="product-image">
                  <img src={product.image} alt={product.alt} loading="lazy" />
                </div>
                <div className="product-body">
                  <span className="product-number">{product.number} / PRODUCT</span>
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                  <div className="product-meta">
                    <span>ابعاد و سفارش</span>
                    <strong>{product.sizes}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="container about-grid">
          <div className="about-visual" role="img" aria-label="فضای صنعتی و تولیدی"></div>
          <div className="about-content">
            <span className="section-kicker">درباره لیونا پلاست</span>
            <h2>همراه مطمئن کسب‌وکارها در تأمین محصولات پلاستیکی</h2>
            <p>
              لیونا پلاست با تمرکز بر تولید انواع نایلون و نایلکس، تلاش می‌کند
              نیاز فروشگاه‌ها، مراکز پخش و مجموعه‌های صنعتی را با محصولات متنوع
              و امکان سفارش در ابعاد موردنیاز پاسخ دهد. محل فعالیت مجموعه در
              شهرک صنعتی بیرجند، خراسان جنوبی است.
            </p>
            <div className="about-list">
              <div>تولید و عرضه مستقیم</div>
              <div>سفارش در ابعاد متنوع</div>
              <div>همکاری با عمده‌فروشان</div>
              <div>ارسال به سراسر ایران</div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-band" id="contact">
        <div className="container contact-inner">
          <div>
            <h2>برای ثبت سفارش و دریافت مشاوره آماده‌ایم</h2>
            <p>برای استعلام محصولات و هماهنگی سفارش با ما در ارتباط باشید.</p>
          </div>
          <div className="contact-actions">
            <a className="primary-btn" href={phoneLink}>تماس: {phone}</a>
            <a className="outline-btn" href="https://wa.me/9891554955846">ارتباط در واتساپ</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h3>لیونا پلاست | LIONA PLAST</h3>
              <p>تولیدکننده انواع نایلون و نایلکس؛ ارائه محصولات پلاستیکی برای مصارف فروشگاهی، بسته‌بندی و صنعتی.</p>
            </div>
            <div>
              <h3>دسترسی سریع</h3>
              <div className="footer-links">
                <a href="#home">صفحه اصلی</a>
                <a href="#products">محصولات</a>
                <a href="#about">درباره ما</a>
                <a href="#contact">تماس با ما</a>
              </div>
            </div>
            <div>
              <h3>اطلاعات تماس</h3>
              <p>تلفن: <a href={phoneLink}>{phone}</a></p>
              <p>آدرس: خراسان جنوبی، بیرجند، شهرک صنعتی</p>
            </div>
          </div>
          <div className="copyright">© تمامی حقوق این وب‌سایت برای لیونا پلاست محفوظ است.</div>
        </div>
      </footer>
    </main>
  );
}
