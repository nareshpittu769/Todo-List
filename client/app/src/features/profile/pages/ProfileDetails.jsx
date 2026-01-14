import {
  faCheck,
  faCross,
  faL,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../auth/hooks/useAuth";
import { loadProfileApi, requestVerifyEmailApi } from "../api/api";
import { toast } from "react-toastify";
import FullPageLoader from "../../../components/ui/loader/FullPageLoader";

const ProfileDetails = () => {
  const [profileData, setProfileData] = useState({});

  const { setAuthToken } = useAuth();
  const [loading, setLoading] = useState(false);

  const loadProfile = async () => {
    setLoading(true);

    try {
      const res = await loadProfileApi();
      setProfileData({
        ...res.user,
      });
      // console.log(res)
    } catch (error) {
      toast.error(`${error.response?.data?.message}`, {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleEmail = async () => {
    try {
      const res = await requestVerifyEmailApi();
      toast.success(`${res.message}`, {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });
    } catch (error) {
      toast.error(`${error.response?.data?.message || error.message}`, {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });
    }
  };

  return (
    <div className="profileDetails-container text-amber-50">
      <div className="mycontainer">
        <div className="wrapper relative w-12/12 md:w-6/12 flex flex-col gap-5">
          {loading ? (
            <FullPageLoader />
          ) : (
            <div className="bg-[#1E2836] border border-gray-700 rounded-md px-6 py-15">
              <div className="flex flex-col pl-10">
                <p className="capitalize">
                  <span className="font-bold">Name :</span>{" "}
                  <span>{profileData.name}</span>
                </p>
                <p>
                  <span className="font-bold">Email :</span>{" "}
                  <span>{profileData.email}</span>
                </p>
              </div>
              <div className="bg-cyan-950 mt-16 flex flex-col gap-8 rounded-2xl px-10 py-10">
                <div className="flex flex-col items-start  md:flex-row  md:justify-between md:items-center flex-wrap">
                  <h3 className="font-bold text-amber-500">Preferences :</h3>

                  <div className="flex flex-col md:items-end items-start">
                    <span>
                      Email{" "}
                      {profileData.notificationPreferences?.email ? (
                        <FontAwesomeIcon icon={faCheck} />
                      ) : (
                        <FontAwesomeIcon icon={faXmark} />
                      )}
                      {/* for deeply nested properties always use ?. (Opctional Chaining) */}
                    </span>
                    <div className="flex gap-2">
                      <span>reminderBeforeMinutes :</span>
                      <span>
                        {
                          profileData.notificationPreferences
                            ?.reminderBeforeMinutes
                        }
                      </span>
                      {/* for deeply nested properties always use ?. (Opctional Chaining) */}
                    </div>
                  </div>
                </div>

                <div>
                  <p className="flex flex-col md:flex-row justify-between flex-wrap">
                    <span className="font-bold text-amber-500">
                      emailVerified :
                    </span>{" "}
                    <span>
                      {profileData.emailVerified ? (
                        <FontAwesomeIcon icon={faCheck} className="text-green-500" />
                      ) : (
                        <Link className="text-blue-400" onClick={handleEmail}>
                          Verify
                        </Link>
                      )}
                    </span>
                  </p>
                  <marquee
                    className="text-xs text-red-400"
                    direction="left"
                    scrollamount="10"
                  >
                    {profileData.emailVerified === false &&
                      "Please verify email to get notifications"}
                  </marquee>
                </div>

                <div>
                  <p className="flex flex-col md:flex-row justify-between flex-wrap">
                    <span className="font-bold text-amber-500">TimeZone :</span>{" "}
                    <span>{profileData.timeZone}</span>
                  </p>
                </div>

                <div>
                  <p className="flex flex-col md:flex-row justify-between flex-wrap">
                    <span className="font-bold text-amber-500">
                      PartnerEmail :
                    </span>{" "}
                    <span>{profileData.accountabilityPartnerEmail}</span>
                  </p>
                </div>
              </div>

              <div className="mt-14 flex justify-end">
                <Link to="/profile/edit">
                  <button className="px-4 py-3 bg-blue-500 rounded-md cursor-pointer hover:scale-105 transition hover:ease-in-out hover:duration-300">
                    Edit Profile
                  </button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileDetails;
