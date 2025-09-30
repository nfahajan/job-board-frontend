"use server";

import { jwtDecode } from "jwt-decode";
import { cookies } from "next/headers";
import { FieldValues } from "react-hook-form";
import { authKey } from "./authKey";
import { getBaseUrl } from "@/helper/config";

interface IRegisterUser {
  userData: FieldValues;
  role: "admin" | "student" | "instructor";
}

export const registerUser = async ({ userData, role }: IRegisterUser) => {
  let url;
  if (role === "admin") {
    url = `${getBaseUrl()}/admin/create`;
  } else if (role === "student") {
    url = `${getBaseUrl()}/student/create`;
  } else if (role === "instructor") {
    url = `${getBaseUrl()}/instructor/create`;
  }

  try {
    const res = await fetch(`${url}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });
    const result = await res.json();

    if (result.success) {
      (await cookies()).set("accessToken", result.data.accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 7 * 24 * 60 * 60,
      });
    }

    return result;
  } catch (error: any) {
    return Error(error);
  }
};

export const loginUser = async (userData: FieldValues) => {
  try {
    const res = await fetch(`${getBaseUrl()}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const result = await res.json();

    if (result?.success) {
      (await cookies()).set("accessToken", result?.data?.accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 7 * 24 * 60 * 60,
      });
      (await cookies()).set("refreshToken", result?.data?.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 1000 * 60 * 60 * 24 * 365,
      });
    }

    return result;
  } catch (error: any) {
    return Error(error);
  }
};

export const getCurrentUser = async () => {
  const accessToken = (await cookies()).get("accessToken")?.value;
  let decodedData = null;

  if (accessToken) {
    decodedData = await jwtDecode(accessToken);
    return decodedData;
  } else {
    return null;
  }
};

export const getMe = async () => {
  const accessToken = (await cookies()).get("accessToken")?.value;
  try {
    const res = await fetch(`${getBaseUrl()}/auth/me`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const data = await res.json();
    return data;
  } catch (error: any) {
    return Error(error);
  }
};

export const logout = async () => {
  try {
    // Clear server-side cookies
    (await cookies()).delete("accessToken");
    (await cookies()).delete("refreshToken");

    // Clear client-side storage
    if (typeof window !== "undefined") {
      localStorage.removeItem(authKey);
    }
  } catch (error) {
    console.error("Logout error:", error);
  }
};

export const getNewToken = async () => {
  try {
    const res = await fetch(`${getBaseUrl()}/auth/refresh-token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: (await cookies()).get("refreshToken")!.value,
      },
    });

    return res.json();
  } catch (error: any) {
    return Error(error);
  }
};