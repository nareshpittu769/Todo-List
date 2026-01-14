import {
  faBarsStaggered,
  faCircleCheck,
  faClock,
  faEdit,
  faEye,
  faList,
  faSearch,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
import "./dashboardcontainer.css";
import { DndContext,closestCorners, KeyboardSensor, PointerSensor, TouchSensor, useSensor, useSensors} from "@dnd-kit/core";
import { SortableContext,verticalListSortingStrategy } from "@dnd-kit/sortable";
import DashboardSortableItem from "./DashboardSortableItem";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";

const DashboardContainer = ({ title, count, items, setItems:setitems }) => {


  const completedList = items.map((item) => {
    const count = item.tasks.filter((itm) => itm.completed).length;

    return count;
  });

  const getItempos = id => items.findIndex(item => item.id === id)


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
      useSensor(KeyboardSensor,{
          coordinateGetter:sortableKeyboardCoordinates
      })
    )

  return (
    <div className="Dashboard-container">
      <div className="mycontainer flex flex-col justify-center items-center">
        <div className="md:wrapper bg-[rgb(31,41,55)] border border-gray-700 rounded- w-10/12 md:w-9/12">
          <div className="search-input flex items-center gap-4 flex-wrap justify-between  bg-gray-700 py-3 px-4 text-amber-50 ">
            <h2 className="font-bold capitalize">
              {title} ({count})
            </h2>
            <div className="flex items-center outline-neutral-400 rounded-sm outline-1 px-2">
              <label className="px-1 py-2">
                <FontAwesomeIcon icon={faSearch} />
              </label>
              <input
                type="text"
                placeholder="Search All Lists...."
                style={{ margin: "0px" }}
                className="border-1 border-t-0 border-b-0 focus:border-b-1 border-l-0 border-r-0 outline-none focus:border-b-blue-400"
              />
            </div>
          </div>
          <DndContext sensors={sensors} onDragEnd={handleDragEnd} collisionDetection={closestCorners}>
            <SortableContext items={items} strategy={verticalListSortingStrategy}>
              {items.map((item, index) => (
                <DashboardSortableItem  key={item.id} item={item} index={index} id={item.id} completedList={completedList} />
              ))}
            </SortableContext>
          </DndContext>
        </div>
      </div>
    </div>
  );
};

export default DashboardContainer;
