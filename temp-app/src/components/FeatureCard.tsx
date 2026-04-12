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

const ArrowIcon = ({ active }: { active: boolean }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="28"
    height="28"
    viewBox="0 0 28 28"
    fill="none"
    style={{
      transform: active ? "translate(4px, -4px)" : "translate(0,0)",
      transition: "transform 0.35s cubic-bezier(0.34,1.56,0.64,1)",
    }}
  >
    <circle cx="14" cy="14" r="14" fill="rgba(255,255,255,0.22)" />
    <path
      d="M9 19L19 9M19 9H11M19 9V17"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function FeatureCard({ card }: { card: FeatureCardProps }) {
  const [hovered, setHovered] = useState(false);
  const isImageLeft = card.contentSide === "right"; 
  const textAlign = isImageLeft ? "right" : "left";

  return (
    <div
      className="relative w-full max-w-[592px] h-[341px] rounded-[30px] overflow-hidden cursor-pointer"
      style={{
        background: card.bg,
        transform: hovered ? "translateY(-6px) scale(1.012)" : "translateY(0) scale(1)",
        transition: "transform 0.38s cubic-bezier(0.34,1.3,0.64,1), box-shadow 0.38s ease",
        boxShadow: hovered
          ? "0px 28px 60px -8px rgba(16, 24, 40, 0.22)"
          : "0px 20px 40px -8px rgba(16, 24, 40, 0.10), 0px 20px 40px -8px rgba(16, 24, 40, 0.05)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Illustration */}
      <div
        className="absolute z-10"
        style={{
          ...card.imagePosition,
          filter: "drop-shadow(0px 10px 20px rgba(16, 24, 40, 0.10)) drop-shadow(0px 10px 20px rgba(16, 24, 40, 0.05))",
          transition: "transform 0.4s cubic-bezier(0.34,1.3,0.64,1)",
          transform: hovered ? "scale(1.04)" : "scale(1)",
        }}
      >
        <Image
          src={card.imageSrc}
          width={card.imageWidth}
          height={card.imageHeight}
          alt={card.title}
          style={{ width: card.imageWidth, height: "auto", objectFit: "contain" }}
          priority
        />
      </div>

      {/* Content */}
      <div
        className="absolute inset-0 flex flex-col justify-center z-20 font-sans"
        style={{
          paddingTop: 32,
          paddingBottom: 32,
          paddingLeft: isImageLeft ? 230 : 48,
          paddingRight: isImageLeft ? 48 : 230,
          textAlign: textAlign,
          alignItems: isImageLeft ? "flex-end" : "flex-start",
        }}
      >
        <h3 className="text-[30px] font-extrabold text-white m-0 leading-[1.15] tracking-[-0.01em]">
          {card.title}
        </h3>
        <p className="text-[18px] font-medium text-white mt-[10px] mb-0 leading-[1.4]">
          {card.subtitle}
        </p>
        <p className="text-[14px] font-normal text-white/90 leading-[1.6] mt-[24px] mb-0">
          {card.body}
        </p>
        <div
          className="mt-[24px]"
          style={{
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.35s ease, transform 0.35s ease",
            transform: hovered ? "none" : "translateY(8px)",
          }}
        >
          <ArrowIcon active={hovered} />
        </div>
      </div>
    </div>
  );
}
