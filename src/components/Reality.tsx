import { useCharacter } from "../store/store";
import realities from "../models/realities.json";
import { CheckboxTracker } from "./CheckboxTracker";
import SectionDivider from "./SectionDivider";

export default function Reality() {
  const state = useCharacter();
  // const reality = useCharacter().character.reality;

  const chosenReality = realities.filter(
    (real) => real.name === state.character.reality
  )[0];

  return (
    <div className="flex flex-col gap-8 w=auto">
      <SectionDivider color="bg-reality" pointerColor="text-reality" pointer>
        <div className="flex flex-col gap-4text-left">
          <div>
            <span className="font-bold text-2xl font-family-poppins text-reality">
              REALITY TRIGGER
            </span>
            <span className="font-bold text-2xl">
              {" - "}{chosenReality.features[0].name}
            </span>
            <div className="italic text-xs">
              Your GM may trigger this by spending Chaos.
            </div>
          </div>

          <div className="text-sm">{chosenReality.features[0].description}</div>
          <CheckboxTracker
            numBoxes={5}
            value={state.character.tracks.realityTrigger}
            increase={() => state.increaseTrack("realityTrigger")}
            decrease={() => state.decreaseTrack("realityTrigger")}
          />
        </div>
      </SectionDivider>
      <SectionDivider color="bg-reality" pointerColor="text-reality" pointer>
        <div className="text-left">
          <span className="font-bold text-2xl font-family-poppins text-reality">
            BURNOUT RELEASE
          </span>
          <span className="font-bold text-2xl">
            {" - "}{chosenReality.features[1].name}
          </span>
          <div className="italic text-xs">
            Check this to see if you can cancel your burnout.
          </div>
          <div className="text-sm">{chosenReality.features[1].description}</div>
        </div>
      </SectionDivider>
    </div>
  );
}
