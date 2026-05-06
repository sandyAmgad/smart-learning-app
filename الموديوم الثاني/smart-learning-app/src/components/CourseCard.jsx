"use client";

import React from 'react';

const CourseCard = ({ 
  image = "/1.jpeg", 
  title = "دورة تطوير تطبيقات الويب Next.js", 
  instructor = "د. محمود محمد", 
  onRegister 
}) => {
  return (
    /* w-[400px] يعطي عرضاً محترماً و h-fit تجعل البطاقة تنتهي بانتهاء الزرار */
    <div className="w-100 h-fit bg-white border border-gray-100 rounded-4xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl flex flex-col">
      
      {/* قسم الصورة */}
      <div className="relative h-60 w-full shrink-0">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-pink-600 shadow-sm border border-pink-50">
          دورة تدريبية
        </div>
      </div>

      {/* محتوى البطاقة - لاحظ الحشوة p-6 */}
      <div className="p-6 text-right flex flex-col gap-4" dir="rtl">
        
        <h3 className="text-2xl font-black text-gray-800 leading-tight">
          {title}
        </h3>
        
        <div className="flex items-center justify-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-pink-50 flex items-center justify-center border border-pink-100">
            <span className="text-xl">👤</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">المحاضر المعتمد</span>
            <span className="text-base font-bold text-gray-700">{instructor}</span>
          </div>
        </div>

        {/* زر التسجيل - ينتهي التصميم هنا تماماً */}
        <button 
          onClick={onRegister}
          className="w-full mt-2 py-4 bg-pink-600 hover:bg-pink-700 text-white text-lg font-bold rounded-2xl transition-all shadow-lg shadow-pink-200 flex items-center justify-center gap-2 group"
        >
          <span>سجل الآن في الكورس</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default CourseCard;