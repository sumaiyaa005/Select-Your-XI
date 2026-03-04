import React from "react";

const Toggle = ({ setToggole, toggle, selectedPlayers }) => {
  return (
    <div>
      <div className=" flex justify-between items-center ">
        <div>
          <h2 className="font-bold text-2xl">
            {toggle === true
              ? "Available Players"
              : `Selected Player(${selectedPlayers.length}/6)`}
          </h2>
        </div>
        <div className="font-bold">
          <button
            onClick={() => setToggole(true)}
            className={`py-3 px-4 border border-gray-400 rounded-l-2xl border-r-0 ${
              toggle === true ? "bg-[#E7FE29]" : ""
            }`}
          >
            Available
          </button>
          <button
            onClick={() => setToggole(false)}
            className={`py-3 px-4 border border-gray-400 rounded-r-2xl border-l-0 ${
              toggle === false ? "bg-[#E7FE29]" : ""
            }`}
          >
            Selected <span>({selectedPlayers.length})</span>
          </button>{" "}
        </div>
      </div>
    </div>
  );
};

export default Toggle;
