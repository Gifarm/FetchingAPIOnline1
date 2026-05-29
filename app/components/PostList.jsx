"use client";

import React, { useRef, useState, useEffect } from "react";

import PostItem from "../components/PostItem";

export default function PostList({
  posts,
  loading,
  hasMore,
  onLoadMore,
  onDelete,
}) {
  const observerRef = useRef();
  const lastPostRef = useRef();
  useEffect(() => {
    if (!loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore) {
          onLoadMore?.();
        }
      },
      { threshold: 0.5 },
    );
    if (lastPostRef.current) {
      observer.observe(lastPostRef.current);
    }

    return () => observer.disconnect();
  }, [loading, hasMore, onLoadMore]);

  if (!posts.length && !loading) {
    return <p className="text-center text-gray-500">Tidak ada Post</p>;
  }

  return (
    <>
      <div className="space-6">
        {posts.map((post, index) => {
          const isLast = index === posts.length - 1;
          return (
            <div key={post.id} ref={isLast ? lastPostRef : null} className="">
              <PostItem post={post} onDelete={onDelete} />
            </div>
          );
        })}
        {loading && (
          <div className="text-center py-4 text-gray-400">Loading...</div>
        )}
        {!hasMore && posts.length > 0 && (
          <p className="text-center text-sm text-gray-400 py-2">
            all post have been loaded
          </p>
        )}
      </div>
    </>
  );
}
