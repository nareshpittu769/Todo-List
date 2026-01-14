import React from "react";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBarsStaggered, faTrash } from "@fortawesome/free-solid-svg-icons";

const Item = ({ id, title }) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });
  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
    touchAction: "none", // must for mobie drag and drop
  };

  return (
    <div
      className="task flex gap-3 items-center px-4 py-1 hover:bg-gray-400 border border-b-gray-500"
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={style}
    >
      <span className="md:text-[#1F2937] text-gray-600 cursor-grabbing px-1 py-1"><FontAwesomeIcon icon={faBarsStaggered}  /></span>
      <input type="checkbox" className="checkbox size-4 text-amber-500" style={{margin:'0px'}} />
      <span className="text-amber-50">{title}</span>
      <span className="ml-auto text-[#1F2937] hover:text-red-500 cursor-pointer"><FontAwesomeIcon icon={faTrash}/></span>
    </div>
  );
};

export default Item;
