"use client";

import React from "react";
import FeatureCard, { FeatureCardProps } from "@/components/FeatureCard";

const CARDS: FeatureCardProps[] = [
  {
    title: "Start with Clarity",
    subtitle: "Step into a better learning path.",
    body: "Overwhelmed by too many learning options? SkillShikshya provides a clear, curated roadmap from the start. Whether you’re a beginner or upskilling, we have a path tailored to your growth.",
    bg: "#F45B5B", 
    imageSrc: "/images/start-with-clarity.png",
    imageWidth: 257, 
    imageHeight: 338, 
    imagePosition: { top: "22px", left: "-49px" }, 
    contentSide: "right",
  },
  {
    title: "Learn by Doing",
    subtitle: "Practical skills, real projects.",
    body: "Theory is great, but action is better. At SkillShikshya, you learn by doing. Hands-on projects and real-world scenarios help you build, break, and create—leading to true mastery.",
    bg: "#5492A0",
    imageSrc: "/images/learn-by-doing.png",
    imageWidth: 180, 
    imageHeight: 367, 
    imagePosition: { top: "14px", left: "380px" }, 
    contentSide: "left",
  },
  {
    title: "Get Mentored & Supported",
    subtitle: "You're not learning alone.",
    body: "Stuck or need feedback? SkillShikshya’s community of mentors and learners has your back with live support, interactive discussions, and expert insights. You’re never on your own.",
    bg: "#6E5AAA",
    imageSrc: "/images/mentored-supported.png",
    imageWidth: 310, 
    imageHeight: 300,
    imagePosition: { top: "40px", left: "-40px" }, 
    contentSide: "right",
  },
  {
    title: "Achieve & Showcase",
    subtitle: "Build your portfolio, get job-ready.",
    body: "Your journey ends with achievement. Each completed project builds a portfolio showcasing your skills and job readiness, bringing you closer to that dream job, promotion, or your own venture.",
    bg: "#A27A5B",
    imageSrc: "/images/achieve-showcase.png",
    imageWidth: 280, 
    imageHeight: 340,
    imagePosition: { bottom: "0px", right: "20px" }, 
    contentSide: "left",
  },
];

const JourneySection = () => {
  return (
    <div className="w-full bg-white">
      {/* Figma Task 1: 1440x1042 Layout */}
      <section className="w-full max-w-[1440px] min-h-[1042px] mx-auto bg-[#FAFAFA] pt-[120px] pb-[60px] px-4 font-sans overflow-hidden">
        
        <div className="max-w-[1216px] mx-auto">
          {/* Note Section */}
          <p className="text-center text-[#333333] text-[18px] mb-[80px] font-medium">
            Note: Hover the component to view the animation & Click the arrow icon
          </p>

          {/* Header Section (Frame 19) */}
          <div className="flex flex-col gap-[8px] mb-[60px]">
             <span className="text-[#333333] text-[16px] font-normal">Your SkillShikshya Journey</span>
             <h2 className="text-[44px] md:text-[50px] font-extrabold leading-tight m-0">
               {/* Alternating Colors for Pixel Perfection */}
               <span className="text-[#10B981]">Step</span> <span className="text-[#111111]">In.</span>{" "}
               <span className="text-[#10B981]">Skill</span> <span className="text-[#111111]">Up.</span>{" "}
               <span className="text-[#10B981]">Stand</span> <span className="text-[#111111]">Out. 🚀</span>
             </h2>
          </div>

          {/* Card Grid (Frame 811889) */}
          <div className="flex flex-col gap-[32px]">
            {/* Row 1 (Frame 811888) */}
            <div className="flex flex-wrap lg:flex-nowrap gap-[32px] -ml-[1.5px]">
              <FeatureCard card={CARDS[0]} />
              <FeatureCard card={CARDS[1]} />
            </div>

            {/* Row 2 (Frame 811887) */}
            <div className="flex flex-wrap lg:flex-nowrap gap-[32px] -ml-[2.5px] mt-[8px]">
              <FeatureCard card={CARDS[2]} />
              <FeatureCard card={CARDS[3]} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default JourneySection;
