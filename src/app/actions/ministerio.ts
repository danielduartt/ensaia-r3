"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE_MINISTERIO, possoEscolherMinisterio } from "@/lib/data";

export async function escolherMinisterio(formData: FormData) {
  const id = String(formData.get("ministerioId") ?? "");

  // Nunca confie no que vem do formulário: confira se o usuário é membro
  if (!(await possoEscolherMinisterio(id))) {
    throw new Error("Você não participa deste ministério.");
  }

  (await cookies()).set(COOKIE_MINISTERIO, id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });

  redirect("/inicio");
}