import React from "react";
import { ListItemEdit } from "../components/ListItemEdit";

const AllLists = () => {
  return (
    <>
      <div className="createList-container">
        <div className="mycontainer flex flex-col justify-center items-center">
          <div className="wrapper bg-[#1F2937] border border-gray-500 rounded-2xl w-10/12 md:w-8/12">
            <ListItemEdit />
          </div>
        </div>
      </div>
    </>
  );
};

export default AllLists;
