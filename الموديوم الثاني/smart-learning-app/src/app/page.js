"use client"; 
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-linear-to-b from-white to-pink-50 flex items-center justify-center">
        <h2 className="text-5xl md:text-6xl font-black text-gray-900 drop-shadow-sm" dir="rtl">
          مرحباً بك
        </h2>
        
      </main>
    </>
  );
}