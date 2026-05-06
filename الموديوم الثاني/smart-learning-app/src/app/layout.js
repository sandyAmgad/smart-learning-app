import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "منصة التعلم الذكي | سمارت ليرنينج",
  description: "مشروع مقرر مواقع الويب التعليمية - الفرقة الثالثة",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-gray-50 text-gray-900 font-sans">
        {/* تم حذف الـ Navbar من هنا تماماً لكي لا يتكرر */}
        
        {children}
      </body>
    </html>
  );
}