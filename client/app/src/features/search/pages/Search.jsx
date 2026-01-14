import React from "react";
import ResultItems from "../components/ResultItems";

const Search = () => {
  return (
    <div className="mycontainer text-amber-50">
      <div className="wrapper">
        <div className="searchInput flex flex-col py-3">
          <h1 className="text-xl font-bold text-center md:text-start px-1 py-2">Search Across All Lists</h1>
          <div className="flex py-4 gap-3 justify-center md:justify-end">
            <input type="text" className="px-2 m-0 py-2 md:w-6/12 focus:outline-2 outline-0 outline-gray-500 text-amber-50 border-gray-400 border rounded-md" placeholder="search here..." style={{margin:'0px'}} />
            <button className="px-2 py-2 bg-blue-500 rounded-sm ">Search</button>
          </div>
        </div>

        <div>
          <ResultItems/>
        </div>
      </div>
    </div>
  );
};

export default Search;
