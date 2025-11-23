
interface CheckboxTrackerProps {
  numBoxes: number;
  value: number;
  increase: () => void;
  decrease: () => void;
}

export function CheckboxTracker({
  numBoxes,
  value,
  increase,
  decrease,
}: CheckboxTrackerProps) {
  //   const { character, increase, decrease } = useCharacter();

  const handleBoxClick = (index: number) => {
    if (index < value) decrease();
    else increase();
  };


  const renderBox = (index: number) => {
    const classNameData =
      index < value
        ? "bg-reality"
        : "bg-[#e5e7eb]";
    return (
      <div
        key={index}
        onClick={() => handleBoxClick(index)}
        className={` cursor-pointer size-6 transition-all transition-duration-0.1 border-2 text-center font-bold text-sm border-reality ${classNameData}`}
      >
        {index+1}
      </div>
    );
  };

  return (
    <div className="flex flex-row gap-1">
      {Array.from({ length: numBoxes }, (_, index) => renderBox(index))}
    </div>
  );
}
