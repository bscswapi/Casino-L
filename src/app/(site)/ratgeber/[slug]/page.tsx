import type { Metadata } from "next";
import { postMeta, PostView, type PostParams } from "@/views/post";

export function generateMetadata(props: PostParams): Promise<Metadata> {
  return postMeta("de", props);
}

export default function Page(props: PostParams) {
  return <PostView lang="de" {...props} />;
}
