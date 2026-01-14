import React, { useState } from "react";
import "./Navbar.css";
import Logo from "../../../assets/listxLogo.png";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faArrowLeftLong,
  faArrowRightToBracket,
  faBars,
  faBell,
  faBlog,
  faCircleQuestion,
  faCircleUser,
  faDashboard,
  faGrip,
  faPlus,
  faSearch,
  faSignIn,
  faSignOut,
  faUserPlus,
} from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "../../../features/auth/hooks/useAuth";
import { toast } from "react-toastify";

const Navbar = () => {
  const [openMobileMenu, setOpenMobileMenu] = useState(false);
  const navigate = useNavigate();

  const handleOpenMobileMenu = () => {
    setOpenMobileMenu(!openMobileMenu);
  };

  const { user, logout } = useAuth();

  const handleLogout = async () => {
    const result = await logout();

    if (result.success) {
      toast.success("Logout Successfull!", {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });
      navigate("/login");
    } else {
      toast.error(error.response?.data?.message || error.message, {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });
    }
  };

  return (
    <>
      <div className="navbar">
        <div className="mycontainer relative flex justify-center items-center">
          <div className="nav-container wrapper pl-5 pr-5 py-2 fixed top-5 w-11/12 items-center justify-between z-50 flex bg-slate-700 border-none rounded-3xl left-1/2 -translate-x-1/2 bg-slate-900/30 backdrop-blur-xl shadow-lg  ">
            <div className="logo-div">
              {user ? (
                <Link to="/dashboard">
                  <img
                    src={Logo}
                    alt="ListX"
                    className="app-logo select-none"
                  />
                </Link>
              ) : (
                <Link to="/">
                  <img
                    src={Logo}
                    alt="ListX"
                    className="app-logo select-none"
                  />
                </Link>
              )}
            </div>

            <div className="hamburger flex justify-between items-center gap-3 md:gap-6 md:hidden">
              {user ? (
                <Link to="/lists/new">
                  <FontAwesomeIcon
                    icon={faPlus}
                    className="bg-linear-65 from-purple-400 to-pink-400 p-1 md:m-2 rounded-md"
                  />
                </Link>
              ) : (
                <Link to="/signup">
                  <FontAwesomeIcon
                    icon={faUserPlus}
                    className="bg-linear-65 from-purple-400 to-pink-400 p-1 md:p-2 rounded-md"
                  />
                </Link>
              )}
              <FontAwesomeIcon
                icon={faBars}
                onClick={handleOpenMobileMenu}
                className="text-cyan-50 bars text-xl md:text-2xl cursor-pointer"
              />
            </div>

            <div
              className={`mobile-side-opctions text-cyan-50 fixed top-15 w-52 rounded-2xl md:rounded-none md:w-auto md:top-22 right-4 md:right-12 bg-gray-800 md:bg-transparent border border-gray-600 ${
                openMobileMenu
                  ? "opacity-100 scale-100"
                  : " opacity-0 scale-100 pointer-events-none"
              } z-30 md:static md:border-none md:opacity-100 md:scale-100 md:pointer-events-auto md:flex-col`}
            >
              <ul className="flex flex-col justify-between items-start [&>*]:hover:bg-slate-600 [&>*]:w-full [&>*]:px-5 [&>*]:py-2 [&>*]:md:hover:bg-transparent md:flex-row md:justify-end [&>*]:md:w-auto [&>*]:md:shadow-2xl [&>*]:md:px-1 md:gap-3 [&>*]:md:py-1 my-3">
                <Link to="/blog">
                  <li className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faBlog} />
                    <span>Blog</span>
                  </li>
                </Link>
                <Link to="/new-update">
                  <li className="flex items-center gap-1 ">
                    <FontAwesomeIcon icon={faBell} />
                    <span>Updates</span>
                  </li>
                </Link>
                <Link to="/faq">
                  <li className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faCircleQuestion} />
                    <span>FAQ</span>
                  </li>
                </Link>
                {user ? (
                  <li
                    className="flex items-center gap-1 cursor-pointer"
                    onClick={handleLogout}
                  >
                    <FontAwesomeIcon icon={faSignOut} />
                    <span>logOut</span>
                  </li>
                ) : (
                  <Link to="/signup">
                    <li className="flex items-center gap-1">
                      <FontAwesomeIcon icon={faSignIn} />
                      <span>SignUp</span>
                    </li>
                  </Link>
                )}
              </ul>

              <div className="auth hidden md:flex justify-end">
                {user ? (
                  <div className="md:flex md:gap-3">
                    <NavLink
                      to="/dashboard"
                      className="dashboardbtn btn bg-[#1F2937]"
                    >
                      <FontAwesomeIcon icon={faGrip} className="mr-1" />
                      Dashboard
                    </NavLink>

                    <NavLink
                      to="/search"
                      className="searchbtn btn bg-[#1F2937]"
                    >
                      <FontAwesomeIcon icon={faSearch} className="mr-1" />
                      Search
                    </NavLink>

                    <NavLink
                      to="/profile"
                      className="profilebtn btn bg-[#1F2937]"
                    >
                      <FontAwesomeIcon icon={faCircleUser} className="mr-1" />
                      Profile
                    </NavLink>

                    <NavLink
                      to="/lists/new"
                      className="logoutbtn btn bg-linear-to-r from-cyan-500 to-blue-500  hover:from-sky-500 hover:to-indigo-500"
                    >
                      <FontAwesomeIcon icon={faPlus} className="mr-1" />
                      New List
                    </NavLink>
                  </div>
                ) : (
                  <div className="hidden md:flex md:gap-8">
                    <NavLink to="/signup" className="signupbtn btn">
                      <FontAwesomeIcon icon={faUserPlus} className="mr-1" />
                      signUp
                    </NavLink>
                    <NavLink to="/login" className="loginbtn btn">
                      <FontAwesomeIcon icon={faArrowRightToBracket} /> logIn
                    </NavLink>
                  </div>
                )}
              </div>
            </div>
            {/* <div className="list hidden">
              <ul className="flex gap-3">
                <Link>
                  <li>Blog</li>
                </Link>
                <li>What's New</li>
              </ul>
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
