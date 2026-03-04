import React, { use } from "react";
import SinglePlayer from "../SinglePlayer/SinglePlayer";
const AvailabePlayer = ({
  playersPromise,
  setAvailableBlance,
  availableBlance,
  selectedPlayers,
  setSelactedPlayers,
}) => {
  const playerData = use(playersPromise);
  console.log(playerData);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {playerData.map((player) => (
        <SinglePlayer
          key={player.id}
          setSelactedPlayers={setSelactedPlayers}
          selectedPlayers={selectedPlayers}
          setAvailableBlance={setAvailableBlance}
          availableBlance={availableBlance}
          player={player}
        ></SinglePlayer>
      ))}
    </div>
  );
};

export default AvailabePlayer;
