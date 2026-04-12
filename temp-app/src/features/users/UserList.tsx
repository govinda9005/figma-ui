"use client";

import React, { useState, useMemo, useEffect } from "react";
import type { User } from "@/types";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Search, Building2, Mail } from "lucide-react";
import Link from "next/link";

interface UserListProps {
  initialUsers?: User[];
}

export default function UserList({ initialUsers }: UserListProps) {
  const [users, setUsers] = useState<User[]>(initialUsers || []);
  const [search, setSearch] = useState("");
  const [apiIsLoading, setApiIsLoading] = useState(!initialUsers);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // If not seeded by SSR, fetch client side
    if (!initialUsers) {
      const fetchData = async () => {
        try {
          setApiIsLoading(true);
          const res = await fetch("https://jsonplaceholder.typicode.com/users");
          if (!res.ok) throw new Error("Something went wrong");
          const data = await res.json();
          setUsers(data);
          setError(null);
        } catch (err) {
          setError("Something went wrong");
        } finally {
          setApiIsLoading(false);
        }
      };
      fetchData();
    }
  }, [initialUsers]);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const s = search.toLowerCase();
      return (
        user.name.toLowerCase().includes(s) ||
        user.email.toLowerCase().includes(s)
      );
    });
  }, [users, search]);

  if (apiIsLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <p className="text-xl font-medium text-slate-500 animate-pulse">
          Loading users...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center py-20">
        <p className="text-xl font-medium text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 relative max-w-md">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <Input
          type="text"
          placeholder="Search by name or email..."
          className="pl-10 h-12 bg-white shadow-sm border-none rounded-2xl"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map((user) => (
          <Card key={user.id} className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl text-slate-800">{user.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pb-6">
              <div className="flex items-center text-slate-600 text-sm">
                <Mail className="w-4 h-4 mr-2 text-teal-500" />
                {user.email}
              </div>
              <div className="flex items-center text-slate-600 text-sm">
                <Building2 className="w-4 h-4 mr-2 text-indigo-500" />
                {user.company.name}
              </div>
            </CardContent>
            <CardFooter className="pt-0">
              <Link href={`/users/${user.id}`} className="w-full">
                <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl">
                  View Posts
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}

        {filteredUsers.length === 0 && (
          <div className="col-span-full text-center py-12 text-slate-500">
            No users found matching "{search}"
          </div>
        )}
      </div>
    </div>
  );
}
