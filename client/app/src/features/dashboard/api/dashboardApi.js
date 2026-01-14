import http from "../../../services/httpClient";

export const getAllListsApi = async () => {
  const res = await http.get("/lists/my-lists");

  return res.data;
};
