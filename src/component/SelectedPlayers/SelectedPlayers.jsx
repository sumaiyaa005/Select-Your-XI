import React from "react";
import SelectedSinglePlayer from "../SelectedSinglePlayer/SelectedSinglePlayer";

const SelectedPlayers = ({ selectedPlayers,removePlayer }) => {
  // console.log(selectedPlayers);
  return (
    <div>
      {selectedPlayers.map((selectedPlayer) => (
        <SelectedSinglePlayer
          selectedPlayer={selectedPlayer} removePlayer={removePlayer}
        ></SelectedSinglePlayer>
      ))}
    </div>
  );
};

export default SelectedPlayers;
