import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { createListApi } from "../api/listApi";
import { toast } from "react-toastify";
import Loader from "../../../components/ui/loader/Loader";

const CreateListForm = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleInput = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await createListApi(formData);
      toast.success(result.message, {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });

      setLoading(false);
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || error.message, {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form action="" className="py-4 text-amber-50">
        <div className="listname">
          <label htmlFor="title" className="w-full text-gray-600">
            List Name
          </label>
          <input
            required
            value={formData.title}
            type="text"
            id="title"
            name="title"
            className="w-full focus:outline-cyan-500 outline-0 rounded-md bg-gray-700"
            placeholder="What do you want to track?"
            onChange={(e) => handleInput(e)}
          />
          <span className="text-[12px] text-gray-500">
            Examples: "Groceries", "Project Tasks", "week end plans"
          </span>
        </div>

        <div className="discription mt-4">
          <label htmlFor="description" className="w-full text-gray-600">
            Description(opctional)
          </label>
          <textarea
            style={{ resize: "vertical" }}
            value={formData.description}
            rows="6"
            name="description"
            id="description"
            className="w-full px-4 focus:outline-cyan-500 outline-0 rounded-md bg-gray-700"
            placeholder="Add breif discription about list"
            onChange={(e) => handleInput(e)}
          ></textarea>
        </div>

        <button
          disabled={loading}
          className="flex justify-end py-6"
          onClick={(e) => handleSubmit(e)}
        >
          <NavLink
            className={`${
              loading ? "cursor-not-allowed" : "cursor-pointer"
            }block px-6 py-3 bg-linear-60 from-blue-400 to-sky-700 text-amber-50 rounded-md hover:scale-110 hover:ease-in-out hover:duration-300 `}
          >
            {loading ? <Loader /> : <span>Create List</span>}
          </NavLink>
        </button>
      </form>
    </>
  );
};

export default CreateListForm;
