import React, { useState } from "react";
import "./signup.css";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.jsx";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Loader from "../../../../components/ui/loader/Loader.jsx";
import ct from "countries-and-timezones";

const Signup = () => {
  const systemTimeZone = (() => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return tz == "Asia/Calcutta" ? "Asia/Kolkata" : tz;
  })();
  // IIF function  --> This is because the OS is returning the "Asia/Calcutta" so to map the value of "countries-and-timezones" we use this

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    timeZone: systemTimeZone,
    notificationPreferences: {
      email: true,
      reminderBeforeMinutes: 1,
    },
    accountabilityPartnerEmail: "",
  });

  const { signup, loading, error } = useAuth();
  const navigate = useNavigate();

  const allTimeZones = Object.values(ct.getAllTimezones());

  const timeZoneOpctions = allTimeZones
    .map((tz) => ({
      value: tz.name,
      label: `(GMT${tz.utcOffsetStr} ${tz.name})`,
    }))
    .sort((a, b) => a.label.localeCompare(b.label));

  const [confirmPassword, setConfirmPassword] = useState("");

  const [passwordError, setPasswordError] = useState("");

  const handleInput = (e) => {
    const { name, value, type, checked, dataset } = e.target;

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

    // To update nested object values like email, push, voice
    if (dataset.group === "preferences") {
      setFormData((prev) => {
        return {
          ...prev,
          notificationPreferences: {
            ...prev.notificationPreferences,
            [name]: type === "checkbox" ? checked : value,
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

    const result = await signup(formData);

    if (result.success) {
      toast.success("Signup Successfull!", {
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
      <div className="signup-container ">
        <div className="mycontainer flex justify-center items-center">
          <div className="wrapper bg-[#2C3A47] border border-gray-500 rounded-2xl w-10/12 md:w-6/12">
            <div className="form-container px-2 py-4">
              {/* background-clip: text; The element’s background is clipped to the shape of the text,
                color: transparent; Effect: Makes the text color fully transparent, so you can see the background through the text. */}
              <h2 className="bg-linear-65 from-purple-400  to-pink-400 bg-clip-text text-transparent text-center font-bold text-2xl md:text-3xl">
                Create Account
              </h2>
              <form action="" className="mt-4">
                <label
                  htmlFor="name"
                  className="text-gray-500 after:content-['*'] after:text-red-500"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full outline-gray-500 focus:outline-sky-500 border-none outline-1 rounded-md p-2 text-amber-50"
                  name="name"
                  required
                  placeholder="enter your name"
                  value={formData.name}
                  onChange={handleInput}
                />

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
                  className="w-full outline-gray-500 focus:outline-sky-500 border-none outline-1 rounded-md p-2 text-amber-50"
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

                <label htmlFor="timeZone" className="text-gray-500">
                  Time Zone
                </label>
                <select
                  style={{ marginBottom: "0px" }}
                  name="timeZone"
                  id="timeZone"
                  value={formData.timeZone}
                  onChange={(e) => handleInput(e)}
                  className="w-full outline-gray-500 focus:outline-sky-500 border-none outline-1 rounded-md p-2 text-amber-50"
                >
                  {timeZoneOpctions.map((tz) => (
                    <option
                      className="text-blue-400"
                      style={{ overflow: "scroll" }}
                      key={tz.value}
                      value={tz.value}
                    >
                      {tz.label}
                    </option>
                  ))}
                </select>

                <p className="text-gray-500 mt-5">Notification Preferences</p>
                <div className="flex justify-between px-4 flex-wrap items-center pt-2 text-[#CAD3C8]">
                  <label htmlFor="email-check" className="inline-flex">
                    <div className="flex gap-2">
                      <input
                        type="checkbox"
                        id="email-check"
                        name="email"
                        className=" outline-gray-500 focus:outline-sky-500 border-none outline-1 rounded-md p-2 text-amber-50 inline"
                        data-group="preferences"
                        checked={formData.notificationPreferences?.email}
                        onChange={handleInput}
                      />
                      <span>Email</span>
                    </div>
                  </label>

                  <label htmlFor="reminderBeforeMinutes">
                    <div className="flex gap-2 flex-wrap items-center">
                      <label>reminderBeforeMinutes</label>
                      <input
                        type="text"
                        style={{ margin: "0px" }}
                        id="reminderBeforeMinutes"
                        name="reminderBeforeMinutes"
                        className=" outline-gray-500 focus:outline-sky-500 w-20 border-none outline-1 rounded-md p-2 text-amber-50 inline"
                        data-group="preferences"
                        value={
                          formData.notificationPreferences
                            ?.reminderBeforeMinutes
                        }
                        onChange={handleInput}
                      />
                    </div>
                  </label>
                </div>

                <label
                  htmlFor="accountabilityPartnerEmail"
                  className="text-gray-500 mt-4"
                >
                  accountabilityPartnerEmail
                </label>
                <input
                  type="email"
                  id="accountabilityPartnerEmail"
                  name="accountabilityPartnerEmail"
                  placeholder="partner email"
                  className=" outline-gray-500 focus:outline-sky-500 border-none outline-1 rounded-md p-2 text-amber-50 inline w-full"
                  value={formData.accountabilityPartnerEmail}
                  onChange={handleInput}
                />

                <div className="submitBtn flex justify-center mt-10">
                  <button
                    disabled={loading}
                    className={`bg-linear-65 from-purple-400 to-pink-400 text-amber-50 px-8 py-3 rounded-md hover:scale-105 hover:ease-in-out hover:duration-300 ${
                      loading ? "cursor-not-allowed" : "cursor-pointer"
                    }`}
                    onClick={(e) => handleSubmit(e)}
                  >
                    {loading ? <Loader /> : <span>Create Account</span>}
                  </button>
                </div>

                <hr className="h-4 text-amber-100 my-5" />
                <div className="mt-4 flex justify-center flex-col items-center">
                  <p className="text-gray-500 mb-2">Already have account ??</p>
                  <Link to="/login">
                    <button className="block px-6 py-3 bg-linear-60 cursor-pointer from-blue-400 to-sky-700 text-amber-50 rounded-md hover:scale-105 hover:ease-in-out hover:duration-300 ">
                      Login
                    </button>
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Signup;
