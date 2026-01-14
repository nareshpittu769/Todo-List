import React from "react";
import { useState } from "react";
import http from "../../../services/httpClient";
import { Link, useNavigate } from "react-router-dom";
import { requestPasswordReset } from "../api/authApi.js";
import { toast } from "react-toastify";
import Loader from "../../../components/ui/loader/Loader.jsx";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const result = await requestPasswordReset({ email }); // always sent object to backend API because it will get stringify

      toast.success(result.message, {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });
    } catch (error) {
      const message = error.message || "Reset Password Request faild";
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
    <div className="forgot-password">
      <div className="mycontainer">
        <div className="wrapper md:flex md:justify-center md:items-center">
          <div className="bg-[#FFFFFF] rounded-md py-10 px-8 md:w-4/12">
            <h1 className="text-center font-bold capitalize text-xl">
              Reset Password
            </h1>
            <p className="text-gray-600 text-sm">
              Enter your email address and we'll send you instructions to reset
              your password.
            </p>

            <form action="" className="my-5">
              <label htmlFor="email" className="text-gray-500">
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                className="w-full outline-1 outline-gray-500 rounded-md focus:outline-sky-600"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </form>

            <div className="flex flex-col gap-4">
              <button
                onClick={handleSubmit}
                disabled={loading}
                className={`bg-sky-700 px-4 py-2 rounded-xl flex justify-center text-white  hover:bg-sky-600 ${
                  loading ? "cursor-not-allowed" : "cursor-pointer"
                }`}
              >
                {loading ? <Loader /> : <span>Sent Reset Instructions</span>}
              </button>
              <Link to="/login" className="inline-flex w-full">
                <button className="px-4 w-full py-2 bg-amber-200 rounded-xl hover:bg-amber-100 cursor-pointer">
                  Back To Login
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
