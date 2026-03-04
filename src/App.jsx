import { Suspense, useState } from "react";
import "./App.css";
import AvailabePlayer from "./component/AvailabePlayer/AvailabePlayer";
import Navbar from "./component/Navbar/Navbar";
import SelectedPlayers from "./component/SelectedPlayers/SelectedPlayers";
import Toggle from "./component/Toggle/Toggle";
import { ToastContainer } from "react-toastify";

const fetchPlayers = async () => {
  const res = await fetch("/players.json");
  return res.json();
};

const playersPromise = fetchPlayers();

function App() {
  // toggol
  const [toggle, setToggole] = useState(true);
  //money
  const [availableBlance, setAvailableBlance] = useState(60000000);
  // selected player
  const [selectedPlayers, setSelactedPlayers] = useState([]);
  //remove player
  const removePlayer = (removeP) => {
    // console.log(removeP);
    const filteredData = selectedPlayers.filter(
      (player) => player.player_name !== removeP.player_name,
    );
    // console.log(filteredData);
    setSelactedPlayers(filteredData);
    setAvailableBlance(
      availableBlance +
        parseInt(removeP.price.split("USD").join("").split(",").join("")),
    );
  };

  // console.log(selectedPlayers);
  return (
    <div className=" max-w-[1200px] mx-auto">
      <Navbar availableBlance={availableBlance}></Navbar>
      <Toggle
        setToggole={setToggole}
        toggle={toggle}
        selectedPlayers={selectedPlayers}
      ></Toggle>
      {toggle === true ? (
        <Suspense
          fallback={
            <span className="loading loading-spinner loading-xl"></span>
          }
        >
          <AvailabePlayer
            setAvailableBlance={setAvailableBlance}
            availableBlance={availableBlance}
            playersPromise={playersPromise}
            selectedPlayers={selectedPlayers}
            setSelactedPlayers={setSelactedPlayers}
          ></AvailabePlayer>
        </Suspense>
      ) : (
        <SelectedPlayers
          removePlayer={removePlayer}
          selectedPlayers={selectedPlayers}
        ></SelectedPlayers>
      )}

      <ToastContainer />
    </div>
  );
}

export default App;
