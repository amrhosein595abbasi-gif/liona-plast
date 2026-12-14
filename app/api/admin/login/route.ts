
import { NextRequest, NextResponse } from "next/server";
import {
  createAdminSession,
  getAdminConfig,
  safeEqual,
} from "../../../../lib/admin-auth";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    // بررسی مبدأ درخواست
    const origin = request.headers.get("origin");

    if (!origin) {
      return NextResponse.json(
        {
          success: false,
          message: "درخواست نامعتبر است.",
        },
        { status: 403 }
      );
    }

    let originUrl: URL;

    try {
      originUrl = new URL(origin);
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "مبدأ درخواست نامعتبر است.",
        },
        { status: 403 }
      );
    }

    if (originUrl.origin !== request.nextUrl.origin) {
      return NextResponse.json(
        {
          success: false,
          message: "درخواست از دامنه غیرمجاز است.",
        },
        { status: 403 }
      );
    }

    // دریافت اطلاعات فرم
    const body: unknown = await request.json();

    if (typeof body !== "object" || body === null) {
      return NextResponse.json(
        {
          success: false,
          message: "اطلاعات ارسالی نامعتبر است.",
        },
        { status: 400 }
      );
    }

    const data = body as {
      username?: unknown;
      password?: unknown;
    };

    const username =
      typeof data.username === "string"
        ? data.username.trim()
        : "";

    const password =
      typeof data.password === "string"
        ? data.password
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

    // دریافت تنظیمات مشترک مدیر
    const config = getAdminConfig();

    // بررسی متغیرهای ناقص
    if (config.missing.length > 0) {
      console.error(
        "Missing admin runtime variables:",
        config.missing
      );

      return NextResponse.json(
        {
          success: false,
          message:
            "تنظیمات ورود ناقص است: " +
            config.missing.join(", "),
        },
        { status: 500 }
      );
    }

    // بررسی کلید نشست
    if (config.sessionSecret.length < 32) {
      return NextResponse.json(
        {
          success: false,
          message:
            "کلید امنیتی نشست باید حداقل ۳۲ کاراکتر باشد.",
        },
        { status: 500 }
      );
    }

    // اعتبارسنجی نام کاربری و رمز عبور
    const validUsername = safeEqual(
      username,
      config.username
    );

    const validPassword = safeEqual(
      password,
      config.password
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
      config.username,
      config.sessionSecret
    );

    // پاسخ ورود موفق
    const response = NextResponse.json({
      success: true,
      message: "ورود موفقیت‌آمیز بود.",
      redirect: "/admin/dashboard",
    });

    // ذخیره کوکی امن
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
        message: "خطای داخلی هنگام ورود به پنل مدیریت.",
      },
      { status: 500 }
    );
  }
}
