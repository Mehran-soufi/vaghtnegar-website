import Image from "next/image";
import {
  BackToTop,
  ScrollButton,
  ScrollEffects,
  ThemeToggle,
} from "./components/site-ui";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const features = [
  {
    icon: "◉",
    title: "داشبورد روزانه",
    text: "ساعت، تاریخ، آب‌وهوا و نمایی از کارها و عادت‌های امروز را یک‌جا ببین.",
    tone: "teal",
  },
  {
    icon: "✓",
    title: "مدیریت وظایف",
    text: "کارهای امروز را دنبال کن و میزان انجام‌شدنشان را در داشبورد ببین.",
    tone: "blue",
  },
  {
    icon: "◷",
    title: "عادت‌ها",
    text: "عادت‌های روزانه‌ات را ثبت کن و روند انجام آن‌ها را مرور کن.",
    tone: "violet",
  },
  {
    icon: "▤",
    title: "یادداشت‌ها",
    text: "یادداشت‌های مهم را در همان فضای کاری نگه دار و سریع به آن‌ها برگرد.",
    tone: "amber",
  },
  {
    icon: "▦",
    title: "تقویم فارسی",
    text: "تقویم شمسی را کنار زمان و بخش‌های دیگر داشبورد در دسترس داشته باش.",
    tone: "cyan",
  },
  {
    icon: "☼",
    title: "آب‌وهوا و بازار",
    text: "اطلاعات آب‌وهوا و قیمت ارز و طلا را در پنل‌های جداگانه دنبال کن.",
    tone: "purple",
  },
  {
    icon: "＋",
    title: "فضای کاری شخصی",
    text: "ویجت‌ها و میان‌برهای دلخواهت را اضافه کن و فضای کار را با نیازت هماهنگ کن.",
    tone: "green",
  },
  {
    icon: "◐",
    title: "تم روشن و تیره",
    text: "ظاهر داشبورد را متناسب با سلیقه‌ات انتخاب کن؛ سایت هم هر دو تم را دارد.",
    tone: "slate",
  },
];

const installGuides = [
  {
    title: "Chrome و Edge",
    icon: "◉",
    version: "نسخهٔ ۲٫۰٫۰ · فایل مشترک",
    file: `${basePath}/downloads/vaghtnegar-v2-2.0.0-chrome.zip`,
    filename: "vaghtnegar-v2-2.0.0-chrome.zip",
    steps: [
      "فایل ZIP را دانلود و در یک پوشه از حالت فشرده خارج کنید.",
      "در نوار آدرس مرورگر chrome://extensions یا edge://extensions را باز کنید.",
      "حالت برنامه‌نویس (Developer mode) را روشن کنید.",
      "روی Load unpacked بزنید و پوشه‌ای را انتخاب کنید که فایل manifest.json داخل آن است.",
    ],
  },
  {
    title: "Firefox",
    icon: "◉",
    version: "نسخهٔ ۲٫۰٫۰ · Firefox 140 به بالا",
    file: `${basePath}/downloads/vaghtnegar-v2-2.0.0-firefox.zip`,
    filename: "vaghtnegar-v2-2.0.0-firefox.zip",
    steps: [
      "فایل ZIP را دانلود و در یک پوشه از حالت فشرده خارج کنید.",
      "صفحهٔ about:debugging#/runtime/this-firefox را باز کنید.",
      "This Firefox و سپس Load Temporary Add-on را انتخاب کنید.",
      "فایل manifest.json داخل پوشهٔ استخراج‌شده را انتخاب کنید. این نصب موقت است.",
    ],
  },
];

