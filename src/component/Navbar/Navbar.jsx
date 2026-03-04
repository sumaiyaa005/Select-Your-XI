import React from "react";
import navImg from "../../assets/logo.png";
import dollarImg from "../../assets/dollar.png";

const Navbar = ({ availableBlance }) => {
  return (
    <div>
      <div className="navbar ">
        <div className="flex-1">
          <a className=" text-xl">
            <img className="w-[60px] h-[60px]" src={navImg} alt="logo" />
          </a>
        </div>
        <div className="flex item center">
          <span className="mr-1">{availableBlance}</span>
          <span className="mr-1">Coin</span>
          <img src={dollarImg} alt="coin" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
