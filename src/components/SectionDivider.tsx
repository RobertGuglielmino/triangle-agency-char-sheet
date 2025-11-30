import { GrPlayFill } from "react-icons/gr";

interface SectionDividerProps {
  color: string;
  pointerColor?: string;
  pointer?: boolean;
  children: any;
}

export default function SectionDivider({
  color,
  pointerColor,
  pointer,
  children,
}: SectionDividerProps) {
  return (
    <div className="flex flex-row gap-4">
      <div className="flex flex-col w-auto justify-center items-center">
        {pointer && <GrPlayFill className={`my-2 ${pointerColor}`}  />}
        <div className={`w-1 h-full ${color}`} />
      </div>
      {children}
    </div>
  );
}
