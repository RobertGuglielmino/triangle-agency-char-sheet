import "./App.css";
import Profile from "./components/Profile";
import Anomaly from "./components/Anomaly";
import Reality from "./components/Reality";
import QualityAssurances from "./components/QualityAssurances";
import { useCharacter } from "./store/store";
import WorkLifeBalance from "./components/WorkLifeBalance";
import Relationships from "./components/Relationships";
import Competency from "./components/Competency";
// import Requisitions from "./components/Requisitions";

function App() {
  const character = useCharacter();
  const route = character.route;
  const showCharacter = route === "character";
  const showTracks = route === "tracks";
  const showNotes = route === "notes";

  const crolfFormatting = character.character.name === "crolf" ?
    "text-white bg-gray-900 font-runescape" 
    : "font-roboto text-text";


  const realityCompetencyOrdering = [
    {
      "score": character.character.tracks.wlbReality,
      "component": <Reality />
    },
    {
      "score": character.character.tracks.wlbCompetency,
      "component": <Competency />
    }
  ]

  const anomalyOrdering = [
    {
      "score": character.character.tracks.wlbAnomaly,
      "component": <Anomaly />
    },
    {
      "score": Math.max(character.character.tracks.wlbReality, character.character.tracks.wlbCompetency),
      "component": <div className="flex flex-col grow gap-16 ">
        {realityCompetencyOrdering.sort((a, b) => b.score - a.score).map(c => c.component)}
      </div>
    }
  ]

/*
TODO:

image upload
relationship formatting

*/

  

  return (
      <div className={`flex flex-row gap-8 p-8 justify-between h-screen transition-all transition-duration-0.1 ${crolfFormatting}`}>
        <div className="max-w-1/5 shrink-0">
          <Profile />
        </div>
        {showCharacter && (
          <div className="flex flex-row grow gap-12 w-full">
            {anomalyOrdering.sort((a, b) => b.score - a.score).map(c => c.component)}
          </div>
        )}
        {/* <input type="text"></input> */}
        {showTracks && <div className="flex gap-8">
          <WorkLifeBalance />
          <Relationships />


          {/* <Requisitions /> */}
        </div>}
        {showNotes &&
          <textarea value={character.character.notes} onChange={(e) => character.updateNotes(e.target.value)} placeholder="Notes" className="p-1 text-2xl border-l-2 border-gray-500 size-full resize-none " />}
        <QualityAssurances />
      </div>
  );
}

export default App;
