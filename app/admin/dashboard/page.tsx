
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import {
  getAdminConfig,
  verifyAdminSession,
} from "../../../lib/admin-auth";

export const dynamic = "force-dynamic";

type D1Statement = {
  first<T>(): Promise<T | null>;
};

type D1Database = {
  prepare(query: string): D1Statement;
};

type CloudflareEnv = {
  DB?: D1Database;
};

type ProductStats = {
  total: number;
  active: number;
};

type SettingStats = {
  total: number;
};

export default async function AdminDashboard() {
  // دریافت نشست
  const cookieStore = await cookies();

  const token =
    cookieStore.get("liona_admin_session")?.value ?? null;

  // دریافت تنظیمات مدیر از همان منبع فایل ورود
  const config = getAdminConfig();

  if (
    config.missing.length > 0 ||
    config.sessionSecret.length < 32
  ) {
    return (
      <main
        dir="rtl"
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          padding: 24,
          fontFamily: "Tahoma",
          textAlign: "center",
          background: "#f1f5f7",
        }}
      >
        تنظیمات امنیتی پنل مدیریت کامل نیست.
      </main>
    );
  }

  // اعتبارسنجی نشست مدیر
  const session = await verifyAdminSession(
    token,
    config.sessionSecret
  );

  if (!session || session.username !== config.username) {
    redirect("/admin");
  }

  // اتصال به D1
  let productTotal = 0;
  let activeProducts = 0;
  let settingTotal = 0;
  let databaseReady = false;

  try {
    const { env } = getCloudflareContext();
    const cloudflare = env as unknown as CloudflareEnv;

    if (!cloudflare.DB) {
      throw new Error("D1 binding DB not found.");
    }

    const [products, settings] = await Promise.all([
      cloudflare.DB.prepare(
        `SELECT
          COUNT(*) AS total,
          COALESCE(SUM(is_active), 0) AS active
         FROM products`
      ).first<ProductStats>(),

      cloudflare.DB.prepare(
        "SELECT COUNT(*) AS total FROM site_settings"
      ).first<SettingStats>(),
    ]);

    productTotal = Number(products?.total ?? 0);
    activeProducts = Number(products?.active ?? 0);
    settingTotal = Number(settings?.total ?? 0);

    databaseReady = true;

  } catch (error) {
    console.error("Admin dashboard D1 error:", error);
    databaseReady = false;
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
          min-height: 78px;
          background: #061f31;
          color: #fff;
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
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          color: #062536;
          background: #10bdb5;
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
          padding: 23px;
          background: #fff;
          border: 1px solid #e4ebef;
          border-radius: 13px;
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
          padding: 25px;
          background: #fff;
          border: 1px solid #e4ebef;
          border-radius: 13px;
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
          padding: 17px;
          background: #f3f8f9;
          border: 1px solid #e2edef;
          border-radius: 10px;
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
          padding: 20px;
          text-align: center;
          color: #82939c;
          font-size: 11px;
        }

        @media(max-width:700px) {
          .admin-grid,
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
            مرکز کنترل محتوای وب‌سایت لیونا پلاست.
          </p>

          <div className="admin-modules">
            <div className="admin-module">
              <strong>مدیریت محصولات</strong>
              <span>
                افزودن، ویرایش، حذف و مدیریت مشخصات محصولات
              </span>
            </div>

            <div className="admin-module">
              <strong>مدیریت محتوای سایت</strong>
              <span>
                ویرایش صفحه اصلی و بخش درباره ما
              </span>
            </div>

            <div className="admin-module">
              <strong>مدیریت تصاویر</strong>
              <span>
                مدیریت تصاویر و فایل‌های محصولات
              </span>
            </div>

            <div className="admin-module">
              <strong>اطلاعات تماس و واتساپ</strong>
              <span>
                مدیریت شماره تماس، واتساپ و آدرس
              </span>
            </div>

            <div className="admin-module">
              <strong>تنظیمات سئو</strong>
              <span>
                مدیریت عنوان و توضیحات موتورهای جستجو
              </span>
            </div>

            <div className="admin-module">
              <strong>تنظیمات امنیتی</strong>
              <span>
                کنترل دسترسی و نشست مدیر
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
