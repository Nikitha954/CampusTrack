import API_BASE_URL from "../config";

export async function signin(data) {
  const response = await fetch(`${API_BASE_URL}/auth/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const text = await response.text(); // 👈 IMPORTANT
  let resData = {};

  if (text) {
    resData = JSON.parse(text);
  }

  if (!response.ok) {
    throw new Error(resData.message || "Signin failed");
  }

  return resData;
}

export const signup = async (data) => {
  const response = await fetch(`${API_BASE_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const text = await response.text(); // 👈 SAFE
  let resData = {};

  if (text) {
    resData = JSON.parse(text);
  }

  if (!response.ok) {
    throw new Error(resData.message || "Signup failed");
  }

  return resData;
};

export const forgotPassword = async (email) => {
  const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Something went wrong");

  return data;
};

export const resetPassword = async (token, password) => {
  const response = await fetch(
    `${API_BASE_URL}/auth/reset-password/${token}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    }
  );

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Something went wrong");

  return data;
};
