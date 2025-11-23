import { useCharacter } from "../store/store";
import compotencies from "../models/competencies.json";
import SectionDivider from "./SectionDivider";
import { GrPlay } from "react-icons/gr";

export default function Competency() {
  const compotency = useCharacter().character.competency;

  const chosenCompotency = compotencies.filter(
    (comp) => comp.name === compotency
  )[0];

  return (
    <div className="flex flex-col gap-8">
      <SectionDivider color="bg-compotency">
        <div>
          <div className="font-family-poppins text-left text-2xl font-bold text-compotency">
            PRIME DIRECTIVE
          </div>
          <span className="italic text-xs">Receive 1 Demerit if you:</span>
          <div>{chosenCompotency.primeDirective}</div>
        </div>
      </SectionDivider>
      <SectionDivider color="bg-compotency">
        <div>
          <div className="font-family-poppins text-left text-2xl font-bold text-compotency">
            SANCTIONED BEHAVIORS
          </div>
          <span className="italic text-xs">
            Receive 1 Commendation when you do one of these things.
          </span>
          {chosenCompotency.sanctionedBehaviors.map((behavior) => {
            return (
              <div className="flex flex-row items-center gap-2">
                <GrPlay />
                {behavior}
              </div>
            );
          })}
          <span className="italic text-xs">
            If you do all 3 in a single mission, receive bonus commendations.
          </span>
        </div>
      </SectionDivider>
    </div>
  );
}
