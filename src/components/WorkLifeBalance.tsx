import { useCharacter } from "../store/store";
import { GridCheckbox } from "./GridCheckbox";
import SectionDivider from "./SectionDivider";

export default function WorkLifeBalance() {
  const character = useCharacter();

  return (
    <div className="flex flex-col gap-4 w-auto h-auto">
      <div className="flex flex-col gap-2 border-competency text-2xl font-bold">
        <div className="text-competency font-family-poppins">COMPETENCY</div>
        <div className="text-competency">
          <GridCheckbox
            numBoxes={30}
            value={character.character.tracks.wlbCompetency}
            type="competency"
            increase={() => character.increaseTrack("wlbCompetency")}
            decrease={() => character.decreaseTrack("wlbCompetency")}
          />
        </div>
        <div className="flex flex-row text-xs font-normal gap-8">
          <SectionDivider color="bg-competency">
            <div className="text-xs ">
              Each time you mark a box in your Competency track, increase your
              Maximum Quality Assurances by 1 in any Quality, up to a maximum of
              9. Then, gain Commendations.
            </div>
          </SectionDivider>
          <SectionDivider color="bg-competency">
            <div className="text-xs ">
              When you receive Mission MVP, mark 1 box in your Competency track
              without striking one out from the other tracks.
            </div>
          </SectionDivider>
        </div>
      </div>
      <div className="flex flex-col gap-2 border-reality text-2xl font-bold">
        <div className="text-reality font-family-poppins">REALITY</div>
        <div className="text-reality">
          <GridCheckbox
            numBoxes={30}
            value={character.character.tracks.wlbReality}
            type="reality"
            increase={() => character.increaseTrack("wlbReality")}
            decrease={() => character.decreaseTrack("wlbReality")}
          />
        </div>
        <div className="flex flex-row text-xs font-normal gap-8">
          <SectionDivider color="bg-reality">
            <div className="text-xs">
              Each time you mark a box in your Reality track, increase your
              Connection with any relatioship by 1, then repeat for each
              Networked Relationship.
            </div>
          </SectionDivider>
          <SectionDivider color="bg-reality">
            <div className="text-xs">
              When you receive neither Mission MVP nor Probation, you may
              increase your Connection wirh any Relationship by 1.
            </div>
          </SectionDivider>
        </div>
      </div>
      <div className="flex flex-col gap-2 border-anomaly text-2xl font-bold">
        <div className="text-anomaly font-family-poppins">ANOMALY</div>
        <div className="text-anomaly">
          <GridCheckbox
            numBoxes={30}
            value={character.character.tracks.wlbAnomaly}
            type="anomaly"
            increase={() => character.increaseTrack("wlbAnomaly")}
            decrease={() => character.decreaseTrack("wlbAnomaly")}
          />
        </div>
        <div className="flex flex-row text-xs font-normal gap-8">
          <SectionDivider color="bg-anomaly">
            <div className="text-xs ">
              Each time you mark a box in your Anomaly track, pick one:
            </div>
          </SectionDivider>
          <SectionDivider color="bg-anomaly">
            <div className="text-xs">
              When you receive Probation, mark 1 box in your Anomaly track
              without striking one out from the other tracks.
            </div>
          </SectionDivider>
        </div>
      </div>
    </div>
  );
}
