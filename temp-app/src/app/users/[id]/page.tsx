import { Suspense } from "react";
import type { Post } from "@/types";
import UserPosts from "@/features/posts/UserPosts";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

async function fetchUserPosts(userId: string): Promise<Post[]> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  return res.json();
}

type Props = {
  params: Promise<{ id: string }>
}

export default async function UserPostsPage({ params }: Props) {
  const { id } = await params;
  const posts = await fetchUserPosts(id);

  return (
    <div className="min-h-screen bg-[#F8F9FA] py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <Link href="/users" className="inline-flex items-center text-teal-600 hover:text-teal-700 font-medium mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Users
        </Link>
        
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">User Posts</h1>
          <p className="text-slate-500">Viewing posts for user #{id}</p>
        </div>
        
        <Suspense fallback={<div className="text-center py-20 text-slate-500 font-medium">Loading posts...</div>}>
          <UserPosts initialPosts={posts} userId={Number(id)} />
        </Suspense>
      </div>
    </div>
  );
}
