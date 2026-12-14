
import { NextRequest, NextResponse } from "next/server";
import {
  createAdminSession,
  safeEqual,
} from "../../../../lib/admin-auth";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    // بررسی درخواست از دامنه خود سایت
    const origin = request.headers.get("origin");

    if (
      !origin ||
      new URL(origin).origin !== request.nextUrl.origin
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "درخواست نامعتبر است.",
        },
        { status: 403 }
      );
    }

    // دریافت اطلاعات ورود
    const body = await request.json();

    const username =
      typeof body.username === "string"
        ? body.username.trim()
        : "";

    const password =
      typeof body.password === "string"
        ? body.password
        : "";

    if (!username || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "نام کاربری و رمز عبور را وارد کنید.",
        },
        { status: 400 }
      );
    }

    // دریافت متغیرهای محرمانه از محیط اجرایی Cloudflare
    const expectedUsername = process.env.ADMIN_USERNAME;
    const expectedPassword = process.env.ADMIN_PASSWORD;
    const sessionSecret = process.env.ADMIN_SESSION_SECRET;

    // شناسایی متغیرهای تنظیم‌نشده بدون افشای مقدار آن‌ها
    const missingVariables: string[] = [];

    if (!expectedUsername) {
      missingVariables.push("ADMIN_USERNAME");
    }

    if (!expectedPassword) {
      missingVariables.push("ADMIN_PASSWORD");
    }

    if (!sessionSecret) {
      missingVariables.push("ADMIN_SESSION_SECRET");
    }

    if (missingVariables.length > 0) {
      console.error(
        "Missing admin runtime variables:",
        missingVariables.join(", ")
      );

      return NextResponse.json(
        {
          success: false,
          message: "تنظیمات ورود مدیر کامل نیست.",
        },
        { status: 500 }
      );
    }

    // بررسی اعتبار کلید نشست
    if (sessionSecret.length < 32) {
      console.error("Invalid ADMIN_SESSION_SECRET length.");

      return NextResponse.json(
        {
          success: false,
          message: "کلید امنیتی نشست معتبر نیست.",
        },
        { status: 500 }
      );
    }

    // بررسی نام کاربری و رمز عبور
    const validUsername = safeEqual(
      username,
      expectedUsername
    );

    const validPassword = safeEqual(
      password,
      expectedPassword
    );

    if (!validUsername || !validPassword) {
      return NextResponse.json(
        {
          success: false,
          message: "نام کاربری یا رمز عبور اشتباه است.",
        },
        { status: 401 }
      );
    }

    // ساخت نشست امن مدیر
    const token = await createAdminSession(
      expectedUsername,
      sessionSecret
    );

    const response = NextResponse.json({
      success: true,
      message: "ورود موفقیت‌آمیز بود.",
      redirect: "/admin/dashboard",
    });

    // تنظیم کوکی امن
    response.cookies.set(
      "liona_admin_session",
      token,
      {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        path: "/",
        maxAge: 8 * 60 * 60,
      }
    );

    return response;

  } catch (error) {
    console.error("Admin login error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "خطا در ورود به پنل مدیریت.",
      },
      { status: 500 }
    );
  }
}
