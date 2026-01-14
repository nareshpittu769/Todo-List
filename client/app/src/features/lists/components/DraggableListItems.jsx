import React from "react";
import { SortableContext,verticalListSortingStrategy } from "@dnd-kit/sortable";
import Item from "./Item";

const DraggableListItems = ({ items }) => {
  return (
    <div className="DragableItems pb-5">
      <SortableContext items={items} strategy={verticalListSortingStrategy}>
        {items.map((item) => (
          <Item id={item.id} title={item.name} key={item.id}/>
        ))}
      </SortableContext>
    </div>
  );
};

export default DraggableListItems;
