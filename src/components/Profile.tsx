import { useCharacter } from "../store/store";

export default function Profile() {
  const state = useCharacter();
  const character = state.character;
  const headers = ["Name", "Pronouns", "Coffee", "Appearance", "Manifestation"];
  const info = [
    character.name,
    character.pronouns,
    character.coffee,
    character.appearance,
    character.manifestation,
  ];

  return (
    <div className="flex flex-col w-full justify-between items-center">
      <image></image>
      <div className="flex flex-row justify-evenly">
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

      <div className="font-family-poppins font-bold text-lg">
          <div className="flex flew-row justify-between text-xl">
            ANOMALY: <span className="text-anomaly">{character.anomaly}</span>
          </div>
          <div className="flex flew-row justify-between text-xl">
            REALITY: <span className="text-reality">{character.reality}</span>
          </div>
          <div className="flex flew-row justify-between text-xl ">
            COMPOTENCY: <span className="text-compotency">{character.competency}</span>
          </div>
      </div>

      <div className="w-full flex-col justify-around">
        <div className="flex flex-row justify-between">
          <span className="font-family-poppins font-bold">Lifestyle</span>
          {character.lifestyle}
        </div>
        <div className="flex flex-row justify-between">
          <span className="font-family-poppins font-bold">Commendations</span>
          {character.commendations}
        </div>
        <div className="flex flex-row justify-between">
          <span className="font-family-poppins font-bold">Demerits</span>
          {character.demerits}
        </div>
      </div>

      <div className="flex">
        <button className="size-20 bg-blue-200 cursor-pointer" onClick={() => state.viewCharacter()}/>
        <button className="size-20 bg-blue-200 cursor-pointer" onClick={() => state.viewTracks()}/>
      </div>
    </div>
  );
}
