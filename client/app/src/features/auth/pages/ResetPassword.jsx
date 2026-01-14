import React from "react";
import { useState } from "react";
import { toast } from "react-toastify";
import { resetPassword } from "../api/authApi";
import Loader from "../../../components/ui/loader/Loader";
import { useNavigate } from "react-router-dom";
import FullPageLoader from "../../../components/ui/loader/FullPageLoader";

const ResetPassword = () => {
  const [formData, setFormData] = useState({
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [confirmPassword, setConfirmPassword] = useState("");

  const [passwordError, setPasswordError] = useState("");

  const handleInput = (e) => {
    const { name, value } = e.target;

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$$/;

    if (name === "password") {
      if (!passwordRegex.test(value) && !(value === "")) {
        setPasswordError(
          "Password must include 1 uppercase, 1 lowercase, 1 number & symbol"
        );
      } else {
        setPasswordError("");
      }
    }

    setFormData({
      password: value,
    });
  };

  const token = new URLSearchParams(location.search).get("token");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!token) {
      toast.error("Invalid or Expired Link", {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });
    }

    try {
      const result = await resetPassword({
        token: token,
        newPassword: formData.password,
      });

      toast.success(result.message, {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });
      setLoading(false);
      navigate("/login");
      
    } catch (error) {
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
    <div className="reset-password">
      <div className="mycontainer">
        <div className="wrapper md:flex md:justify-center md:items-center">
          {loading ? (
            <FullPageLoader />
          ) : (
            <div className="bg-[#FFFFFF] rounded-md py-10 px-8 md:w-4/12">
              <h1 className="text-center font-bold capitalize text-xl">
                Create New password
              </h1>
              <p className="text-gray-600 text-sm">
                Please enter your new password here
              </p>

              <form action="" className="my-5">
                <label htmlFor="password" className="text-gray-500">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  id="password"
                  className="w-full outline-1 outline-gray-500 rounded-md focus:outline-sky-600"
                  placeholder="Password must 8 Char"
                  value={formData.password}
                  onChange={handleInput}
                />
                {passwordError.includes("1 uppercase") && (
                  <p className="text-red-400 text-sm">{passwordError}</p>
                )}

                <label htmlFor="confirmPassword" className="text-gray-500">
                  Confirm Password
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  className="w-full outline-gray-500 focus:outline-sky-500 border-none outline-1 rounded-md p-2"
                  required
                  placeholder="re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);

                    if (e.target.value !== formData.password) {
                      setPasswordError("Passwords does not match");
                    } else {
                      setPasswordError("");
                    }
                  }}
                />
                {passwordError.includes("Passwords does not match") && (
                  <p className="text-red-400 text-sm">{passwordError}</p>
                )}
              </form>

              <div className="flex flex-col gap-4">
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className={`bg-sky-700 px-4 py-2 rounded-xl flex justify-center text-white  hover:bg-sky-600 ${
                    loading ? "cursor-not-allowed" : "cursor-pointer"
                  }`}
                >
                  {loading ? <Loader /> : <span>Reset Password</span>}
                </button>
                <button className="px-4 py-2 bg-amber-200 rounded-xl hover:bg-amber-100 cursor-pointer">
                  Back To Login
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
