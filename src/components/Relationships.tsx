import { useCharacter } from "../store/store";
import Relationship from "./Relationship";

export default function Relationships() {
    const state = useCharacter();

    return (<div className="flex flex-col gap-4 w-fit">
        <div className="font-family-poppins font-bold text-2xl">
        Relationships
        </div>
        {state.character.tracks.relationships.map((relationship, i) => <Relationship relationship={relationship} index={i}/>)}
    </div>)
}