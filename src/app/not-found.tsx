import { connection } from "next/server";
import { NotFoundView } from "@/views/notFound";

export default async function NotFound() {
  await connection(); // тексты из админки, не из сборки
  return (
    <main>
      <NotFoundView lang="de" />
    </main>
  );
}