export default function Home() {
  return (
    <>
      <ScrollEffects />
      <header className="site-header">
        <div className="container nav">
          <ScrollButton
            target="home"
            className="brand brand-scroll"
            ariaLabel="بازگشت به ابتدای صفحه"
          >
            <Image
              src={`${basePath}/icons/vaghtnegar-icon.svg`}
              alt=""
              width={42}
              height={42}
              className="brand-icon"
            />
            <span>
              وقت‌نگار<small>مدیریت زمان، کارها و عادت‌ها</small>
            </span>
          </ScrollButton>
          <nav className="nav-links" aria-label="ناوبری اصلی">
            <ScrollButton target="features" className="nav-link">
              امکانات
            </ScrollButton>
            <ScrollButton target="preview" className="nav-link">
              نمای نسخهٔ دوم
            </ScrollButton>
            <ScrollButton target="install" className="nav-link">
              راهنمای نصب
            </ScrollButton>
          </nav>
          <div className="nav-actions">
            <ThemeToggle />
            <ScrollButton
              target="install"
              className="button button-small button-outline"
            >
              دانلود افزونه <span aria-hidden="true">↓</span>
            </ScrollButton>
          </div>
        </div>
      </header>

      <main>
        <section className="container hero" id="home" data-reveal="up">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-icon">✦</span> داشبورد فارسی وقت‌نگار
            </div>
            <h1>
              روزت را از یک جای روشن‌تر شروع کن
              <span className="title-dot">.</span>
            </h1>
            <p className="hero-lead">
              وقت‌نگار یک افزونه مرورگر با داشبورد فارسی برای مدیریت زمان، وظایف
              و عادت‌هاست. با تقویم شمسی، یادداشت‌ها، نمای روزانه و ابزارهای
              کاربردی، برنامه‌های روزانه‌ات را در یک فضای یکپارچه مدیریت کن.
            </p>
            <div className="hero-actions">
              <ScrollButton target="install" className="button button-primary">
                دانلود و راهنمای نصب <span aria-hidden="true">↓</span>
              </ScrollButton>
              <ScrollButton target="preview" className="button button-quiet">
                دیدن نسخهٔ دوم <span aria-hidden="true">↙</span>
              </ScrollButton>
            </div>
            <div className="hero-meta">
              <span>
                <b>●</b> فارسی و راست‌چین
              </span>
              <span>
                <b>◐</b> تم روشن و تیره
              </span>
              <span>
                <b>⌘</b> فضای کاری شخصی
              </span>
            </div>
          </div>
          <div className="hero-stamp">
            <span className="stamp-orbit">◷</span>
            <span>
              مدیریت روزانه
              <br />
              در یک داشبورد
            </span>
            <i />
          </div>
        </section>

        <section
          className="container preview-section"
          id="preview"
          aria-label="تصویر نسخهٔ دوم وقت‌نگار"
          data-reveal="up"
        >
          <div className="preview-top">
            <h2>
              <span className="live-dot" /> نمای داشبورد فارسی وقت‌نگار
            </h2>
            <div className="theme-pills">
              <span className="dark-pill">● حالت تیره</span>
              <span className="light-pill">● حالت روشن</span>
            </div>
          </div>
          <div className="preview-image-wrap">
            <Image
              src={`${basePath}/dashboard-v2.png`}
              alt="نمای نسخهٔ دوم وقت‌نگار در دو حالت روشن و تیره؛ داشبورد، فهرست وظایف، تقویم، یادداشت‌ها، عادت‌ها و هواشناسی"
              width={4000}
              height={1370}
              priority
              className="preview-image"
            />
          </div>
          <p className="preview-caption">
            نسخهٔ دوم وقت‌نگار در دو تم روشن و تیره
          </p>
        </section>

        <section className="feature-section" id="features">
          <div className="container">
            <div className="section-heading" data-reveal="up">
              <div className="eyebrow">
                <span className="eyebrow-icon">✳</span> فضای شخصی تو
              </div>
              <h2>
                ابزارها کنار هم‌اند،
                <br />
                <span>روزت دست خودت است.</span>
              </h2>
              <p>
                وقت‌نگار ابزارهای موردنیاز برای مدیریت روزانه را در یک داشبورد
                فارسی جمع می‌کند؛ از ثبت و پیگیری وظایف و عادت‌ها تا
                یادداشت‌برداری، تقویم شمسی و بررسی اطلاعات آب‌وهوا و بازار.
              </p>
            </div>
            <div className="feature-grid">
              {features.map((feature, index) => (
                <article
                  className="feature-card"
                  key={feature.title}
                  data-reveal="up"
                >
                  <div className={`feature-icon ${feature.tone}`}>
                    <span>{feature.icon}</span>
                    <small>0{index + 1}</small>
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                  <span className="card-arrow" aria-hidden="true">
                    ↙
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="container dashboard-section" data-reveal="up">
          <div className="dashboard-copy">
            <div className="eyebrow">
              <span className="eyebrow-icon">⌘</span> نمای روزانه
            </div>
            <h2>
              یک شروع ساده،
              <br />
              <span>با تصویر کامل‌تری از روز.</span>
            </h2>
            <p>
              در داشبورد، ساعت و تاریخ را ببین، به میان‌برها دسترسی داشته باش و
              وضعیت کارها، عادت‌ها و یادداشت‌ها را مرور کن. از نوار کناری هم
              مستقیم به بخش‌های مختلف برو.
            </p>
            <div className="dashboard-tags">
              <span>داشبورد</span>
              <span>وظایف</span>
              <span>تقویم</span>
              <span>یادداشت‌ها</span>
              <span>عادت‌ها</span>
              <span>تنظیمات</span>
            </div>
          </div>
          <div className="dashboard-cards">
            <div className="stat-card stat-large">
              <div className="stat-card-top">
                <span className="stat-icon">☼</span>
                <span className="stat-label">نمای امروز</span>
                <span className="stat-more">•••</span>
              </div>
              <strong>شروع روز با تمرکز</strong>
              <small>زمان، کارها و عادت‌ها در یک نگاه</small>
              <div className="stat-glow" />
            </div>
            <div className="stat-row">
              <div className="stat-card">
                <span className="stat-icon task-icon">☷</span>
                <span className="stat-label">وظایف امروز</span>
                <strong>
                  ۰ <small>وظیفه</small>
                </strong>
                <div className="stat-line">
                  <i />
                </div>
              </div>
              <div className="stat-card">
                <span className="stat-icon habit-icon">◷</span>
                <span className="stat-label">عادت‌ها</span>
                <strong>
                  ۰ <small>از ۰ عادت</small>
                </strong>
                <div className="stat-line violet-line">
                  <i />
                </div>
              </div>
              <div className="stat-card">
                <span className="stat-icon note-icon">▤</span>
                <span className="stat-label">یادداشت‌ها</span>
                <strong>
                  ۰ <small>یادداشت ذخیره‌شده</small>
                </strong>
                <div className="stat-line amber-line">
                  <i />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="install-section" id="install">
          <div className="container">
            <div className="section-heading" data-reveal="up">
              <div className="eyebrow">
                <span className="eyebrow-icon">↓</span> دانلود و راه‌اندازی
              </div>
              <h2>
                نصب وقت‌نگار،
                <br />
                <span>قدم‌به‌قدم و ساده.</span>
              </h2>
              <p>بستهٔ مناسب مرورگرت را بگیر و مراحل زیر را انجام بده.</p>
            </div>
            <div className="install-grid">
              {installGuides.map((guide) => (
                <article
                  className="install-card"
                  key={guide.title}
                  data-reveal="up"
                >
                  <div className="install-title">
                    <div>
                      <span
                        className={`browser-logo ${guide.title === "Firefox" ? "firefox" : "chrome"}`}
                      >
                        {guide.icon}
                      </span>
                      <span>
                        <h3>{guide.title}</h3>
                        <small>{guide.version}</small>
                      </span>
                    </div>
                    <span className="install-badge">نسخهٔ ۲</span>
                  </div>
                  <ol>
                    {guide.steps.map((step, index) => (
                      <li key={step}>
                        <span>{index + 1}</span>
                        <p>{step}</p>
                      </li>
                    ))}
                  </ol>
                  <a
                    className="button button-primary download-button"
                    href={guide.file}
                    download={guide.filename}
                  >
                    دانلود نسخهٔ {guide.title} <span aria-hidden="true">↓</span>
                  </a>
                </article>
              ))}
            </div>
            <p className="install-note" data-reveal="up">
              نکته: نصب Firefox به‌صورت موقت است و ممکن است پس از بستن مرورگر
              نیاز به بارگذاری دوباره داشته باشد. بستهٔ Firefox برای نسخهٔ ۱۴۰ و
              بالاتر آماده شده است.
            </p>
          </div>
        </section>

        <section className="browser-section" id="browsers">
          <div className="container browser-inner" data-reveal="up">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-icon">⌘</span> نسخهٔ آمادهٔ افزونه
              </div>
              <h2>
                تب تازه را باز کن؛
                <br />
                <span>وقت‌نگار آنجاست.</span>
              </h2>
              <p>
                وقت‌نگار صفحهٔ تب جدید مرورگر را به داشبورد فارسی زمان، کارها و
                عادت‌ها تبدیل می‌کند.
              </p>
            </div>
            <div className="browser-list">
              <div>
                <span className="browser-logo chrome">◉</span>
                <span>
                  <strong>Chrome و Edge</strong>
                  <small>بستهٔ نصب دستی · Manifest V3</small>
                </span>
                <a
                  href={`${basePath}/downloads/vaghtnegar-v2-2.0.0-chrome.zip`}
                  download="vaghtnegar-v2-2.0.0-chrome.zip"
                  aria-label="دریافت نسخه Chrome و Edge"
                >
                  ↓
                </a>
              </div>
              <div>
                <span className="browser-logo firefox">◉</span>
                <span>
                  <strong>Firefox 140+</strong>
                  <small>بستهٔ نصب موقت · Manifest V2</small>
                </span>
                <a
                  href={`${basePath}/downloads/vaghtnegar-v2-2.0.0-firefox.zip`}
                  download="vaghtnegar-v2-2.0.0-firefox.zip"
                  aria-label="دریافت نسخه Firefox"
                >
                  ↓
                </a>
              </div>
              <ScrollButton
                target="install"
                className="button button-quiet browser-button"
              >
                رفتن به راهنمای نصب <span aria-hidden="true">↓</span>
              </ScrollButton>
            </div>
          </div>
        </section>

        <section className="container final-cta" data-reveal="up">
          <div className="cta-orb">◷</div>
          <div>
            <span className="eyebrow">وقت‌نگار · نسخهٔ ۲</span>
            <h2>
              برای روزی که پیش رو داری،
              <br />
              <span>یک فضای بهتر بساز.</span>
            </h2>
            <p>داشبورد فارسی مدیریت زمان، کارها و عادت‌ها.</p>
          </div>
          <ScrollButton target="install" className="button button-light">
            انتخاب نسخه و دانلود <span aria-hidden="true">↓</span>
          </ScrollButton>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <ScrollButton
            target="home"
            className="brand brand-scroll"
            ariaLabel="رفتن به ابتدای صفحه"
          >
            <Image
              src={`${basePath}/icons/vaghtnegar-icon.svg`}
              alt=""
              width={34}
              height={34}
              className="brand-icon"
            />
            <span>
              وقت‌نگار<small>مدیریت زمان، کارها و عادت‌ها</small>
            </span>
          </ScrollButton>
          <p>داشبورد فارسی وقت‌نگار · نسخهٔ ۲٫۰٫۰</p>
          <a
            href="https://github.com/Mehran-soufi/browser_widget"
            target="_blank"
            rel="noreferrer"
          >
            مخزن پروژه در GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </footer>
      <BackToTop />
    </>
  );
}
