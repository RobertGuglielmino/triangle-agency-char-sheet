import { useCharacter, type Relationship } from "../store/store";
import { CheckboxTracker } from "./CheckboxTracker";

interface RelationshipProps {
  relationship: Relationship;
  index: number;
}

export default function Relationship({
  relationship,
  index,
}: RelationshipProps) {
  const state = useCharacter();

  return (
    <div className="flex flex-col gap-4 border-2 rounded-lg items-center border-reality bg-yellow-50 text-text p-2 h-auto w-fit">
      <div className="flex flex-row gap-4">
        <div className="flex flex-col">
          <div className=" italic">Name</div>
          <input
            value={state.character.tracks.relationships[index].relationshipName}
            onChange={(e) => state.setRelationshipName(e.target.value, index)}
            className="text-left w-40 border-b"
          />
        </div>

        <div className="w-0.5 bg-reality"></div>

        <div className="flex flex-col text-right">
          <div className=" italic">Player</div>
          
          <input
            value={state.character.tracks.relationships[index].relationshipPlayer}
            onChange={(e) => state.setRelationshipPlayer(e.target.value, index)}
            className="text-right w-40 border-b"
          />
        </div>
      </div>
        {/* <div className="w-full flex flex-col">
          <textarea
            placeholder={"Description"}
            value={state.character.tracks.relationships[index].relationshipPlayer}
            onChange={(e) => state.setRelationshipPlayer(e.target.value, index)}
            className="text-right w-40"
          />
        </div> */}
      <CheckboxTracker
        numBoxes={9}
        value={relationship.value}
        increase={() => state.incrementRelationship(index)}
        decrease={() => state.decrementRelationship(index)}
      />
    </div>
  );
}
