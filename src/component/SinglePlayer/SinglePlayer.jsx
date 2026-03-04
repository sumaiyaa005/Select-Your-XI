import React, { useState } from "react";
import userImg from "../../assets/user.png";
import flagImg from "../../assets/report.png";
import { toast } from "react-toastify";

const SinglePlayer = ({
  player,
  setAvailableBlance,
  availableBlance,
  setSelactedPlayers,
  selectedPlayers,
}) => {
  const {
    player_name,
    player_image,
    player_country,
    playing_role,
    rating,
    batting_style,
    bowling_style,
    price,
  } = player;

  const [isSelected, setIsSelected] = useState(false);

  // handel selected
  const handleSelected = (playerData) => {
    const playerPrice = parseInt(
      playerData.price.split("USD").join("").split(",").join(""),
    );

    if (availableBlance < playerPrice) {
      toast("not engough");
      return;
    }
    if (selectedPlayers.length === 6) {
      toast("already selected!!");
      return;
    }

    setIsSelected(true);
    setAvailableBlance(availableBlance - playerPrice);
    setSelactedPlayers([...selectedPlayers, playerData]);
  };

  return (
    <div>
      {/* card start */}
      <div className="card bg-base-100 shadow-sm p-4 mt-4">
        {/* image */}
        <figure>
          <img
            src={player_image}
            className="w-full h-[300px] object-cover"
            alt={player_name}
          />
        </figure>
        {/* title */}
        <div className="mt-4">
          <div className="flex">
            <img src={userImg} alt="user" />
            <h2 className="card-title ml-2">{player_name}</h2>
          </div>
          {/* country and role */}
          <div className="flex justify-between mt-4 border-b-1 border-gray-200 pb-2">
            <div className="flex items-center">
              <img className="h-[15px] w-[15px]" src={flagImg} alt="flag" />
              <span className="ml-1">{player_country}</span>
            </div>
            <button className="btn">{playing_role}</button>
          </div>
          {/* rating */}

          <div className="flex justify-between mt-4">
            <span className="font-bold">Rating</span>
            <span>{rating}</span>
          </div>
          {/* style */}
          <div className="flex justify-between mt-4">
            <span className="font-bold">{batting_style}</span>
            <span>{bowling_style}</span>
          </div>
          {/* price */}
          <div className="card-actions mt-4 flex justify-between items-center">
            <p>Price: {price}</p>
            <button
              disabled={isSelected}
              className="btn"
              onClick={() => {
                handleSelected(player);
              }}
            >
              {isSelected === true ? "selected" : "Choose Player"}
            </button>
          </div>
          {/* ///// */}
        </div>
      </div>
      {/* card end */}
    </div>
  );
};

export default SinglePlayer;
