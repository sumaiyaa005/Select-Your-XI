import React from "react";

const SelectedSinglePlayer = ({ selectedPlayer, removePlayer }) => {
  //   console.log(selectedPlayer);

  const { player_name, player_image, batting_style, playing_role } =
    selectedPlayer;
  // lifting staets up
  const handleRemove = () => {
    removePlayer(selectedPlayer);
  };

  return (
    <div>
      <div class="flex flex-col justify-center items-start p-6 gap-4 w-full max-w-[1320px] h-[128px] border border-black/10 rounded-2xl bg-base-100 mb-4 shadow-sm hover:shadow-md transition-shadow mt-5">
        <div class="flex flex-row items-center p-0 gap-6 w-full h-20">
          <div class="w-20 h-20 bg-gray-200 rounded-2xl flex-none overflow-hidden border border-gray-100">
            <img src={player_image} alt="" class="w-full h-full object-cover" />
          </div>

          <div class="flex flex-col items-start p-0 gap-3 flex-grow">
            <div>
              <h2 class="font-['Sora'] font-semibold text-2xl leading-[30px] text-[#131313]">
                {player_name}
              </h2>
            </div>

            <div class="flex items-center gap-2">
              <span class="font-['Sora'] font-normal text-base leading-5 text-black/60">
                {playing_role}
              </span>
              <div class="badge badge-outline border-black/20 text-xs opacity-70">
                {batting_style}
              </div>
            </div>
          </div>

          <div class="flex-none">
            <img
              src="https://i.ibb.co.com/vxckXR3p/delete.png"
              onClick={handleRemove}
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectedSinglePlayer;
