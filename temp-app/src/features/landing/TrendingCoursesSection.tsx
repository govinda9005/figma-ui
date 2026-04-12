"use client";

import React from 'react';
import StatsCard from '@/components/StatsCard';

export default function TrendingCoursesSection() {
  return (
    <section className="py-[120px] px-6 w-full max-w-[1440px] mx-auto flex flex-col bg-[#FFFFFF] min-h-[1042px] font-sans">
      <div className="w-full max-w-[1216px] mx-auto">
        <div className="w-full text-center mb-[80px]">
          <p className="inline-block text-[18px] font-medium tracking-[0.02em] text-[#333333]">
            Note: Click the cards to view the animation
          </p>
        </div>

        <div className="flex flex-col gap-2 mb-[60px]">
          <p className="text-[16px] text-slate-800 font-bold uppercase tracking-[0.02em]">
            Explore our classes and master trending skills!
          </p>
          <h2 className="text-[44px] md:text-[50px] font-extrabold text-[#111111] leading-[1.15] m-0">
            Dive Into <span className="text-[#10B981]">What's Hot Right Now!</span> 🔥
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-[32px] w-full min-h-[450px]">
          {/* Card 1 (Main Highlight Card) */}
          <StatsCard 
            variant="main"
            title="All Courses"
            count="23+"
            description="courses you're powering through right now."
            bgClass="bg-[#CD323C]"
          />

          {/* Vertical Cards */}
          <div className="flex flex-col sm:flex-row gap-[32px] lg:flex-1 h-full">
            <StatsCard 
              variant="minimal"
              title="Upcoming Courses"
              count="05+"
              description="exciting new courses waiting to boost your skills."
              bgClass="bg-[#FBF1F3]"
            />
            
            <StatsCard 
              variant="minimal"
              title="Ongoing Courses"
              count="10+"
              description="currently happening—don't miss out on the action!"
              bgClass="bg-[#FBF1F3]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
