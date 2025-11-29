import { useCharacter } from "../store/store";
import { GridCheckbox } from "./GridCheckbox";

export default function WorkLifeBalance() {
  const character = useCharacter();

  return (
    <div className="flex flex-col gap-4 w-full h-auto">

      <div className="text-compotency border-compotency text-2xl font-bold font-family-poppins">
        <div>COMPOTENCY</div>
        <GridCheckbox
          numBoxes={30}
          value={character.character.tracks.wlbCompotency}
          fillStyle={"bg-compotency"}
          increase={() => character.increaseTrack("wlbCompotency")}
          decrease={() => character.decreaseTrack("wlbCompotency")}
        />
      </div>
      <div className="text-reality border-reality text-2xl font-bold font-family-poppins">
        <div>REALITY</div>
        <GridCheckbox
          numBoxes={30}
          value={character.character.tracks.wlbReality}
          fillStyle={"bg-reality"}
          increase={() => character.increaseTrack("wlbReality")}
          decrease={() => character.decreaseTrack("wlbReality")}
        />
      </div>
      <div className="text-anomaly border-anomaly text-2xl font-bold font-family-poppins">
        <div>ANOMALY</div>
        <GridCheckbox
          numBoxes={30}
          value={character.character.tracks.wlbAnomaly}
          fillStyle={"bg-anomaly"}
          increase={() => character.increaseTrack("wlbAnomaly")}
          decrease={() => character.decreaseTrack("wlbAnomaly")}
        />
      </div>
    </div>
  );
}
