import { Suspense } from "react";
import PostDetail from "./post-detail";

export default function PostDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12 sm:py-16">
          <p className="animate-pulse text-slate-500" role="status">
            Loading post…
          </p>
        </main>
      }
    >
      {params.then(({ id }) => <PostDetail id={id} />)}
    </Suspense>
  );
}
