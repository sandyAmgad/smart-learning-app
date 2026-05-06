"use client";

import React from 'react';
import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* تم استخدام flex-row-reverse و dir="rtl" لتنسيق اللغة العربية */}
        <div className="flex items-center justify-between h-16 flex-row-reverse" dir="rtl">
          
          {/* الشعار (Logo) */}
          <div className="shrink-0">
            <Link href="/" className="text-xl font-black text-indigo-600 tracking-tight">
              منصة التعلم
            </Link>
          </div>

          {/* روابط التنقل */}
          <div className="flex items-center gap-8">
            <Link 
              href="/" 
              className="text-gray-800 hover:text-indigo-600 font-bold transition-colors duration-200"
            >
              الرئيسية
            </Link>
            
            <Link 
              href="/courses" 
              className="text-gray-800 hover:text-indigo-600 font-bold transition-colors duration-200"
            >
              الكورسات
            </Link>
          </div>

          {/* زر جانبي (اختياري) للتوازن البصري */}
          <div className="hidden md:block">
            <button className="bg-indigo-600 text-white px-5 py-2 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-sm">
              ابدأ الآن
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;