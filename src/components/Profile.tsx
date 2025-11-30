import { useCharacter } from "../store/store";
import compotencies from "../models/competencies.json";
import realities from "../models/realities.json";
import anomalies from "../models/anomalies.json"
import AvatarUploader from "./AvatarUploader";

export default function Profile() {
  const state = useCharacter();
  const character = state.character;
  const headers = ["Name", "Pronouns", "Coffee", "Appearance", "Manifestation", "Lifestyle"];
  const info = [
    {"value": character.name, "onChange": (input: string) => state.setName(input)},
    {"value": character.pronouns, "onChange": (input: string) => state.setPronouns(input)},
    {"value": character.coffee, "onChange": (input: string) => state.setCoffee(input)},
    {"value": character.appearance, "onChange": (input: string) => state.setAppearance(input)},
    {"value": character.manifestation, "onChange": (input: string) => state.setManifestation(input)},
    {"value": character.lifestyle, "onChange": (input: string) => state.setLifestyle(input)},
  ];

  return (
    <div className="flex flex-col w-full text-xl h-full gap-8">
      <AvatarUploader />
      <div className="flex flex-row justify-between">
        <div className="flex flex-col justify-evenly font-family-poppins font-bold">
          {headers.map((header) => (
            <div>{header}</div>
          ))}
        </div>
        <div className="flex flex-col justify-evenly text-center">
          {info.map((i, index) => (
            <input placeholder={`${headers[index].toLowerCase()}`} className="text-right border-b border-gray-200" type="text" value={i.value} onChange={(e) => i.onChange(e.target.value)}></input>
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
          COMPETENCY: <select className="text-competency text-right" value={character.competency} onChange={(e) => state.setCompetency(e.target.value)}>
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

      <div className="flex justify-center gap-4 mt-auto">
        <button className="size-auto p-2 border-2 border-text rounded-lg text-white bg-text cursor-pointer" onClick={() => state.viewCharacter()}>Character</button>
        <button className="size-auto p-2 border-2 border-text rounded-lg text-white bg-text cursor-pointer" onClick={() => state.viewTracks()}>Tracks</button>
        <button className="size-auto p-2 border-2 border-text rounded-lg text-white bg-text cursor-pointer" onClick={() => state.viewNotes()}>Notes</button>
      </div>
    </div>
  );
}
