import { faAddressCard, faKey, faL } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useRef, useState } from "react";
import ct from "countries-and-timezones";
import { loadProfileApi, updatePasswordApi, updateProfileApi } from "../api/api";
import { toast } from "react-toastify";
import FullPageLoader from "../../../components/ui/loader/FullPageLoader";
import Loader from "../../../components/ui/loader/Loader";
import {useNavigate} from "react-router-dom"

const Profile = () => {
  // const systemTimeZone = (() => {
  //   const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  //   return tz == "Asia/Calcutta" ? "Asia/Kolkata" : tz;
  // })();
  // // IIF function  --> This is because the OS is returning the "Asia/Calcutta" so to map the value of "countries-and-timezones" we use this

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    timeZone: "",
    notificationPreferences: {
      email: true,
      reminderBeforeMinutes: 1,
    },
    accountabilityPartnerEmail:""
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
  });
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const allTimeZones = Object.values(ct.getAllTimezones());

  const navigate = useNavigate()

  const timeZoneOpctions = allTimeZones
    .map((tz) => ({
      value: tz.name,
      label: `(GMT${tz.utcOffsetStr} ${tz.name})`,
    }))
    .sort((a, b) => a.label.localeCompare(b.label));

  const handleInput = (e) => {
    const { name, value, type, checked, dataset } = e.target;

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$$/;

    if (name === "newPassword") {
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

    dataset.group === "passwordUpdate" &&
      setPasswordData((prev) => ({
        ...prev,
        [name]: value,
      }));
  };

  const loadProfile = async () => {
    const res = await loadProfileApi();
    setFormData({
      ...res.user,
    });
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { dataset } = e.target;

    try {
      if (dataset.group === "passwordUpdate") {
        const result = await updatePasswordApi(passwordData);
        toast.success(result.message, {
          position: "top-right",
          autoClose: 3000,
          theme: "colored",
        });
        setPasswordData({
          currentPassword: "",
          newPassword: "",
        });
        setConfirmPassword("");
      } else if (dataset.group === "profileUpdate") {
        const result = await updateProfileApi(formData)
        toast.success(result.message, {
          position: "top-right",
          autoClose: 3000,
          theme: "colored",
        });
        setLoading(false)
        navigate('/profile')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message, {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });
      setPasswordData({
        currentPassword: "",
        newPassword: "",
      });
      setConfirmPassword("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-container text-white">
      <div className="mycontainer">
        <div className="wrapper relative w-12/12 md:w-6/12 flex flex-col gap-5">
          <div className="bg-[#1E2836] border border-gray-700 rounded-xl px-3 py-4">
            <div className="flex items-center gap-2 px-3 py-2">
              <span>
                <FontAwesomeIcon
                  className="text-blue-500"
                  icon={faAddressCard}
                />
              </span>
              <div>
                <h1 className="bg-linear-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent font-bold">
                  Profile Information
                </h1>
                <p className="text-xs">Update your account Information</p>
              </div>
            </div>
            <hr className="bg-gray-600 text-gray-500" />

            <form action="" className="mt-4">
              <label htmlFor="name" className="text-sm font-bold">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                placeholder="Enter your name"
                className="w-full rounded-md focus:outline-gray-500 outline-0"
                onChange={(e) => handleInput(e)}
              />
              <label htmlFor="email" className="text-sm font-bold">
                Email
              </label>
              <input
                type="text"
                id="email"
                name="email"
                value={formData.email}
                placeholder="Enter your Email"
                style={{ marginBottom: "0px" }}
                className="w-full rounded-md focus:outline-gray-500 outline-0"
                onChange={(e) => handleInput(e)}
              />
              <p className="text-xs pt-2">
                {" "}
                This email will be used for future login purposes
              </p>
              <p className="text-sm font-bold mt-5">Notification Preferences</p>
              <div className="flex flex-col justify-start px-4 pt-2 text-[#CAD3C8]">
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
                  <div className="flex items-center gap-2">
                    <span>reminderBeforeMinutes</span>
                    <input
                      style={{ margin: "0px" }}
                      type="text"
                      id="reminderBeforeMinutes"
                      name="reminderBeforeMinutes"
                      className=" outline-gray-500 w-25 h-8 focus:outline-sky-500 border-none outline-1 rounded-md p-2 text-amber-50 inline"
                      data-group="preferences"
                      value={
                        formData.notificationPreferences?.reminderBeforeMinutes
                      }
                      onChange={handleInput}
                    />
                  </div>
                </label>
              </div>
              <label htmlFor="accountabilityPartnerEmail" className="text-sm font-bold mt-4">
                Partner Email
              </label>
              <input
                type="text"
                id="accountabilityPartnerEmail"
                name="accountabilityPartnerEmail"
                value={formData.accountabilityPartnerEmail}
                placeholder="Enter your PartnerEmail"
                style={{ marginBottom: "0px" }}
                className="w-full rounded-md focus:outline-gray-500 outline-0"
                onChange={(e) => handleInput(e)}
              />
              <label htmlFor="timeZone" className="mt-4 text-sm font-bold">
                Time Zone
              </label>
              <select
                style={{ marginBottom: "0px" }}
                name="timeZone"
                id="timeZone"
                value={formData.timeZone}
                onChange={(e) => handleInput(e)}
                className="w-full rounded-md py-1 focus:outline-gray-500 outline-0 mt-1"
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
              <p className="text-xs pt-2">
                Select your time zone for correct date and time display
              </p>
            </form>

            <hr className="bg-gray-600 text-gray-500 my-5" />

            <div className="flex flex-col md:flex-row gap-3">
              <button
                data-group="profileUpdate"
                disabled={loading}
                onClick={(e)=>handleSubmit(e)}
                className={`${
                  loading ? "cursor-not-allowed" : "cursor-pointer"
                } w-full bg-sky-700 flex justify-center text-white hover:bg-sky-600  px-3 py-3 rounded-xl text-sm font-bold`}
              >
                {loading ? <Loader /> : "Update Profile"}
              </button>
              <button className="cursor-pointer w-full bg-gray-700 text-white hover:bg-gray-600  px-3 py-3 rounded-xl text-sm font-bold">
                cancel
              </button>
            </div>
          </div>

          <div className="bg-[#1E2836] border border-gray-700 rounded-xl px-3 py-4">
            <div className="flex items-center gap-2 px-3 py-2">
              <span>
                <FontAwesomeIcon className="text-fuchsia-600" icon={faKey} />
              </span>
              <div>
                <h1 className="bg-linear-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent font-bold">
                  Security Information
                </h1>
                <p className="text-xs">Update your Security</p>
              </div>
            </div>

            <hr className="bg-gray-600 text-gray-500" />

            <form action="" className="mt-4">
              <label htmlFor="password" className="text-sm font-bold">
                Current Password
              </label>
              <input
                type="password"
                id="password"
                data-group="passwordUpdate"
                name="currentPassword"
                value={passwordData.currentPassword}
                placeholder="Enter your password"
                className="w-full rounded-md focus:outline-gray-500 outline-0"
                onChange={(e) => handleInput(e)}
              />
              <label htmlFor="newpassowrd" className="text-sm font-bold">
                New Password
              </label>
              <input
                type="password"
                id="newpassowrd"
                name="newPassword"
                value={passwordData.newPassword}
                data-group="passwordUpdate"
                placeholder="Enter your new password"
                style={{ marginBottom: "0px" }}
                className="w-full rounded-md focus:outline-gray-500 outline-0"
                onChange={(e) => handleInput(e)}
              />
              {passwordError.includes("1 uppercase") && (
                <p className="text-red-400 text-sm">{passwordError}</p>
              )}

              <label
                htmlFor="confirmPassword"
                className="text-sm font-bold mt-5"
              >
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="password"
                placeholder="Re-enter your password"
                style={{ marginBottom: "0px" }}
                value={confirmPassword}
                className="w-full rounded-md focus:outline-gray-500 outline-0"
                onChange={(e) => {
                  setConfirmPassword(e.target.value);

                  if (e.target.value !== passwordData.newPassword) {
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

            <hr className="bg-gray-600 text-gray-500 my-5" />

            <div className="flex flex-col md:flex-row gap-3">
              <button
                data-group="passwordUpdate"
                disabled={loading}
                className={`w-full flex justify-center bg-fuchsia-700 text-white hover:bg-fuchsia-600  px-3 py-3 rounded-xl text-sm font-bold ${
                  loading ? "cursor-not-allowed" : "cursor-pointer"
                }`}
                onClick={(e) => handleSubmit(e)}
              >
                {loading ? <Loader /> : "Update Password"}
              </button>
              <button className="cursor-pointer w-full bg-gray-700 text-white hover:bg-gray-600  px-3 py-3 rounded-xl text-sm font-bold">
                cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
