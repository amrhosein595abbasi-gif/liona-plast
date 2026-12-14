
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "لیونا پلاست | تولید نایلون و نایلکس در بیرجند",

  description:
    "لیونا پلاست، تولیدکننده انواع نایلون و نایلکس، کیسه زباله، نایلون فروشگاهی و بسته‌بندی در بیرجند، خراسان جنوبی؛ پذیرش سفارش عمده و ارسال به سراسر ایران.",

  keywords: [
    "لیونا پلاست",
    "تولید نایلون",
    "تولید نایلکس",
    "کارخانه نایلون بیرجند",
    "کیسه زباله",
    "نایلکس دسته دار",
    "نایلون بسته بندی",
  ],

  verification: {
    google: "xMtGHk-n_m6wxpvH_DfDCxE5ZGP2Qo7YvkGyMinymds",
  },

  openGraph: {
    title: "لیونا پلاست | تولید نایلون و نایلکس",
    description: "تولید مستقیم انواع نایلون و نایلکس در بیرجند",
    locale: "fa_IR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
