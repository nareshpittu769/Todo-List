import {
  faAngleDown,
  faArrowDown,
  faCalendar,
  faCircleCheck,
  faClock,
  faEdit,
  faEllipsis,
  faList,
  faSearch,
  faTrash,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  closestCorners,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import DraggableListItems from "./DraggableListItems";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import DatePicker from "../../../components/ui/datepicker/DatePicker";

export const ListItemEdit = () => {
  const [click, setClick] = useState({
    sort: false,
    action: false,
  });

  const [items, setitems] = useState([
    { id: 1562, name: "hello hii" },
    { id: 156222, name: "hello namaste" },
    { id: 1232562, name: "hello how r u" },
    { id: 1112562, name: "hello bye" },
  ]);
  const [dueDate, setDueDate] = useState(null);
  const [dueDateClick, setDueDateClick] = useState(false);

  const handleClick = (clickedOn) => {
    console.log(clickedOn);
    if (clickedOn === "sort") {
      setClick((prev) => ({
        ...prev,
        sort: !click.sort,
        action: false,
      }));
    } else {
      setClick((prev) => ({
        ...prev,
        action: !click.action,
        sort: false,
      }));
    }
  };

  const getItempos = (id) => items.findIndex((item) => item.id === id);

  const handleDragEnd = (e) => {
    const { active, over } = e;
    if (active.id === over.id) return;

    setitems((items) => {
      const originalPos = getItempos(active.id);
      const newPos = getItempos(over.id);

      return arrayMove(items, originalPos, newPos);
    });
  };

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(TouchSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  return (
    <>
      <div className=" justify-between w-full flex px-2 py-5  flex-col gap-10 md:flex-row relative">
        <div className="item-data">
          <h1 className="bg-linear-to-bl from-violet-500 to-fuchsia-500 bg-clip-text font-bold text-transparent text-2xl">
            Item name
          </h1>
          <p className="text-amber-50"> Item description</p>
          <div className="item-tags flex flex-wrap mt-2 gap-2">
            <span className="bg-blue-300 rounded-xl px-2 py-1 text-sm">
              <FontAwesomeIcon icon={faList} /> 2 total
            </span>
            <span className="bg-green-200 rounded-xl px-2 py-1 text-sm">
              <FontAwesomeIcon icon={faCircleCheck} /> 2 done
            </span>
            <span className="bg-fuchsia-200 rounded-xl px-2 py-1 text-sm">
              <FontAwesomeIcon icon={faClock} /> 2 pending
            </span>
          </div>
        </div>
        <div className="item-opctions flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2 border border-gray-400 rounded-xl justify-center px-2 py-2">
            <label className="text-gray-300">
              <FontAwesomeIcon icon={faSearch} />
            </label>
            <input
              type="text"
              style={{ marginTop: "0px", marginBottom: "0px" }}
              className="inline-block rounded-xs md:px-2 md:py-1 text-gray-300 text-sm outline-0 focus:outline-cyan-200  w-16 focus:w-32 transition-w duration-700 ease-in-out"
              placeholder="Filter...."
              onClick={() =>
                setClick({
                  action: false,
                  sort: false,
                })
              }
            />
          </div>

          <div className="sort relative">
            <button
              className="flex cursor-pointer items-center gap-2 border text-gray-300 border-gray-400 rounded-xl justify-center px-2 py-2 text-sm"
              onClick={() => handleClick("sort")}
            >
              Sort: Default
              <FontAwesomeIcon icon={faAngleDown} />
            </button>

            {click?.sort && (
              <div className="dropdown flex flex-col md:absolute right-2 md:right-3 rounded-md md:top-12 bg-[#263345] py-2 w-full border border-gray-500">
                <button className="py-3 hover:bg-fuchsia-50 text-cyan-700 cursor-pointer">
                  <FontAwesomeIcon icon={faEdit} /> Edit List
                </button>
              </div>
            )}
          </div>

          <div className="actions relative">
            <button
              className="flex cursor-pointer items-center text-sm gap-2 border text-gray-300 border-gray-400 rounded-xl justify-center px-2 py-2"
              onClick={() => handleClick("action")}
            >
              <FontAwesomeIcon icon={faEllipsis} />
              Actions
              <FontAwesomeIcon icon={faAngleDown} />
            </button>
            {click?.action && (
              <div className="dropdown border border-gray-500 flex flex-col md:absolute right-2 md:right-3 rounded-md md:top-12 bg-[#263345] py-2 w-full">
                <button className="py-3 hover:bg-fuchsia-50 text-cyan-700 cursor-pointer">
                  <FontAwesomeIcon icon={faEdit} /> Edit List
                </button>
                <button className="py-3  hover:bg-fuchsia-50 text-red-700 cursor-pointer">
                  <FontAwesomeIcon icon={faTrash} /> Delete List
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="input-div mt-4 px-2">
        <div className="flex gap-2 flex-wrap items-center px-2 py-2">
          <input
            style={{ margin: "0px" }}
            type="text"
            placeholder="Add new task...."
            className="flex-2/3 text-gray-300 block p-2 border outline-1 focus:outline-sky-400 border-gray-400 rounded-md"
          />
          <button className="px-1 py-1 md:px-3 ml-auto rounded-md md:py-2 cursor-pointer text-sm bg-amber-200 hover:bg-amber-100 md:rounded-xl block">
            Add
          </button>
        </div>
        <div className="date-input relative px-2">
          {dueDateClick ? (
            <div className="text-xs flex gap-2 items-center">
              <span>
                <DatePicker onchange={setDueDate} />
              </span>{" "}
              <span
                className="px-2 mb-3  rounded-2xl bg-gray-700 cursor-pointer"
                onClick={() => setDueDateClick(!dueDateClick)}
              >
                <FontAwesomeIcon icon={faXmark} />
              </span>
            </div>
          ) : (
            <button className="text-xs text-gray-200 hover:text-fuchsia-300 cursor-pointer" onClick={() => setDueDateClick(!dueDateClick)}>
              <FontAwesomeIcon icon={faCalendar}/> Due Date
            </button>
          )}
        </div>
      </div>

      <hr className="h-[2px] bg-amber-50 my-4" />

      <div className="listView">
        <DndContext
          sensors={sensors}
          onDragEnd={handleDragEnd}
          collisionDetection={closestCorners}
        >
          <DraggableListItems items={items} />
        </DndContext>
      </div>
    </>
  );
};
