
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { verifyAdminSession } from "../../../lib/admin-auth";

export const dynamic = "force-dynamic";

type DashboardDB = {
  prepare: (query: string) => {
    first: <T>() => Promise<T | null>;
  };
};

type DashboardEnv = {
  DB?: DashboardDB;
};

type ProductStats = {
  total: number;
  active: number;
};

type SettingStats = {
  total: number;
};

export default async function AdminDashboard() {
  const cookieStore = await cookies();

  const token =
    cookieStore.get("liona_admin_session")?.value ?? null;

  // کلید نشست از متغیرهای زمان اجرای Worker خوانده می‌شود
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret || secret.length < 32) {
    return (
      <main
        dir="rtl"
        style={{
          padding: 40,
          fontFamily: "Tahoma",
          textAlign: "center",
        }}
      >
        تنظیمات امنیتی پنل مدیریت کامل نیست.
      </main>
    );
  }

  const session = await verifyAdminSession(token, secret);

  if (!session) {
    redirect("/admin");
  }

  // اتصال پایگاه داده D1 از Cloudflare
  const { env } = getCloudflareContext();
  const settings = env as unknown as DashboardEnv;

  let productTotal = 0;
  let activeProducts = 0;
  let settingTotal = 0;
  let databaseReady = false;

  if (settings.DB) {
    try {
      const [products, settingsCount] = await Promise.all([
        settings.DB.prepare(
          "SELECT COUNT(*) AS total, COALESCE(SUM(is_active), 0) AS active FROM products"
        ).first<ProductStats>(),

        settings.DB.prepare(
          "SELECT COUNT(*) AS total FROM site_settings"
        ).first<SettingStats>(),
      ]);

      productTotal = Number(products?.total ?? 0);
      activeProducts = Number(products?.active ?? 0);
      settingTotal = Number(settingsCount?.total ?? 0);

      databaseReady = true;
    } catch (error) {
      console.error("Dashboard database error:", error);
      databaseReady = false;
    }
  }

  return (
    <main className="admin-dashboard" dir="rtl">
      <style>{`
        * {
          box-sizing: border-box;
        }

        .admin-dashboard {
          min-height: 100vh;
          background: #f1f5f7;
          color: #102b3c;
          font-family: Tahoma, Arial, sans-serif;
        }

        .admin-header {
          background: #061f31;
          color: white;
          min-height: 78px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 5%;
          gap: 20px;
        }

        .admin-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 19px;
          font-weight: 900;
        }

        .admin-logo {
          background: #10bdb5;
          color: #062536;
          width: 43px;
          height: 43px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          font-size: 25px;
        }

        .admin-header a {
          color: #9ce8e2;
          text-decoration: none;
          font-size: 12px;
          font-weight: bold;
        }

        .admin-container {
          width: min(1180px, 92%);
          margin: 35px auto;
        }

        .admin-welcome {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
          margin-bottom: 30px;
        }

        .admin-welcome h1 {
          color: #061f31;
          font-size: 25px;
          margin: 0 0 10px;
        }

        .admin-welcome p {
          color: #71818a;
          font-size: 13px;
          margin: 0;
        }

        .admin-status {
          padding: 10px 15px;
          border-radius: 8px;
          background: #dcf8ef;
          color: #147d59;
          font-size: 12px;
          font-weight: bold;
        }

        .admin-status.offline {
          background: #fff0df;
          color: #9b5b13;
        }

        .admin-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        .admin-card {
          background: white;
          border: 1px solid #e4ebef;
          border-radius: 13px;
          padding: 23px;
          box-shadow: 0 5px 18px rgba(13,43,60,.04);
        }

        .admin-card-label {
          color: #71818a;
          font-size: 12px;
          margin-bottom: 15px;
        }

        .admin-card-number {
          color: #061f31;
          font-size: 32px;
          font-weight: 900;
        }

        .admin-card-description {
          color: #71818a;
          font-size: 11px;
          margin-top: 10px;
        }

        .admin-section {
          margin-top: 30px;
          background: white;
          border: 1px solid #e4ebef;
          border-radius: 13px;
          padding: 25px;
        }

        .admin-section h2 {
          margin: 0 0 12px;
          color: #061f31;
          font-size: 18px;
        }

        .admin-section p {
          color: #71818a;
          font-size: 13px;
          line-height: 2;
        }

        .admin-modules {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 13px;
          margin-top: 20px;
        }

        .admin-module {
          background: #f3f8f9;
          border: 1px solid #e2edef;
          border-radius: 10px;
          padding: 17px;
        }

        .admin-module strong {
          display: block;
          color: #0b3045;
          font-size: 14px;
          margin-bottom: 8px;
        }

        .admin-module span {
          color: #71818a;
          font-size: 11px;
          line-height: 1.9;
        }

        .admin-footer {
          margin-top: 30px;
          text-align: center;
          color: #82939c;
          font-size: 11px;
          padding: 20px;
        }

        @media(max-width:700px) {
          .admin-grid {
            grid-template-columns: 1fr;
          }

          .admin-modules {
            grid-template-columns: 1fr;
          }

          .admin-welcome h1 {
            font-size: 21px;
          }

          .admin-container {
            margin-top: 25px;
          }
        }
      `}</style>

      <header className="admin-header">
        <div className="admin-brand">
          <span className="admin-logo">L</span>
          <span>مدیریت لیونا پلاست</span>
        </div>

        <a href="/">مشاهده سایت اصلی ←</a>
      </header>

      <div className="admin-container">
        <section className="admin-welcome">
          <div>
            <h1>سلام، مدیر لیونا پلاست</h1>
            <p>
              به مرکز مدیریت و کنترل وب‌سایت خوش آمدید.
            </p>
          </div>

          <div
            className={`admin-status ${
              databaseReady ? "" : "offline"
            }`}
          >
            {databaseReady
              ? "پایگاه داده متصل است"
              : "اتصال پایگاه داده بررسی شود"}
          </div>
        </section>

        <section className="admin-grid">
          <div className="admin-card">
            <div className="admin-card-label">
              کل محصولات
            </div>

            <div className="admin-card-number">
              {productTotal}
            </div>

            <div className="admin-card-description">
              محصولات ثبت‌شده در پایگاه داده
            </div>
          </div>

          <div className="admin-card">
            <div className="admin-card-label">
              محصولات فعال
            </div>

            <div className="admin-card-number">
              {activeProducts}
            </div>

            <div className="admin-card-description">
              محصولات قابل نمایش در سایت
            </div>
          </div>

          <div className="admin-card">
            <div className="admin-card-label">
              تنظیمات سایت
            </div>

            <div className="admin-card-number">
              {settingTotal}
            </div>

            <div className="admin-card-description">
              اطلاعات و تنظیمات ذخیره‌شده
            </div>
          </div>
        </section>

        <section className="admin-section">
          <h2>بخش‌های مدیریت سایت</h2>

          <p>
            از این قسمت می‌توان بخش‌های مختلف سایت را مدیریت کرد.
          </p>

          <div className="admin-modules">
            <div className="admin-module">
              <strong>مدیریت محصولات</strong>
              <span>
                افزودن، ویرایش، حذف، تغییر تصویر و مشخصات محصولات
              </span>
            </div>

            <div className="admin-module">
              <strong>مدیریت محتوای سایت</strong>
              <span>
                ویرایش صفحه اصلی، درباره ما و متن‌های سایت
              </span>
            </div>

            <div className="admin-module">
              <strong>مدیریت تصاویر</strong>
              <span>
                بارگذاری و تغییر تصاویر محصولات و بخش‌های سایت
              </span>
            </div>

            <div className="admin-module">
              <strong>اطلاعات تماس و واتساپ</strong>
              <span>
                مدیریت شماره تلفن، لینک واتساپ و آدرس
              </span>
            </div>

            <div className="admin-module">
              <strong>تنظیمات سئو</strong>
              <span>
                عنوان صفحات، توضیحات گوگل و تنظیمات جستجو
              </span>
            </div>

            <div className="admin-module">
              <strong>تنظیمات امنیتی</strong>
              <span>
                کنترل دسترسی مدیر و تنظیمات ورود
              </span>
            </div>
          </div>
        </section>

        <footer className="admin-footer">
          LIONA PLAST — پنل اختصاصی مدیریت وب‌سایت
        </footer>
      </div>
    </main>
  );
}
