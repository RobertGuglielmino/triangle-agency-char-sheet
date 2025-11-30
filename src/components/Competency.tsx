import { useCharacter } from "../store/store";
import compotencies from "../models/competencies.json";
import SectionDivider from "./SectionDivider";
import { GrPlay } from "react-icons/gr";

export default function Competency() {
  const competency = useCharacter().character.competency;

  const chosenCompetency = compotencies.filter(
    (comp) => comp.name === competency
  )[0];

  return (
    <div className="flex flex-col gap-8">
      <SectionDivider color="bg-competency" pointerColor="text-competency" pointer>
        <div>
          <div className="font-family-poppins text-left text-2xl font-bold text-competency">
            PRIME DIRECTIVE
          </div>
          <span className="italic text-xs">Receive 1 Demerit if you:</span>
          <div>{chosenCompetency.primeDirective}</div>
        </div>
      </SectionDivider>
      <SectionDivider color="bg-competency" pointerColor="text-competency" pointer>
        <div>
          <div className="font-family-poppins text-left text-2xl font-bold text-competency">
            SANCTIONED BEHAVIORS
          </div>
          <span className="italic text-xs">
            Receive 1 Commendation when you do one of these things.
          </span>
          {chosenCompetency.sanctionedBehaviors.map((behavior) => {
            return (
              <div className="flex flex-row items-center gap-2">
                <div className="size-4 text-competency">
                  <GrPlay />
                </div>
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
