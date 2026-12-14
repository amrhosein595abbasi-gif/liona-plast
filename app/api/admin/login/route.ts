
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
    const origin = request.headers.get("origin");

    if (!origin || new URL(origin).origin !== request.nextUrl.origin) {
      return NextResponse.json(
        { success: false, message: "درخواست نامعتبر است." },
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
        { success: false, message: "نام کاربری و رمز عبور را وارد کنید." },
        { status: 400 }
      );
    }

    const { env } = getCloudflareContext();
    const settings = env as unknown as AdminEnv;

    const expectedUsername = settings.ADMIN_USERNAME;
    const expectedPassword = settings.ADMIN_PASSWORD;
    const sessionSecret = settings.ADMIN_SESSION_SECRET;

    if (!expectedUsername || !expectedPassword || !sessionSecret) {
      return NextResponse.json(
        { success: false, message: "تنظیمات ورود مدیر کامل نیست." },
        { status: 500 }
      );
    }

    if (sessionSecret.length < 32) {
      return NextResponse.json(
        { success: false, message: "کلید نشست باید حداقل ۳۲ کاراکتر باشد." },
        { status: 500 }
      );
    }

    const validUsername = safeEqual(username, expectedUsername);
    const validPassword = safeEqual(password, expectedPassword);

    if (!validUsername || !validPassword) {
      return NextResponse.json(
        { success: false, message: "نام کاربری یا رمز عبور اشتباه است." },
        { status: 401 }
      );
    }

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
  } catch {
    return NextResponse.json(
      { success: false, message: "خطا در ورود به پنل مدیریت." },
      { status: 500 }
    );
  }
}
