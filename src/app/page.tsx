import { redirect } from "next/navigation";

// Esta rota só redireciona, então não há UI para validar como navegação instantânea.
export const instant = false;

export default function Home() {
  redirect("/login");
}
