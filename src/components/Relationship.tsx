import { useCharacter, type Relationship } from "../store/store";
import { CheckboxTracker } from "./CheckboxTracker";

interface RelationshipProps {
    relationship: Relationship;
    index: number;
}

export default function Relationship({ relationship, index }: RelationshipProps) {
    const state = useCharacter();

    return (<div className="flex flex-col gap-4 border-2 rounded-lg border-reality bg-yellow-50 text-text p-2 h-auto">
        <div className="flex flex-row gap-4 w-full">
            <div className="flex flex-col">
                <div>
                    Name
                </div>
                {state.character.tracks.relationships[index].relationshipName}
            </div>
            <div className="flex flex-col text-right">
                <div className="">
                    Player
                </div>
                {state.character.tracks.relationships[index].relationshipPlayer}
            </div>
        </div>
        <CheckboxTracker numBoxes={9} value={relationship.value} increase={() => state.incrementRelationship(index)} decrease={() => state.decrementRelationship(index)} />
    </div>)
}