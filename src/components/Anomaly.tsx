import { useCharacter } from "../store/store";
import anomalies from "../models/anomalies.json";

export default function Anomaly() {
  const anomaly = useCharacter().character.anomaly;

  const abilities = anomalies.filter((anom) => anom.name === anomaly)[0].abilities;

  return (
    <div className="flex flex-col items-start max-w-1/2 gap-4 text-sm text-left">
      <div>
        <div className="grid grid-cols-3 gap-4 font-family-poppins font-bold text-2xl text-anomaly">
          {abilities.abilityName.map(name => <div className="col-span-1">{name.toUpperCase()}</div>)}
        </div>
        <div className="grid grid-cols-3 gap-4 text-md">{abilities.description.map(description => <div>{description}</div>)}</div>
      </div>

      <div className="grid grid-cols-3 gap-4 text-md">
        {abilities.success1.map(success1 => <div>
          <span className="font-bold">On a success,</span>
          {success1}
        </div>)}
      </div>
      <div className="grid grid-cols-3 gap-4 text-md">
        {abilities.successHeader2.map(successHeader2 => <div className="font-bold">
          {successHeader2},
        </div>)}
        {abilities.success1.map(success2 => <div>
          {success2}
        </div>)}
      </div>
      <div className="grid grid-cols-3 gap-4 text-md">

        {abilities.failure.map(failure => <div>
          <span className="font-bold">On a failure, </span>
          {failure}
        </div>)}
      </div>
    </div>
  );
}
