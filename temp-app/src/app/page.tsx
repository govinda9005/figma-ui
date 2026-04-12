import Link from 'next/link';
import JourneySection from '@/features/landing/JourneySection';
import TrendingCoursesSection from '@/features/landing/TrendingCoursesSection';

export default function Home() {
  return (
    <main className="bg-[#FFFFFF] min-h-screen font-sans flex flex-col">
      <nav className="p-6 max-w-7xl mx-auto w-full flex justify-end">
        <Link 
          href="/users" 
          prefetch={false}
          className="inline-flex items-center justify-center rounded-3xl text-[14px] font-bold transition-colors bg-[#0EA5E9] text-white hover:bg-[#0284C7] h-10 py-2 px-6 shadow-md"
        >
          Go to Dashboard
        </Link>
      </nav>
      
      {/* ================= TASK 1: JOURNEY SECTION ================= */}
      <JourneySection />
      
      {/* ================= TASK 2: TRENDING COURSES ================= */}
      <TrendingCoursesSection />
    </main>
  );
}
