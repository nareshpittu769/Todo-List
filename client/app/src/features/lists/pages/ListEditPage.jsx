import { faArrowLeft, faCheck, faCross, faTrash, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";

const ListEditPage = () => {

    const [list, setList] = useState({
        title:'List 1',
        description:'Things to do later',
        items:[
            {
                id:16782,
                name:'task1',
                completed:false
            },
             {
                id:1672182,
                name:'task2',
                completed:true
            },
             {
                id:1678243,
                name:'task1',
                completed:true
            }
        ]
    })

    const handleOnchange = (e,id)=>{
        const updatedItems = list.items.map((item)=> item.id === id ? {...item, name:e.target.value}:item)

        setList({...list,items:updatedItems})
    }

    console.log(list)



  return (
    <div className="listEditPage">
      <div className="mycontainer">
        <div className="wrapper text-amber-50">
          <div className="bg-[#1F2836] py-8 px-5 my-4">
            <form action="">
                <label htmlFor="title" className="text-gray-600">List Title</label>
                <input type="text" placeholder="Enter List Title" onChange={(e)=>setList({...list,title:e.target.value})} className="px-2 py-2 border border-gray-700 w-full focus:outline-sky-800 focus:outline-2 outline-0 rounded-md"  />

                <label htmlFor="description" className="text-gray-600">Description</label>
                <textarea name="description" onChange={(e)=>setList({...list,description:e.target.value})} className="px-2 py-2 border border-gray-700 w-full focus:outline-sky-800 focus:outline-2 outline-0 rounded-md mt-1" id="description" rows="5" style={{resize:"vertical"}} placeholder="Enter List Description"></textarea>
            </form>

            <div className="mt-6">
                <h1 className="bg-linear-65 from-purple-500 to-pink-500 text-transparent bg-clip-text font-bold">Edit Unchecked Items</h1>
                <p className="text-sm text-gray-500">Edit the text of your uncheked items below. Completed items are not shown here...</p>
            </div>

            <div>
                {
                    list.items.map((item,index)=>(
                        <input type="text" key={index} value={item.name} className="px-2 py-2 outline-1 w-full rounded-md outline-gray-700 focus:outline-sky-800 focus:outline-2" onChange={(e)=>handleOnchange(e,item.id)}/>
                    ))
                }
            </div>

            <hr className="bg-gray-600 text-gray-500 my-5" />

            <div className="flex flex-col md:flex-row justify-end gap-4">
                <button className="py-2 px-2 cursor-pointer bg-blue-200 hover:bg-blue-100 text-gray-700 rounded-xl text-center">
                    <FontAwesomeIcon icon={faXmark} className="text-sm"/> Cancel
                </button>
                <button className="py-2 px-2 cursor-pointer bg-blue-700 text-white hover:bg-blue-600 rounded-xl text-center">
                    <FontAwesomeIcon icon={faCheck} className="text-sm"/> Update List
                </button>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center gap-4 text-sm pt-4 md:justify-between md:flex-row px-6">
            <button className="px-3 py-2 bg-amber-400 cursor-pointer hover:bg-amber-200 rounded-2xl text-black">
                <FontAwesomeIcon icon={faArrowLeft}/> Back To Home
            </button>
            
            <button className="px-3 py-2 bg-amber-50 cursor-pointer hover:text-red-700  rounded-2xl text-black">
                <FontAwesomeIcon icon={faTrash}/> Delete List
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListEditPage;
