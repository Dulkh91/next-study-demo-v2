"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useFetch, type Post } from "@/stores/useFetch";

export default function PostDetail({ id }: { id: string }) {
  const getPostById = useFetch((state) => state.getPostById);
  const postId = Number(id);
  const hasInvalidId = !Number.isInteger(postId) || postId < 1;
  const [post, setPost] = useState<Post | null>(null);
  const [loadedId, setLoadedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCurrent = true;
    if (hasInvalidId) return;

    getPostById(postId).then((result) => {
      if (!isCurrent) return;
      setPost(result);
      setError(result ? null : "Could not find this post.");
      setLoadedId(id);
    });

    return () => {
      isCurrent = false;
    };
  }, [getPostById, hasInvalidId, postId, id]);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12 sm:py-16">
      <Link
        href="/posts"
        className="inline-flex items-center gap-2 text-sm font-medium text-blue-700 transition hover:text-blue-900"
      >
        <span aria-hidden="true">←</span> Back to posts
      </Link>

      <article className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        {hasInvalidId ? (
          <div role="alert">
            <p className="text-sm font-semibold uppercase tracking-wider text-rose-600">
              Unable to load post
            </p>
            <h1 className="mt-3 text-2xl font-bold text-slate-900">Post {id}</h1>
            <p className="mt-3 text-slate-600">Post not found.</p>
          </div>
        ) : loadedId !== id ? (
          <p className="animate-pulse text-slate-500" role="status">
            Loading post…
          </p>
        ) : error ? (
          <div role="alert">
            <p className="text-sm font-semibold uppercase tracking-wider text-rose-600">
              Unable to load post
            </p>
            <h1 className="mt-3 text-2xl font-bold text-slate-900">Post {id}</h1>
            <p className="mt-3 text-slate-600">{error}</p>
          </div>
        ) : post ? (
          <>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Post #{post.id}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">
              {post.title}
            </h1>
            <div className="my-8 border-t border-slate-200" />
            <p className="whitespace-pre-line text-base leading-8 text-slate-700">
              {post.body}
            </p>
          </>
        ) : null}
      </article>
    </main>
  );
}
