import { Suspense } from "react";
import type { User } from "@/types";
import UserList from "@/features/users/UserList";

async function fetchUsers(): Promise<User[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    // Next.js static fetching by default, but we can set revalidate if needed
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }

  return res.json();
}

export default async function UsersPage() {
  const users = await fetchUsers();

  return (
    <div className="min-h-screen bg-[#F8F9FA] py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Users Dashboard</h1>
          <p className="text-slate-500">View and manage system users</p>
        </div>
        
        <Suspense fallback={<div className="text-center py-20 text-slate-500 font-medium">Loading users...</div>}>
          <UserList initialUsers={users} />
        </Suspense>
      </div>
    </div>
  );
}
