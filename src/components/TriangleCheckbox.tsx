import React from "react";
import {  useCharacter, type Qualities } from "../store/store";

interface TriangleCheckboxProps {
  quality: keyof Qualities;
}

export function TriangleCheckbox({ quality }: TriangleCheckboxProps) {
  const { character, increaseQuality, decreaseQuality } = useCharacter();
  let maxBoxes = 9;


  const handleBoxClick = (index: number) => {
    console.log("index", index);
    if (index < character.qualities[quality]) decreaseQuality(quality); else increaseQuality(quality);
  };

  

  const renderTriangle = (index: number) => {
    const isFilled = index < character.qualities[quality];
    const clipPath = index % 2 === 0
      ? "polygon(50% 0%, 0% 100%, 100% 100%)" 
      : "polygon(0% 0%, 100% 0%, 50% 100%)"; 

    const boxStyle: React.CSSProperties = {clipPath};

    return (
      <div
        key={index}
        onClick={() => handleBoxClick(index)}
        style={boxStyle}
        className={`cursor-pointer aspect-square transition-all transition-duration-0.1 ${
          isFilled ? "bg-competency" : "bg-gray-100"
        }`}
      />
    );
  };

  return (
    <div className={`grid grid-cols-9 w-full`}>
      {Array.from({ length: maxBoxes }, (_, index) => renderTriangle(index))}
    </div>
  );
};
