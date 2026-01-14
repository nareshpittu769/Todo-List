import http from "../../../services/httpClient";


// using fetch logic
/*
export const loginApifetch = async (data) => {
  const res = await fetch("baseURL", {
    method: "POST",
    credentials: "include", // required for cookies
    headers: {
      "Content-Type": "application/json", // required for JSON
    },
    body: JSON.stringify(data), // required 
    // IF you remove this json.stringify() & headers backend will recive empty object...."UNDEFINED"
  });
}; 


*/ 

export const loginApi = async (data) => {
  const res = await http.post("/auth/login", data);

  return res.data
};

export const registerApi = async (data) => {
  const res = await http.post("/auth/register", data);

  return res.data
};

export const logoutApi = async () => {
  const res = await http.get("/auth/logout");

  return res.data
};


export const requestPasswordReset = async (data)=>{
  const res = await http.post('/password/forgot-password', data);

  return res.data
}

export const resetPassword = async (data)=>{
  const res = await http.post('/password/reset-password',data)

  return res.data
}
