import { useCharacter, type Qualities } from "../store/store";
import { TriangleCheckbox } from "./TriangleCheckbox";

export default function QualityAssurances() {
  const qualities = useCharacter().character.qualities;

  const QUALITIES: string[] = [
    "EMPATHY",
    "DUPLICITY",
    "DYNAMISM",
    "ATTENTIVENESS",
    "INITIATIVE",
    "SUBTLENESS",
    "PRESENCE",
    "PERSISTENCE",
    "PROFESSIONALISM",
  ];

  return (
    <div className="flex flex-col font-family-poppins font-bold w-full max-w-1/4 gap-4">
      {(Object.keys(qualities) as Array<keyof Qualities>).map(
        (quality, index) => (
          <div className="flex flex-col text-2xl gap-2" key={quality}>
            {QUALITIES[index]}
            <TriangleCheckbox quality={quality} />
          </div>
        )
      )}
    </div>
  );
}
