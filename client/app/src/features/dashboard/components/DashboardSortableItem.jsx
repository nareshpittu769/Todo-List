import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBarsStaggered,
  faCircleCheck,
  faClock,
  faEdit,
  faEye,
  faList,
  faSearch,
} from "@fortawesome/free-solid-svg-icons";

const DashboardSortableItem = ({ item, id, completedList, index }) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });
  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
    touchAction: "none", // must for mobie drag and drop
  };

  return (
    <div
      className="flex items-center flex-wrap gap-4  my-4 px-3 py-3 hover:bg-gray-600"
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={style}
    >
      <div className="flex items-start gap-3">
        <span className="cursor-grab">
          <FontAwesomeIcon icon={faBarsStaggered} />
        </span>
        <div className="data">
          <h2 className="text-xl text-amber-50 mb-3 hover:text-sky-600">
            {item.title}
          </h2>
          <div className="tags flex gap-2">
            <span className="bg-blue-300 rounded-xl px-2 py-1 text-sm">
              <FontAwesomeIcon icon={faList} /> {item.tasks?.length} total
            </span>
            <span className="bg-green-200 rounded-xl px-2 py-1 text-sm">
              <FontAwesomeIcon icon={faCircleCheck} /> {completedList[index]}{" "}
              done
            </span>
            <span className="bg-fuchsia-200 rounded-xl px-2 py-1 text-sm">
              <FontAwesomeIcon icon={faClock} />{" "}
              {item.tasks?.length - completedList[index]} pending
            </span>
          </div>
        </div>
      </div>
      <div className="actions flex items-center gap-4  text-amber-50 ml-auto pr-4">
        <button className="cursor-pointer hover:text-blue-600">
          <FontAwesomeIcon icon={faEye} />
        </button>
        <button className="cursor-pointer hover:text-fuchsia-600">
          <FontAwesomeIcon icon={faEdit} />
        </button>
      </div>
    </div>
  );
};

export default DashboardSortableItem;
