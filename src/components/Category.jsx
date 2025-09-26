import { categoryLinks } from "../constants";

const Category = () => {
  return (
    <div className="w-full h-10 bg-[] masofa border-b-2 border-black mb-2.5">
      {categoryLinks.map((item) => (
        <button
        key={item.title}
        className="markazga taqalgan w-[6%] rounded-[5px] text-white h-[80%]
        bg-gray-800 p-2 barmoqcha 
        active:bg-gradient-to-t from-slate-300 to-indigo-600 "
        >
          {item.title}  
          <item.icon />
        </button>
      ))}
    </div>
  );
};

export default Category;
