import React from "react";
import { ArrowRight, Code, Database, LayoutTemplate, PenTool } from "lucide-react";

export interface StatsCardProps {
  variant: "main" | "minimal";
  title: string;
  count: string;
  description?: string;
  bgClass: string;
}

export default function StatsCard({ variant, title, count, description, bgClass }: StatsCardProps) {
  if (variant === "main") {
    return (
      <div 
        className={`relative w-[632px] h-[341px] flex-none rounded-[30px] overflow-hidden group cursor-pointer transition-transform duration-300 hover:scale-[1.01] shadow-xl ${bgClass}`}
        style={{ padding: "48px 40px" }}
      >
        <div className="absolute top-8 right-10">
          <button className="flex items-center text-white text-[15px] font-bold hover:opacity-80 transition-opacity tracking-wide">
            View all Courses <ArrowRight className="ml-2 w-4 h-4" />
          </button>
        </div>
        
        <div className="h-full flex flex-col justify-end relative z-10">
          <div className="flex space-x-4 mb-4">
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm animate-pulse shadow-sm">
              <Code className="w-8 h-8 text-white" />
            </div>
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm shadow-sm" style={{ transform: "rotate(10deg)" }}>
              <LayoutTemplate className="w-8 h-8 text-[#98E0D7]" />
            </div>
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm shadow-sm opacity-80" style={{ transform: "rotate(-10deg)" }}>
              <Database className="w-8 h-8 text-[#A8C6F2]" />
            </div>
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm animate-pulse shadow-sm">
              <PenTool className="w-8 h-8 text-[#F4D03F]" />
            </div>
          </div>
          
          <div className="flex flex-row items-center mt-2">
            <h3 className="text-white text-[110px] m-0 leading-none font-black tracking-[-0.03em]">
              {count.replace('+', '')}
              <span className="text-[50px] align-top ml-1 font-bold">+</span>
            </h3>
            <div className="ml-6 flex flex-col">
              <span className="text-white text-[28px] font-extrabold m-0 leading-tight">
                {title}
              </span>
              {description && (
                <span className="text-white/80 text-[14px] font-medium mt-1 leading-snug tracking-wide">
                  {description}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      </div>
    );
  }

  // Minimal Variant (Pink cards - Width ~260px)
  return (
    <div 
      className={`relative w-[260px] h-[341px] flex-none rounded-[30px] flex flex-col justify-between items-center py-[40px] px-[24px] cursor-pointer transition-transform duration-300 hover:scale-[1.02] shadow-sm overflow-hidden ${bgClass}`}
    >
      {/* 
        Native HTML Writing-Mode layout.
        Allows the characters to read Bottom-to-Top while pushing inline blocks Left-to-Right.
        Keeps text bounded by height so it never overlaps the static bottom numbers.
      */}
      <div className="flex-1 w-full flex items-start justify-center pt-2">
         <div 
           style={{
             writingMode: 'vertical-rl',
             transform: 'rotate(180deg)',
             height: '140px'
           }}
         >
            <h3 className="text-[#CC2A35] font-bold text-[24px] tracking-wide m-0 leading-[1.2]" style={{ marginLeft: '16px' }}>
                {title}
            </h3>
            {description && (
              <p className="text-[#CC2A35] text-[13px] font-medium m-0 leading-snug">
                  {description}
              </p>
            )}
         </div>
      </div>
      
      {/* Formatted Number - bounded properly to bottom flex container */}
      <div className="w-full text-center">
        <h4 className="text-[100px] m-0 leading-none font-black text-[#CC2A35] tracking-[-0.04em]">
          {count.replace('+', '')}
          <span className="text-[44px] align-top ml-1 font-bold">+</span>
        </h4>
      </div>
    </div>
  );
}
