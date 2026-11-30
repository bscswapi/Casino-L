import { notFound } from "next/navigation";
import { PageTitle } from "@/components/admin/PageTitle";
import { PostForm } from "@/components/admin/PostForm";
import { getDB } from "@/lib/store";
import { blankPost } from "@/lib/seed";

export default async function EditPost({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === "new";
  const blank = { ...blankPost, date: new Date().toISOString().slice(0, 10) };
  const post = isNew ? blank : (await getDB()).posts.find((p) => p.id === id);
  if (!post) notFound();

  return (
    <>
      <PageTitle title={isNew ? "Новая статья" : "Редактирование"} sub={isNew ? undefined : `/ratgeber/${post.slug}`} />
      <PostForm post={post} isNew={isNew} />
    </>
  );
}
