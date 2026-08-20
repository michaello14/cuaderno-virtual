import PostForm from "@/components/admin/PostForm";

import { createPost } from "../../actions";

export default function NewPostPage() {
  return (
    <>
      <header className="mb-8 border-b border-rule pb-5">
        <h1 className="display text-3xl text-ink">
          Nueva publicación
        </h1>
        <p className="mt-1 text-sm text-ink-soft">
          Elige dónde aparece y adjunta el material.
        </p>
      </header>

      <PostForm action={createPost} submitLabel="Publicar" />
    </>
  );
}
