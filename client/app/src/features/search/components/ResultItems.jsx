import { faAlarmClock, faArrowUpRightFromSquare, faCircleCheck, faClock } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
import { Link } from "react-router-dom";

const ResultItems = () => {
  // TASK Structure
  // {
  //         id:145624,
  //         tasks:[
  //             {
  //                 name: 'task 1',
  //                 completed:false
  //             },
  //             {
  //                 name: 'task 2',
  //                 completed:true
  //             }
  //         ],
  //         date:'28/12/2025'
  //     }

  const [results, setResults] = useState([
    {
      id: 145624,

      name: "task 1",
      completed: false,

      date: new Date("2025-12-05"),
    },
    {
      id: 145624, // Same id as above object beacuse same list Item task ---> id = List id

      name: "task 2",
      completed: true,

      date: new Date("2025-12-02"),
    },
    {
      id: 213222,
      name: "task 3",
      completed: false,
      date: new Date("2025-12-04"),
    },
    {
      id: 213222,
      name: "task 5",
      completed: false,
      date: new Date("2025-12-08"),
    },
  ]);

  function getDifferenceInDays(pastdate, today) {
    const diffTime = Math.abs(today - pastdate);
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  }

  return (
    <div className="bg-[#1F2937] px-3 py-4">
      <div className="flex gap-2">
        <h2 className="px-2 py-2 font-bold">Results for {"hyd"} ({"9"} items) </h2>
        <div className="flex gap-1">
            <span className="bg-blue-800 text-amber-50 inline-flex items-center px-2.5 py-0.5 font-medium text-xs rounded-xl ">9 <br /> total</span>
            <span className="bg-green-800 text-amber-50  inline-flex items-center px-2.5 py-0.5  text-xs rounded-xl">2 Completed</span>
        </div>
      </div>
      <hr className="my-3 text-gray-400 rounded-2xl" />

      <div>
        <div className="text-gray-400">
          {results.map((item, index) => (
            <div key={index} className="flex py-3 px-2 hover:bg-gray-700">
              <div>
                <span className="text-gray-300">
                  {item.completed === true ? (
                    <FontAwesomeIcon icon={faCircleCheck} />
                  ) : (
                    <FontAwesomeIcon icon={faClock} />
                  )}
                </span>
              </div>

              <div className="ml-4">
                <p className="text-xl">{item.name}</p>
                <p className="text-xs text-small mt-1" style={{fontSize:'10px'}}><FontAwesomeIcon icon={faClock}  /> Created {getDifferenceInDays(item.date, new Date())} ago</p>
              </div>

              <div className="ml-auto ">
               <Link to=""><span className="text-sky-700 px-2 py-2 inline-flex items-center"><FontAwesomeIcon icon={faArrowUpRightFromSquare}/></span></Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResultItems;
