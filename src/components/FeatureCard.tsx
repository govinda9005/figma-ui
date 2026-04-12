"use client";

import React, { useState } from "react";
import Image from "next/image";

export interface FeatureCardProps {
  title: string;
  subtitle: string;
  body: string;
  bg: string;
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  imagePosition: React.CSSProperties;
  contentSide: "left" | "right";
}

export default function FeatureCard({ card }: { card: FeatureCardProps }) {
  const [hovered, setHovered] = useState(false);
  const isImageOnLeft = card.contentSide === "right";

  return (
    <div
      className="relative w-full max-w-[592px] h-[341px] rounded-[30px] overflow-hidden cursor-pointer"
      style={{ 
        background: card.bg,
        transition: "all 0.4s cubic-bezier(0.2, 1, 0.3, 1)",
        transform: hovered ? "translateY(-8px)" : "none",
        boxShadow: hovered 
          ? "0px 20px 40px -8px rgba(16, 24, 40, 0.1), 0px 20px 40px -8px rgba(16, 24, 40, 0.05)" 
          : "none"
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Group Layer (Character) */}
      <div
        className="absolute z-10 pointer-events-none transition-transform duration-500"
        style={{
          ...card.imagePosition,
          transform: hovered ? "scale(1.04)" : "scale(1)",
        }}
      >
        <Image
          src={card.imageSrc}
          width={card.imageWidth}
          height={card.imageHeight}
          alt={card.title}
          className="object-contain"
          priority
        />
      </div>

      {/* Text Content Layer */}
      <div className="relative z-20 w-full h-full flex flex-col justify-center px-[40px]">
        <div className={`w-[58%] flex flex-col items-start ${isImageOnLeft ? "ml-auto" : "mr-auto"}`}>
          <h3 className="text-[28px] font-bold text-white leading-[1.2] m-0 text-left">
            {card.title}
          </h3>
          <p className="text-[16px] italic text-white/95 mt-2 text-left font-medium">
            {card.subtitle}
          </p>
          <p className="text-[14px] font-normal text-white/90 mt-6 leading-relaxed text-left">
            {card.body}
          </p>
          
          {/* Arrow Icon */}
          <div 
            className="mt-6 w-[28px] h-[28px] rounded-full bg-white/20 flex items-center justify-center transition-all duration-300"
            style={{ 
              opacity: hovered ? 1 : 0,
              transform: hovered ? "translate(4px, -4px)" : "translate(0,0)" 
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M17 7H9M17 7V15" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
