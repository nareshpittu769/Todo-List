import React from "react";
import CreateListForm from "../components/CreateListForm";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faBackspace } from "@fortawesome/free-solid-svg-icons";

const CreateListt = () => {
  return (
    <div className="createList-container">
      <div className="mycontainer flex flex-col justify-center items-center">
        <div className="wrapper bg-[#1F2937] border border-gray-500 rounded-2xl w-10/12 md:w-6/12">
          <CreateListForm />
        </div>

        <div className="mt-8">
          <NavLink to="/">
            <button className="px-8 py-3 bg-amber-200 rounded-2xl hover:bg-amber-100 cursor-pointer">
              <FontAwesomeIcon icon={faArrowLeft}/> Back to home
            </button>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default CreateListt;
