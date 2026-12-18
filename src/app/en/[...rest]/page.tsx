import { notFound } from "next/navigation";

// Любой неизвестный адрес под /en → английская страница 404 (с шапкой и футером)
export default function CatchAll() {
  notFound();
}
