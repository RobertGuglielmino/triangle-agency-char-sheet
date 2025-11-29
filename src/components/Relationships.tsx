import { useCharacter } from "../store/store";
import Relationship from "./Relationship";

export default function Relationships() {
    const state = useCharacter();

    return (<div className="flex flex-col gap-4 max-w-1/2">
        {state.character.tracks.relationships.map((relationship, i) => <Relationship relationship={relationship} index={i}/>)}
    </div>)
}