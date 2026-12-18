import { notFound } from "next/navigation";
import { PageTitle } from "@/components/admin/PageTitle";
import { PostForm } from "@/components/admin/PostForm";
import { postSeedEn } from "@/lib/localize";
import { getDB } from "@/lib/store";
import { blankPost } from "@/lib/seed";

export default async function EditPost({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === "new";
  const blank = { ...blankPost, date: new Date().toISOString().slice(0, 10) };
  const found = isNew ? blank : (await getDB()).posts.find((p) => p.id === id);
  if (!found) notFound();
  // Демо-статья: показываем готовый английский перевод в полях, при сохранении он запишется
  const post = { ...found, en: { ...postSeedEn(found), ...found.en } };

  return (
    <>
      <PageTitle title={isNew ? "Новая статья" : "Редактирование"} sub={isNew ? undefined : `/ratgeber/${post.slug}`} />
      <PostForm post={post} isNew={isNew} />
    </>
  );
}
