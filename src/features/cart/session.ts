import { cookies } from "next/headers";
import { store } from "@/lib/api/client";
import { CART_COOKIE } from "@/constants";

export async function getCartToken() {
  return (await cookies()).get(CART_COOKIE)?.value;
}

export async function createCart() {
  const { token } = await store("/cart/create", { method: "POST" });

  if (!token) throw Error("Missing cart token");

  (await cookies()).set(CART_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });

  return token;
}
