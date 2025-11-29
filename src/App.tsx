import { useState } from "react";
import "./App.css";
import Profile from "./components/Profile";
import Anomaly from "./components/Anomaly";
import Competency from "./components/Compotency";
import Reality from "./components/Reality";
import QualityAssurances from "./components/QualityAssurances";
import { TextPostProcessor } from "./components/TextPostProcessor";
import { useCharacter } from "./store/store";
import WorkLifeBalance from "./components/WorkLifeBalance";
import Relationships from "./components/Relationships";
import Requisitions from "./components/Requisitions";

function App() {
  const character = useCharacter();
  const route = character.route;
  const showCharacter = route === "character";
  const showTracks = route === "tracks";
  const showNotes = route === "notes";

  const realityCompetencyOrdering = [
    {
      "score": character.character.tracks.wlbReality,
      "component": <Reality />
    },
    {
      "score": character.character.tracks.wlbCompotency,
      "component": <Competency />
    }
  ]

  const anomalyOrdering = [
    {
      "score": character.character.tracks.wlbAnomaly,
      "component": <Anomaly />
    },
    {
      "score": Math.max(character.character.tracks.wlbReality, character.character.tracks.wlbCompotency),
      "component": <div className="flex flex-col grow gap-16 ">
        {realityCompetencyOrdering.sort((a, b) => b.score - a.score).map(c => c.component)}
      </div>
    }
  ]

/*
TODO:

image upload
text inputs
relationship formatting
cookies
3 postprocessing
*/


  return (
    <TextPostProcessor>
      <div className="flex flex-row gap-8 m-8 justify-between font-roboto text-text h-full">
        <div className="max-w-1/4 ">
          <Profile />
        </div>
        {showCharacter && (
          <div className="flex flex-row grow gap-12 w-auto">
            {anomalyOrdering.sort((a, b) => b.score - a.score).map(c => c.component)}
          </div>
        )}
        <input type="text"></input>
        {showTracks && <div className="flex flex-row gap-8">
          <WorkLifeBalance />
          <Relationships />
          {/* <Requisitions /> */}
        </div>}
        {showNotes &&
          <textarea value={character.character.notes} onChange={(e) => character.updateNotes(e.target.value)} placeholder="Notes" className="p-1 text-2xl bg-gray-100 size-full resize-none " />}
        <QualityAssurances />
      </div>
    </TextPostProcessor>
  );
}

export default App;
