import React from "react";

interface GridCheckboxProps {
  numBoxes: number;
  value: number;
  fillStyle: string;
  increase: () => void;
  decrease: () => void;
}

export function GridCheckbox({
  numBoxes,
  value,
  fillStyle,
  increase,
  decrease,
}: GridCheckboxProps) {

  const handleBoxClick = (index: number) => {
    if (index < value) decrease();
    else increase();
  };

  const indexToPosition = (index: number) => {
    const columns = 15;
    const row = Math.floor(index / columns);
    const col =
      row % 2 === 0 ? index % columns : columns - 1 - (index % columns);
    return { row, col };
  };

  const renderBox = (index: number) => {
    const classNameData = index < value
      ? `${fillStyle} border border-2`
      : "bg-[#e5e7eb] border border-2";

    const { row, col } = indexToPosition(index);
    const gridStyle: React.CSSProperties = {
      gridRow: row + 1,
      gridColumn: col + 1,
    };

    return (
      <div
        key={index}
        onClick={() => handleBoxClick(index)}
        style={gridStyle}
        className={`cursor-pointer size-10 transition-all transition-duration-0.1 ${classNameData}`}
      />
    );
  };

  return (
    <div className="grid gap-1 h-auto">
      {Array.from({ length: numBoxes }, (_, index) => renderBox(index))}
    </div>
  );
};
