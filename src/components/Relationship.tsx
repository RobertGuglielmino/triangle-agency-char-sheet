import { useCharacter } from "../store/store";

export default function Relationship() {
    const competency = useCharacter().character.competency;

    return (<div className="grid grid-cols-9 grid-rows-1">
        1-9
    </div>)
}