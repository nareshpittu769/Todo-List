import {
  faCirclePlus,
  faEllipsis,
  faPerson,
  faSearch,
  faTable,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { NavLink } from "react-router-dom";
import './mobilenavbar.css'

const MobileNavbar = () => {
  return (
    <div>
      <ul className="flex gap-3 text-amber-100 text-sm">
        <NavLink to="/dashboard" className="dashboardlink">
          <li className="flex flex-col items-center justify-center px-1 py-2">
            <FontAwesomeIcon icon={faTable} />
            <span>Dashboard</span>
          </li>
        </NavLink>

        <NavLink to="/search" className="searchlink">
          <li className="flex flex-col items-center justify-center px-1 py-2">
            <FontAwesomeIcon icon={faSearch} />
            <span>Search</span>
          </li>
        </NavLink>

        <NavLink to="/lists/new" className="newlist">
          <li className="flex flex-col items-center justify-center px-1 py-2">
            <FontAwesomeIcon icon={faCirclePlus} />
            <span>New List</span>
          </li>
        </NavLink>

        <NavLink to="/profile" className="profile">
          <li className="flex flex-col items-center justify-center px-1 py-2">
            <FontAwesomeIcon icon={faPerson} />
            <span>Profile</span>
          </li>
        </NavLink>

        <NavLink to="/more" className="more">
          <li className="flex flex-col items-center justify-center px-1 py-2">
            <FontAwesomeIcon icon={faEllipsis} />
            <span>More</span>
          </li>
        </NavLink>
      </ul>
    </div>
  );
};

export default MobileNavbar;
