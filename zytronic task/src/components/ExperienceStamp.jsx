import React from 'react';
import { Sparkles } from 'lucide-react';

const ExperienceStamp = ({ 
  text = "50 Years of Experience in the Hospitality Industry",
  size = 170,
  bottom = "20%",
  right = "20%",
  backgroundColor = "white",
  centerColor = "#1f8f6a",
  textColor = "#222",
  icon = <Sparkles size={30} />
}) => {
  return (
    <div
      className="experience-badge animate-scale-in"
      style={{
        bottom: bottom,
        right: right,
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: backgroundColor
      }}
    >
      <div className="experience-badge-center">
        <div
          className="experience-badge-icon"
          style={{
            backgroundColor: centerColor
          }}
        >
          {icon}
        </div>
      </div>
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        className="experience-badge-svg"
      >
        <defs>
          <path
            id="circlePath"
            d="M 100,100 m -80,0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"
          />
        </defs>
        <text fontSize="14" fill={textColor} fontWeight="bold">
          <textPath href="#circlePath" startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
    </div>
  );
};

export default ExperienceStamp;
