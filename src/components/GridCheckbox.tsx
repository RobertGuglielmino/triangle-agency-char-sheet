import React from "react";

interface GridCheckboxProps {
  numBoxes: number;
  value: number;
  type: "anomaly" | "reality" | "competency";
  increase: () => void;
  decrease: () => void;
}

const ANOMALY_BOXES = ["H4","H3","","","U2","","X2","","","","N1","","Q2","","","","L10","","G8","","","","A7","","","","","","",""];
const REALITY_BOXES = ["C4","","","L11","","","","E2","","O4","","","","T6","","V2","","","","X3","","H5","","","","E3","","","",""];
const COMPETENCY_BOXES = ["","","A3","","","D4","","","G3","","","J3","","","N3","","","Q3","","","T3","","","W8","","","Y2","","",""];

export function GridCheckbox({
  numBoxes,
  value,
  type,
  increase,
  decrease,
}: GridCheckboxProps) {

  const fillStyle = type === "anomaly" ? "bg-anomaly border-anomaly"
    : type === "reality" ? "bg-reality border-reality"
    : "bg-competency border-competency";

  const boxFills = type === "anomaly" ? ANOMALY_BOXES
    : type === "reality" ? REALITY_BOXES
    : COMPETENCY_BOXES;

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
      ? `${fillStyle} border border-2 text-text`
      : "bg-gray-200 border border-2";
    console.log(classNameData);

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
        className={`cursor-pointer rounded-lg  size-12 transition-all transition-duration-0.1 flex flex-row justify-center items-center text-sm ${classNameData}`}
      >
        {boxFills[index]}
      </div>
    );
  };

  return (
    <div className="grid gap-1 w-auto h-auto">
      {Array.from({ length: numBoxes }, (_, index) => renderBox(index))}
    </div>
  );
};
