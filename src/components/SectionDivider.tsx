import { GrPlayFill } from "react-icons/gr";

interface SectionDividerProps {
  color: string;
  children: any;
}

export default function SectionDivider({
  color,
  children,
}: SectionDividerProps) {
  return (
    <div className="flex flex-row gap-4">
      <div className="flex flex-col w-auto justify-center items-center">
        <GrPlayFill className="my-2 fill-reality"  />
        <div className={`w-1 h-full ${color}`} />
      </div>
      {children}
    </div>
  );
}
