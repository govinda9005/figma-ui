"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/store/useAppStore";
import { PenTool } from "lucide-react";

const postSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(100),
  body: z.string().min(10, "Body must be at least 10 characters").max(500),
});

type PostFormValues = z.infer<typeof postSchema>;

interface PostFormProps {
  userId: number;
}

export default function PostForm({ userId }: PostFormProps) {
  const { addPost } = useAppStore();
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PostFormValues>({
    resolver: zodResolver(postSchema),
  });

  const onSubmit = (data: PostFormValues) => {
    // Generate a pseudo-random ID for the local post
    const newId = Math.floor(Math.random() * 1000000) + 1000;
    
    addPost(userId, {
      id: newId,
      userId,
      title: data.title,
      body: data.body,
    });
    
    reset();
  };

  return (
    <Card className="bg-white border-2 border-teal-50 shadow-lg">
      <CardHeader className="pb-4 border-b border-slate-50 mb-4">
        <CardTitle className="text-xl flex items-center text-teal-600">
          <PenTool className="w-5 h-5 mr-2" />
          Create Post
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label htmlFor="title" className="block text-sm font-semibold text-slate-700 mb-1.5 shadow-sm">
              Title
            </label>
            <Input
              id="title"
              {...register("title")}
              placeholder="Post title..."
              className={errors.title ? "border-red-400 focus-visible:ring-red-400" : ""}
            />
            {errors.title && (
              <p className="mt-1.5 text-sm text-red-500">{errors.title.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="body" className="block text-sm font-semibold text-slate-700 mb-1.5">
              Content
            </label>
            <textarea
              id="body"
              {...register("body")}
              rows={4}
              placeholder="What's on your mind?"
              className={`flex w-full rounded-2xl border bg-transparent px-3 py-2 text-sm placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none ${
                errors.body ? "border-red-400 focus-visible:ring-red-400" : "border-slate-300 focus-visible:ring-slate-400 focus-visible:border-slate-400"
              }`}
            />
            {errors.body && (
              <p className="mt-1.5 text-sm text-red-500">{errors.body.message}</p>
            )}
          </div>

          <Button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full bg-teal-500 hover:bg-teal-600 shadow-md text-white rounded-xl"
          >
            {isSubmitting ? "Posting..." : "Publish Post"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
