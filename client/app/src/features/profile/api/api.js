import http from "../../../services/httpClient";

export const loadProfileApi = async () => {
  const res = await http.get("/users/profile/myprofile");

  return res.data;
};

export const updatePasswordApi = async (passwordData) => {
  const res = await http.post("/users/profile/update-password", passwordData);

  return res.data;
};

export const updateProfileApi = async (formData) => {
  const res = await http.post("/users/profile/update-profile", formData);

  return res.data;
};

export const requestVerifyEmailApi = async () => {
  const res = await http.post("/users/email/requestVerify-email");

  return res.data;
};

export const verifyEmail = async (search) => {
  const res = await http.post("/users/email/verify-email" + search); 
  // In Back end the token should take from "req.query" because we are sending the URL with query

  return res.data;
};
