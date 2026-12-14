
import { NextRequest, NextResponse } from "next/server";
import {
  createAdminSession,
  safeEqual,
} from "../../../../lib/admin-auth";

export const dynamic = "force-dynamic";

// مقادیر همیشه رشته هستند؛ بنابراین خطای undefined نداریم
export async function POST(request: NextRequest) {
  try {
    const origin = request.headers.get("origin");

    if (!origin) {
      return NextResponse.json(
        { success: false, message: "درخواست نامعتبر است." },
        { status: 403 }
      );
    }

    try {
      if (new URL(origin).origin !== request.nextUrl.origin) {
        return NextResponse.json(
          { success: false, message: "درخواست نامعتبر است." },
          { status: 403 }
        );
      }
    } catch {
      return NextResponse.json(
        { success: false, message: "مبدأ درخواست نامعتبر است." },
        { status: 403 }
      );
    }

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

    // دریافت متغیرهای زمان اجرای Cloudflare
    const expectedUsername =
      process.env.ADMIN_USERNAME ?? "";

    const expectedPassword =
      process.env.ADMIN_PASSWORD ?? "";

    const sessionSecret =
      process.env.ADMIN_SESSION_SECRET ?? "";

    // بررسی تنظیمات ورود
    if (
      expectedUsername.length === 0 ||
      expectedPassword.length === 0 ||
      sessionSecret.length === 0
    ) {
      console.error("Admin environment variables are missing.");

      return NextResponse.json(
        {
          success: false,
          message: "تنظیمات ورود مدیر کامل نیست.",
        },
        { status: 500 }
      );
    }

    if (sessionSecret.length < 32) {
      return NextResponse.json(
        {
          success: false,
          message: "کلید امنیتی نشست باید حداقل ۳۲ کاراکتر باشد.",
        },
        { status: 500 }
      );
    }

    // بررسی نام کاربری و رمز عبور
    if (
      !safeEqual(username, expectedUsername) ||
      !safeEqual(password, expectedPassword)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "نام کاربری یا رمز عبور اشتباه است.",
        },
        { status: 401 }
      );
    }

    // ایجاد نشست
    const token = await createAdminSession(
      expectedUsername,
      sessionSecret
    );

    const response = NextResponse.json({
      success: true,
      message: "ورود موفقیت‌آمیز بود.",
      redirect: "/admin/dashboard",
    });

    response.cookies.set("liona_admin_session", token, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      path: "/",
      maxAge: 8 * 60 * 60,
    });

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
