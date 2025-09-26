import React from "react";
import SearchBar from "./SearchBar";
import { FaBell, FaPlus, FaRing, FaYoutube } from "react-icons/fa";
import Logo from "../assets/icons8-youtube-480.png";
import Profile from "../assets/profile.jpg";

const Navbar = () => {
  return (
    <div className="w-full h-14 bg-[#0f0f0f] flex items-center justify-between">
      <div className="w-[13%] h-full flex items-center justify-evenly">
        <img
          src={Logo}
          alt="Xatolik yuz berdi"
          className="w-[60px] barmoqcha"
        />
        <h1 className="text-white text-[25px] font-bold barmoqcha">YouTube</h1>
      </div>

      <SearchBar />

      <div className="w-[18%] h-full  flex items-center justify-evenly">
        <button className="text-white font-bold text-[20px] bg-[#262626] w-[40%] h-[40px] flex items-center justify-evenly rounded-[20px] barmoqcha">
          <FaPlus />
          Yaratish
        </button>

        <button
          className="w-10 h-10 bg-[#262626] text-white markazga rounded-3xl 
        barmoqcha active:bg-gradient-to-b from-[#000000] to-[#ffffff]"
        >
          <FaBell />
        </button>
        <div className="w-10 h-10 rounded-3xl overflow-hidden barmoqcha">
          <img src={Profile} alt="Xatolik mavjud" className="w-full" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
