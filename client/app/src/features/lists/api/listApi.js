import http from "../../../services/httpClient";

export const createListApi = async (data) => {
  const res = await http.post('/lists/create-list',data);

  return res.data
};
