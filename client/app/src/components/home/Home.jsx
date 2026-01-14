import React from "react";
import "./home.css";
import Logo from "../../assets/listxLogo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAnchorCircleCheck,
  faBolt,
  faCalendar,
  faCheck,
  faCircleCheck,
  faClock,
  faEnvelope,
  faGear,
  faMobile,
  faPlus,
  faUserGroup,
  faVoicemail,
} from "@fortawesome/free-solid-svg-icons";
import { NavLink } from "react-router-dom";

const Home = () => {
  return (
    <>
      <div className="home">
        <div className="mycontainer">
          <div className="contentwrapper">
            <header className="herosection text-amber-50">
              <div className="flex justify-center">
                <img src={Logo} alt="Logo" className="w-6/12" />
              </div>
              <q className="px-6 py-3 inset-shadow-sm inset-shadow-indigo-500 from-pink-500 to-purple-500 bg-indigo-950 text-white text-lg font-medium shadow-2xl shadow-pink-500/50 flex justify-center rounded-2xl mb-5">
                <span className="text-red-400 mr-1">Organize </span>today.{" "}
                <span className="text-red-400 mr-1 ml-1">Achieve</span> tomorrow
              </q>

              <p className="text-center text-shadow-lg/30 ">
                A simple, powerful app to manage your tasks, track your goals,
                and stay productive every day.
              </p>
            </header>

            <div className="mainsection mt-20 bg-[#1F2937] rounded-xl py-8 shadow-2xl">
              <h2 className="text-center capitalize py-6 px-5 text-sky-500 font-bold text-2xl ">
                Your Simplest Todo List Solution
              </h2>

              <div className="features flex flex-wrap justify-center px-4 gap-4">
                <span className="bg-blue-600 text-amber-50 py-1 px-2 rounded-2xl">
                  <FontAwesomeIcon icon={faCircleCheck} /> Completely Free
                </span>
                <span className="bg-blue-600 text-amber-50 py-1 px-2 rounded-2xl">
                  <FontAwesomeIcon icon={faCircleCheck} /> No Registration
                  Required
                </span>
                <span className="bg-red-600 text-amber-50 py-1 px-2 rounded-2xl">
                  <FontAwesomeIcon icon={faMobile} /> Works on All Devices
                </span>
                <span className="bg-purple-600 text-amber-50 py-1 px-2 rounded-2xl">
                  <FontAwesomeIcon icon={faUserGroup} /> Partner Tracking
                </span>
                <span className="bg-yellow-600 text-amber-50 py-1 px-2 rounded-2xl">
                  <FontAwesomeIcon icon={faEnvelope} /> Email Text Notification
                </span>
                <span className="bg-emerald-600 text-amber-50 py-1 px-2 rounded-2xl">
                  <FontAwesomeIcon icon={faVoicemail} /> Voice Push Notification
                </span>
              </div>

              <div className="cards grid md:grid-cols-2 mt-8">
                <div className="card1 px-4 py-2 mt-4 bg-[#374151] m-4 rounded-2xl">
                  <p className="mb-1 text-sky-500 text-start p-2">
                    <FontAwesomeIcon icon={faBolt} /> Quick Lists & Goals
                  </p>
                  <p className="text-blue-50">
                    Start a new list in seconds without creating an account data
                    stored locally. Perfect for quick tasks and one-time
                    projects. You can store data in could by creating account !!
                  </p>
                </div>

                <div className="card1 px-4 py-2 mt-4 bg-[#374151] m-4 rounded-2xl">
                  <p className="mb-1 text-sky-500 text-start p-2">
                    <FontAwesomeIcon icon={faEnvelope} /> Get Email Notification
                  </p>
                  <p className="text-blue-50">
                    You can get email notifications to your registered email
                    about tasks & goals completion.
                  </p>
                </div>

                <div className="card1 px-4 py-2 mt-4 bg-[#374151] m-4 rounded-2xl">
                  <p className="mb-1 text-sky-500 text-start p-2">
                    <FontAwesomeIcon icon={faMobile} /> Mobile Friendly
                  </p>
                  <p className="text-blue-50">
                    Access your lists on any device — responsive design works
                    great on phones, tablets, and desktops.
                  </p>
                </div>

                <div className="card1  px-4 py-2 mt-4 bg-[#374151] m-4 rounded-2xl">
                  <p className="mb-1 text-sky-500 text-start p-2">
                    <FontAwesomeIcon icon={faVoicemail} /> Get Voice
                    Notification
                  </p>
                  <p className="text-blue-50">
                    Activate voice push notification for more Accessable,
                    productive Day.
                  </p>
                </div>

                <div className="card1  px-4 py-2 mt-4 bg-[#374151] m-4 rounded-2xl">
                  <p className="mb-1 text-sky-500 text-start p-2">
                    <FontAwesomeIcon icon={faUserGroup} /> Accountability
                    Partner
                  </p>
                  <p className="text-blue-50">
                    You can add your accountability partner email, so you
                    partner can get your achivements, goals, tasks, and your
                    task completion status in a day.
                  </p>
                </div>

                <div className="card1  px-4 py-2 mt-4 bg-[#374151] m-4 rounded-2xl">
                  <p className="mb-1 text-sky-500 text-start p-2">
                    <FontAwesomeIcon icon={faGear} /> Personolize Settings
                  </p>
                  <p className="text-blue-50">
                    You can customize your settings accounding to your needs,
                    activate/de-activate voice notification, push notification,
                    email notification.
                  </p>
                </div>
              </div>

              <p className="text-amber-50 text-center p-2 font-bold">
                Join the (1111) tasks already completed with ListX!
              </p>

              <div className="buttons my-6 flex justify-center gap-6 px-4">
                <NavLink to="/lists/new">
                  <button className="px-4 cursor-pointer bg-blue-600 text-white py-4 rounded-2xl hover:bg-blue-500">
                    <FontAwesomeIcon icon={faPlus} /> Create a New List
                  </button>
                </NavLink>

                <NavLink to="/signup">
                  <button className="px-4 cursor-pointer bg-gray-700 text-sky-600 border-sky-700  border-2 outline-none py-4 rounded-2xl hover:bg-gray-600">
                    <FontAwesomeIcon icon={faPlus} /> Create New Account
                  </button>
                </NavLink>
              </div>
            </div>

            <div className="mainsection2 mt-20 bg-[#1F2937] rounded-xl py-8 px-5 shadow-2xl">
              <div className="datemanagement grid md:grid-cols-2 gap-x-8 ">
                <div className="taskmenus p-6 rounded-2xl bg-linear-to-br z-10 from-blue-400 relative to-green-400">
                  <div className=" bg-linear-to-b rounded-2xl -z-10 from-slate-500 to-transparent absolute top-0 left-0 right-0 bottom-0"></div>
                  <div className="z-15 ">
                    <h3 className="text-center text-blue-900 mb-5 font-bold">
                      Due Date Management <FontAwesomeIcon icon={faCalendar} />
                    </h3>
                    <div className="menu flex gap-10 bg-gray-600  rounded-xl p-4 text-base items-start text-amber-50">
                      <input
                        type="checkbox"
                        name="check"
                        id="check"
                        disabled
                        className="size-5"
                      />
                      <p>
                        Project presentation <br />
                        <span className="text-xs bg-blue-700 p-1 rounded-xl ">
                          <FontAwesomeIcon icon={faCalendar} />
                          Due Tomorrow
                        </span>
                      </p>
                    </div>
                    <div className="menu flex gap-10 bg-gray-600 rounded-xl p-4 text-base items-start my-3 text-amber-50">
                      <input
                        type="checkbox"
                        name="check"
                        id="check"
                        disabled
                        className="size-5"
                      />
                      <p>
                        Submit report <br />
                        <span className="text-xs bg-red-700 p-1 rounded-xl ">
                          <FontAwesomeIcon icon={faClock} />
                          Over due
                        </span>
                      </p>
                    </div>

                    <div className="menu flex gap-10 bg-gray-600 rounded-xl p-4 text-base items-start my-3 text-amber-50">
                      <input
                        type="checkbox"
                        name="check"
                        id="check"
                        disabled
                        className="size-5"
                      />
                      <p>
                        <span className="line-through">Schedule meeting </span>{" "}
                        <br />
                        <span className="text-xs bg-gray-700 p-1 rounded-xl ">
                          <FontAwesomeIcon icon={faCircleCheck} />
                          Completed
                        </span>
                      </p>
                    </div>

                    <div className="menu flex gap-10 bg-gray-600 rounded-xl p-3 text-base items-start my-3 text-amber-50">
                      <input
                        type="checkbox"
                        name="check"
                        id="check"
                        disabled
                        className="size-5"
                      />
                      <p>
                        <span>Team review </span> <br />
                        <span className="text-xs bg-green-600 p-1 rounded-xl ">
                          <FontAwesomeIcon icon={faCircleCheck} />
                          Due in 5 days
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="summary mt-8 md:mt-0">
                  <h3 className="text-center font-bold text-xl text-blue-600 mb-4">
                    Never Miss a Deadline Again
                  </h3>

                  <div>
                    <p className="bg-gray-600 p-4 border-l-8 border-l-blue-600 rounded-2xl text-amber-50">
                      Set due dates for your tasks and get visual indicators for
                      upcoming and overdue items. Sort your list by due date to
                      prioritize your work effectively.
                    </p>
                    <p className="p-3 flex gap-4">
                      <span className="text-blue-600">
                        <FontAwesomeIcon icon={faCheck} />
                      </span>
                      <span className="text-amber-50">
                        Add due dates to any task with our simple date picker
                      </span>
                    </p>
                    <p className="p-3 flex gap-4">
                      <span className="text-blue-600">
                        <FontAwesomeIcon icon={faCheck} />
                      </span>
                      <span className="text-amber-50">
                        {" "}
                        Visual indicators for upcoming and overdue items
                      </span>
                    </p>
                    <p className="p-3 flex gap-4">
                      <span className="text-blue-600">
                        <FontAwesomeIcon icon={faCheck} />
                      </span>
                      <span className="text-amber-50">
                        {" "}
                        Sort your list by due date to prioritize your work
                      </span>
                    </p>
                    <p className="p-3 gap-4 flex">
                      <span className="text-blue-600">
                        <FontAwesomeIcon icon={faCheck} />
                      </span>
                      <span className="text-amber-50">
                        View all overdue items in one place
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
