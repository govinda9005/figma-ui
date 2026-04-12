"use client";

import React from "react";
import FeatureCard, { FeatureCardProps } from "@/components/FeatureCard";

/* ─────────────────────────────────────────────
   Card Configuration Data
───────────────────────────────────────────── */
const CARDS: FeatureCardProps[] = [
  {
    title: "Start with Clarity",
    subtitle: "Step into a better learning path.",
    body: "Overwhelmed by too many learning options? SkillShikshya provides a clear, curated roadmap from the start. Whether you’re a beginner or upskilling, we have a path tailored to your growth.",
    bg: "#EE5B5B", 
    imageSrc: "/images/start-with-clarity.png",
    imageWidth: 290, 
    imageHeight: 339, 
    imagePosition: { bottom: 0, left: -20 }, // Anchored completely flat against the bottom edge
    contentSide: "right",
  },
  {
    title: "Learn by Doing",
    subtitle: "Practical skills, real projects.",
    body: "Theory is great, but action is better. At SkillShikshya, you learn by doing. Hands-on projects and real-world scenarios help you build, break, and create—leading to true mastery.",
    bg: "#5492A0",
    imageSrc: "/images/learn-by-doing.png",
    imageWidth: 210, 
    imageHeight: 367, 
    imagePosition: { bottom: 0, right: 10 }, // Teal boy also anchors close to bottom visually
    contentSide: "left",
  },
  {
    title: "Get Mentored & Supported",
    subtitle: "You're not learning alone.",
    body: "Stuck or need feedback? SkillShikshya’s community of mentors and learners has your back with live support, interactive discussions, and expert insights. You’re never on your own.",
    bg: "#6E5AAA",
    imageSrc: "/images/mentored-supported.png",
    imageWidth: 280, 
    imageHeight: 300,
    imagePosition: { bottom: 0, left: -20 }, // Flat arm boundary and bottom anchored flawlessly
    contentSide: "right",
  },
  {
    title: "Achieve & Showcase",
    subtitle: "Build your portfolio, get job-ready.",
    body: "Your journey ends with achievement. Each completed project builds a portfolio showcasing your skills and job readiness, bringing you closer to that dream job, promotion, or your own venture.",
    bg: "#A27A5B",
    imageSrc: "/images/achieve-showcase.png",
    imageWidth: 220, 
    imageHeight: 340,
    imagePosition: { bottom: 0, right: 10 }, // Laptop cuts perfectly against the bottom
    contentSide: "left",
  },
];

/* ─────────────────────────────────────────────
   Main Feature Section (Task 1)
───────────────────────────────────────────── */
const JourneySection = () => {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: 1440,
        height: "auto",
        minHeight: 1042,
        background: "#FFFFFF",
        margin: "0 auto",
        overflow: "hidden",
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: 1440,
          minHeight: 1042,
          paddingTop: 120,
          paddingBottom: 60,
          background: "#FAFAFA",
          display: "flex",
          flexDirection: "column",
          margin: "0 auto",
        }}
        className="font-sans"
      >
        <div className="w-full max-w-[1216px] mx-auto flex flex-col">
          <div className="w-full text-center mb-[80px]">
             <p className="inline-block text-[18px] font-medium tracking-[0.02em] text-[#333333]">
               Note: Hover the component to view the animation & Click the arrow icon
             </p>
          </div>

          {/* Frame 19: Heading */}
          <div className="flex flex-col gap-2 mb-[60px]">
             <span className="text-[16px] font-bold text-[#333333] tracking-[0.02em] uppercase">
              Your SkillShikshya Journey
            </span>
            <h2 className="text-[44px] md:text-[50px] font-extrabold m-0 leading-[1.15]">
              <span className="text-[#10B981]">Step In. Skill Up.</span> <span className="text-[#111111]">Stand Out. 🚀</span>
            </h2>
          </div>

          {/* Content Wrapper */}
          <div style={{ width: 1213, height: 722, position: "relative" }}>
            {/* Row 1 */}
            <div
              style={{
                 width: 1216,
                 height: 341,
                 display: "flex",
                 gap: 32,
                 position: "absolute",
                 top: 0,
                 left: -1.5,
              }}
            >
              <FeatureCard card={CARDS[0]} />
              <FeatureCard card={CARDS[1]} />
            </div>

            {/* Row 2 */}
            <div
              style={{
                 width: 1217,
                 height: 341,
                 display: "flex",
                 gap: 32,
                 position: "absolute",
                 top: 381.17,
                 left: -2.5,
              }}
            >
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
