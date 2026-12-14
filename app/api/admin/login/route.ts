
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextRequest, NextResponse } from "next/server";
import {
  createAdminSession,
  safeEqual,
} from "../../../../lib/admin-auth";

export const dynamic = "force-dynamic";

type AdminEnv = {
  ADMIN_USERNAME?: string;
  ADMIN_PASSWORD?: string;
  ADMIN_SESSION_SECRET?: string;
};

export async function POST(request: NextRequest) {
  try {
    // بررسی مبدأ درخواست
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

    // دریافت اطلاعات فرم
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

    // دریافت متغیرها از محیط واقعی Cloudflare
    const { env } = getCloudflareContext();
    const cloudflareEnv = env as unknown as AdminEnv;

    // پشتیبانی از هر دو روش دسترسی
    const expectedUsername =
      cloudflareEnv.ADMIN_USERNAME ??
      process.env.ADMIN_USERNAME ??
      "";

    const expectedPassword =
      cloudflareEnv.ADMIN_PASSWORD ??
      process.env.ADMIN_PASSWORD ??
      "";

    const sessionSecret =
      cloudflareEnv.ADMIN_SESSION_SECRET ??
      process.env.ADMIN_SESSION_SECRET ??
      "";

    // شناسایی متغیرهای ناقص بدون افشای مقادیر
    const missing: string[] = [];

    if (!expectedUsername) {
      missing.push("ADMIN_USERNAME");
    }

    if (!expectedPassword) {
      missing.push("ADMIN_PASSWORD");
    }

    if (!sessionSecret) {
      missing.push("ADMIN_SESSION_SECRET");
    }

    if (missing.length > 0) {
      console.error("Missing runtime variables:", missing);

      return NextResponse.json(
        {
          success: false,
          message: `تنظیمات ورود ناقص است: ${missing.join(", ")}`,
        },
        { status: 500 }
      );
    }

    // بررسی طول کلید نشست
    if (sessionSecret.length < 32) {
      return NextResponse.json(
        {
          success: false,
          message: "کلید نشست باید حداقل ۳۲ کاراکتر باشد.",
        },
        { status: 500 }
      );
    }

    // اعتبارسنجی مدیر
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

    // ساخت نشست امن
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
        message: "خطای داخلی هنگام ورود به پنل مدیریت.",
      },
      { status: 500 }
    );
  }
}
