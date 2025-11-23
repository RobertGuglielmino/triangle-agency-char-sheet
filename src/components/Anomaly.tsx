import { useCharacter } from "../store/store";
import anomalies from "../models/anomalies.json";

export default function Anomaly() {
  const anomaly = useCharacter().character.anomaly;

  const chosenAnomaly = anomalies.filter((anom) => anom.name === anomaly)[0];

  return (
    <div className="grid grid-rows-4 grid-flow-col items-start gap-4 text-sm text-left">
      {chosenAnomaly.abilities.map((ability) => {
        return (
          <>
            <div>
              <div className="font-family-poppins font-bold text-2xl text-anomaly">
                {ability.abilityName}
              </div>
              <div className="text-md">{ability.description}</div>
            </div>
            <div>
              <span className="font-bold">On a success</span>
              {ability.success1}
            </div>
            <div>
              <span className="font-bold">{ability.successHeader2}</span>
              {ability.success2}
            </div>
            <div>
              <span className="font-bold">On a failure</span>
              {ability.failure}
            </div>
          </>
        );
      })}
    </div>
  );
}
