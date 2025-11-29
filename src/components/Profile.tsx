import { useCharacter } from "../store/store";
import compotencies from "../models/competencies.json";
import realities from "../models/realities.json";
import anomalies from "../models/anomalies.json"

export default function Profile() {
  const state = useCharacter();
  const character = state.character;
  const headers = ["Name", "Pronouns", "Coffee", "Appearance", "Manifestation", "Lifestyle"];
  const info = [
    character.name,
    character.pronouns,
    character.coffee,
    character.appearance,
    character.manifestation,
    character.lifestyle
  ];

  return (
    <div className="flex flex-col w-full text-xl h-full">
      <input type="image" placeholder="char"  className="size-80"></input>
      <image></image>
      <div className="flex flex-row justify-between">
        <div className="flex flex-col justify-evenly font-family-poppins font-bold">
          {headers.map((header) => (
            <div>{header}</div>
          ))}
        </div>
        <div className="flex flex-col justify-evenly text-center">
          {info.map((i) => (
            <div>{i}</div>
          ))}
        </div>
      </div>

      <div className="font-family-poppins font-bold">
        <div className="flex flew-row justify-between">
          ANOMALY: <select className="text-anomaly text-right" value={character.reality} onChange={(e) => state.setAnomaly(e.target.value)}>
            {anomalies.map((c) => <option value={c.name}>{c.name}</option>)}
          </select>
        </div>
        <div className="flex flew-row justify-between">
          REALITY: <select className="text-reality text-right" value={character.reality} onChange={(e) => state.setReality(e.target.value)}>
            {realities.map((c) => <option value={c.name}>{c.name}</option>)}
          </select>
        </div>
        <div className="flex flew-row justify-between ">
          COMPOTENCY: <select className="text-compotency text-right" value={character.competency} onChange={(e) => state.setCompotency(e.target.value)}>
            {compotencies.map((c) => <option value={c.name}>{c.name}</option>)}
          </select>
        </div>
      </div>

      <div className="w-full flex-col justify-around">
        <div className="flex flex-row justify-between">
          <span className="font-family-poppins font-bold">Commendations</span>
          <div className="flex gap-1">
            <button className="cursor-pointer font-family-poppins font-semibold" onClick={() => state.decreaseCharDesc("commendations")}>-</button>
            {character.commendations}
            <button className="cursor-pointer font-family-poppins font-semibold" onClick={() => state.increaseCharDesc("commendations")}>+</button>
          </div>
        </div>
        <div className="flex flex-row justify-between">
          <span className="font-family-poppins font-bold">Demerits</span>
          <div className="flex gap-1">
            <button className="cursor-pointer font-family-poppins font-semibold" onClick={() => state.decreaseCharDesc("demerits")}>-</button>
            {character.demerits}
            <button className="cursor-pointer font-family-poppins font-semibold" onClick={() => state.increaseCharDesc("demerits")}>+</button>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-4 font-roboto mt-auto">
        <button className="size-auto p-2 border-2 border-text rounded-lg text-white bg-text cursor-pointer" onClick={() => state.viewCharacter()}>Character</button>
        <button className="size-auto p-2 border-2 border-text rounded-lg text-white bg-text cursor-pointer" onClick={() => state.viewTracks()}>Tracks</button>
        <button className="size-auto p-2 border-2 border-text rounded-lg text-white bg-text cursor-pointer" onClick={() => state.viewNotes()}>Notes</button>
      </div>
    </div>
  );
}
