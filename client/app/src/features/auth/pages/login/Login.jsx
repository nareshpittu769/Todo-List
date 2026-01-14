import React, { useState } from "react";
import "./login.css";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Loader from "../../../../components/ui/loader/Loader";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const { login, user } = useAuth();
  const navigate = useNavigate();

  const handleInput = (e) => {
    const { name, value, type, checked, dataset } = e.target;

    if (dataset.group === "preferences") {
      setFormData((prev) => {
        return {
          ...prev,
          notificationPreferences: {
            ...prev.notificationPreferences,
            [name]: checked,
          },
        };
      });
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const result = await login(formData);
      if (result.success) {
        toast.success(result.message, {
          position: "top-right",
          autoClose: 3000,
          theme: "colored",
        });

        navigate("/dashboard");
      } else {
        throw new Error(result.message);
      }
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
    <>
      <div className="login-container">
        <div className="mycontainer flex justify-center items-center">
          {user ? (
            navigate("/dashboard")
          ) : (
            <div className="wrapper bg-[#2C3A47] border border-gray-500 rounded-2xl w-10/12 md:w-6/12">
              <div className="form-container px-2 py-4">
                {/* background-clip: text; The element’s background is clipped to the shape of the text,
                color: transparent; Effect: Makes the text color fully transparent, so you can see the background through the text. */}
                <h2 className="bg-linear-65 from-blue-500  to-sky-300 bg-clip-text text-transparent text-center font-bold text-2xl md:text-3xl">
                  Welcome Back !!
                </h2>
                <form action="" className="mt-4">
                  <label
                    htmlFor="email"
                    className="text-gray-500 after:content-['*'] after:text-red-500"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full outline-gray-500 focus:outline-sky-500 border-none outline-1 rounded-md p-2 text-amber-50"
                    required
                    placeholder="you123@gmail.com"
                    value={formData.email}
                    onChange={handleInput}
                  />

                  <label
                    htmlFor="password"
                    className="text-gray-500 after:content-['*'] after:text-red-500"
                  >
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    className="w-full outline-gray-500 focus:outline-sky-500 border-none outline-1 rounded-md p-2 text-amber-50"
                    required
                    placeholder="minimum 8 charecters required"
                    value={formData.password}
                    onChange={handleInput}
                  />

                  <div className="flex justify-end text-blue-500">
                    <Link to="/password_reset/new">Forgot Password?</Link>
                  </div>

                  <div className="mt-4 flex justify-center flex-col items-center">
                    <button
                      disabled={loading}
                      className={`block px-6 py-3 bg-linear-60 from-blue-400 to-sky-700 text-amber-50 rounded-md hover:scale-105 hover:ease-in-out hover:duration-300 ${
                        loading ? "cursor-not-allowed" : "cursor-pointer"
                      }`}
                      onClick={(e) => handleSubmit(e)}
                    >
                      {loading ? <Loader /> : <span>Login</span>}
                    </button>
                  </div>

                  <hr className="h-4 text-amber-100 my-5" />
                  <div className="submitBtn flex justify-center items-center flex-col">
                    <p className="text-gray-500 mb-2">
                      Don't have an account ??
                    </p>
                    <Link to="/signup">
                      <button className="bg-linear-65 cursor-pointer from-purple-400  to-pink-400 text-amber-50 px-8 py-3 rounded-md hover:scale-105 hover:ease-in-out hover:duration-300">
                        Create Account
                      </button>
                    </Link>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Login;
