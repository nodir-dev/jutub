import { FiSearch } from "react-icons/fi";

const SearchBar = () => {
  return (
    <div className="w-[524px] h-[40px] border-2 border-[#303030] flex items-center  rounded-3xl cursor-pointer">
      <input
        type="text"
        placeholder="Qidiruv..."
        className="w-[85%] h-full p-3  text-[#ffffff] cursor-pointer outline-none"
      />
      <button className="w-[15%] h-full border-l-2 border-[#303030] flex items-center justify-center text-[25px] text-white cursor-pointer">
        <FiSearch />
      </button>
    </div>
  );
};

export default SearchBar;
