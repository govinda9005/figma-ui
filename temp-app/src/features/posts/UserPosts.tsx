"use client";

import React, { useState } from "react";
import type { Post } from "@/types";
import { useAppStore } from "@/store/useAppStore";
import { Card, CardTitle, CardContent, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import PostForm from "./PostForm";
import { FileText } from "lucide-react";

interface UserPostsProps {
  initialPosts: Post[];
  userId: number;
}

const POSTS_PER_PAGE = 5;

export default function UserPosts({ initialPosts, userId }: UserPostsProps) {
  const { localPosts } = useAppStore();
  
  const userLocalPosts = localPosts[userId] || [];
  // Merge local posts first, then initial posts from API, ensuring new ones are at top
  const allPosts = [...userLocalPosts, ...initialPosts];

  const [currentPage, setCurrentPage] = useState(1);
  
  const totalPages = Math.ceil(allPosts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const currentPosts = allPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  return (
    <div className="flex flex-col md:flex-row gap-8 items-start">
      {/* Posts List */}
      <div className="flex-1 w-full relative">
        <h2 className="text-xl font-bold mb-6 flex items-center text-slate-800">
          <FileText className="mr-2 text-indigo-500" />
          User Feed
        </h2>
        
        <div className="space-y-4">
          {currentPosts.map((post) => (
            <Card key={`post-${post.id}`} className="hover:border-teal-200 transition-colors">
              <CardHeader className="pb-2">
                <CardTitle className="text-xl text-slate-900 capitalize">{post.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 leading-relaxed">{post.body}</p>
              </CardContent>
            </Card>
          ))}

          {allPosts.length === 0 && (
            <div className="text-slate-500 py-10 text-center bg-white rounded-[32px] shadow-sm">
              No posts found.
            </div>
          )}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-between items-center mt-8">
            <Button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="bg-white text-slate-900 border border-slate-200 hover:bg-slate-50 disabled:bg-transparent"
            >
              Previous
            </Button>
            <span className="text-sm font-medium text-slate-600">
              Page {currentPage} of {totalPages}
            </span>
            <Button 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="bg-white text-slate-900 border border-slate-200 hover:bg-slate-50 disabled:bg-transparent"
            >
              Next
            </Button>
          </div>
        )}
      </div>

      {/* Add New Post Form */}
      <div className="w-full md:w-80 md:sticky md:top-8 shrink-0">
        <PostForm userId={userId} />
      </div>
    </div>
  );
}
