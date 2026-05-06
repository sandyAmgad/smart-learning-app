"use client";
import CourseCard from "@/components/CourseCard";
export default function coursepage() {
  return (
    /* h-fit تجعل الحاوية على قد المحتوى فقط وتمنع الفراغ الأبيض */
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <CourseCard 
        title="دورة تطوير تطبيقات الويب "
        instructor="د. محمود محمد"
        image="/1.jpeg"
        onRegister={() => alert("تم التسجيل")}
      />
    </main>
  );
}