import React, { useEffect, useState } from "react";
import http from "../../../services/httpClient";
import { verifyEmail } from "../api/api";
import { toast } from "react-toastify";
import FullPageLoader from "../../../components/ui/loader/FullPageLoader";
import Loader from "../../../components/ui/loader/Loader";
import { useNavigate } from "react-router-dom";

const EmailVerify = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  //   const token = new URLSearchParams(location.search).get("token");
  // loaction.search --> ?token=ahkjshjkhjkhaj

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await verifyEmail(window.location.search);

      toast.success(result.message, {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });
      setLoading(false);
      navigate("/profile");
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
    <div>
      <div className="email-verify">
        <div className="mycontainer">
          <div className="wrapper md:flex md:justify-center md:items-center">
            {loading ? (
              <FullPageLoader />
            ) : (
              <div className="bg-[#e3dfdf] rounded-md py-10 px-8 md:w-4/12 flex flex-col gap-6">
                <h1 className="text-center font-bold capitalize text-xl">
                  Welcome to ListX! <br /> Can you confirm your email?
                </h1>

                <div className="flex flex-col gap-4">
                  <button
                    onClick={(e) => handleSubmit(e)}
                    disabled={loading}
                    className={`bg-sky-700 px-4 py-2 rounded-xl flex justify-center text-white  hover:bg-sky-600 ${
                      loading ? "cursor-not-allowed" : "cursor-pointer"
                    }`}
                  >
                    {loading ? <Loader /> : <span>Verify</span>}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailVerify;
