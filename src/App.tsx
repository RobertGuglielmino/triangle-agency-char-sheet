import { useState } from "react";
import "./App.css";
import Profile from "./components/Profile";
import Anomaly from "./components/Anomaly";
import Competency from "./components/Compotency";
import Reality from "./components/Reality";
import QualityAssurances from "./components/QualityAssurances";
import { TextPostProcessor } from "./components/TextPostProcessor";
import { useCharacter } from "./store/store";
import WorkLifeBalance from "./components/WorkLifeBalance";
import Relationships from "./components/Relationships";
import Requisitions from "./components/Requisitions";

function App() {
  const route = useCharacter().route;
  const showCharacter = route === "character";
  const showTracks = route === "tracks";

  return (
    <TextPostProcessor>
      <div className="flex flex-row gap-8 m-8 justify-between font-roboto text-text">
        <div className="w-1/2">
          <Profile />
        </div>
        {showCharacter && (
          <div className="flex flex-row grow gap-16">
            <Anomaly />
            <div className="flex flex-col grow gap-16">
              <Reality />
              <Competency />
            </div>
          </div>
        )}
        {showTracks && <div>
            <WorkLifeBalance />
            <Relationships />
            <Requisitions />
        </div>}
        <QualityAssurances />
        {/* <DataComponent
        maxBoxes={30}
      /> */}
      </div>
    </TextPostProcessor>
  );
}

export default App;
