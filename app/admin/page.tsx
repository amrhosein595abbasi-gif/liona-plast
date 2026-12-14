
"use client";

import { useState, FormEvent } from "react";

export default function AdminLoginPage() {
  const [username, setUsername] = useState("liona-manager");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
        body: JSON.stringify({ username, password }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setError(result.message || "ورود ناموفق بود.");
        return;
      }

      window.location.assign(
        result.redirect || "/admin/dashboard"
      );
    } catch {
      setError("ارتباط با سرور برقرار نشد. دوباره تلاش کنید.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main dir="rtl" className="admin-login">
      <style>{`
        * { box-sizing: border-box; }
        .admin-login {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          background: linear-gradient(135deg,#061f31,#0b3045);
          font-family: Tahoma,Arial,sans-serif;
        }
        .login-card {
          width: 100%;
          max-width: 430px;
          padding: 38px;
          background: white;
          border-radius: 18px;
          box-shadow: 0 25px 70px rgba(0,0,0,.25);
        }
        .login-logo {
          width: 65px;
          height: 65px;
          display: grid;
          place-items: center;
          margin: 0 auto 18px;
          color: #062536;
          background: #10bdb5;
          border-radius: 50%;
          font-size: 35px;
          font-weight: 900;
        }
        .login-card h1 {
          margin: 0;
          text-align: center;
          color: #061f31;
          font-size: 23px;
        }
        .login-subtitle {
          text-align: center;
          color: #71818a;
          font-size: 13px;
          line-height: 2;
          margin: 12px 0 28px;
        }
        .login-field { margin-bottom: 19px; }
        .login-field label {
          display: block;
          margin-bottom: 9px;
          font-size: 13px;
          font-weight: bold;
          color: #19394b;
        }
        .login-field input {
          display: block;
          width: 100%;
          height: 49px;
          padding: 0 14px;
          border: 1px solid #dce5e9;
          border-radius: 9px;
          outline: none;
          font: inherit;
          font-size: 14px;
          direction: ltr;
          text-align: left;
        }
        .login-field input:focus {
          border-color: #10bdb5;
          box-shadow: 0 0 0 3px rgba(16,189,181,.12);
        }
        .login-submit {
          width: 100%;
          height: 50px;
          border: 0;
          border-radius: 9px;
          background: #10bdb5;
          color: #062536;
          font-size: 14px;
          font-weight: 900;
          cursor: pointer;
        }
        .login-submit:disabled {
          opacity: .6;
          cursor: wait;
        }
        .login-error {
          padding: 11px;
          margin-bottom: 17px;
          border-radius: 8px;
          background: #fff0f0;
          color: #b42318;
          font-size: 12px;
          line-height: 1.8;
        }
        .login-home {
          display: block;
          margin-top: 23px;
          text-align: center;
          color: #078f8a;
          text-decoration: none;
          font-size: 12px;
          font-weight: bold;
        }
        @media(max-width:480px) {
          .login-card { padding: 28px 21px; }
        }
      `}</style>

      <section className="login-card">
        <div className="login-logo">L</div>

        <h1>پنل مدیریت لیونا پلاست</h1>

        <p className="login-subtitle">
          برای مدیریت محصولات و محتوای سایت وارد حساب مدیریت شوید.
        </p>

        <form onSubmit={handleLogin}>
          <div className="login-field">
            <label htmlFor="username">نام کاربری</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="password">رمز عبور</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              placeholder="رمز عبور مدیریت"
              required
            />
          </div>

          {error && (
            <div className="login-error" role="alert">
              {error}
            </div>
          )}

          <button
            className="login-submit"
            type="submit"
            disabled={loading}
          >
            {loading ? "در حال بررسی..." : "ورود به پنل مدیریت"}
          </button>
        </form>

        <a className="login-home" href="/">
          بازگشت به سایت اصلی
        </a>
      </section>
    </main>
  );
}
