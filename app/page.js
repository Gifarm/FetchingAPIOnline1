"use client";
import React, { useState, useEffect } from "react";

import { usePosts } from "../app/hooks/usePosts";
import SearchBar from "./components/SearchBar";
import PostList from "./components/PostList";
import PostForm from "./components/PostForm";

export default function Home() {
  const [showForm, setShowForm] = useState(false);

  const {
    posts,
    loading,
    hasMore,
    loadMore,
    search,
    setSearch,
    addPost,
    removePost,
  } = usePosts();

  const handleSearch = (value) => {
    setSearch(value);
  };

  const handleCreatePost = async (postData) => {
    await addPost(postData);
    setShowForm(false);
  };
  const handleDeletePost = async (id) => {
    if (confirm("Delete it?")) {
      await removePost(id);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">JSON PlayGround</h1>
          <p className="text-gray-500 text-sm">
            Live Coding : Fetch,Search , Pagination , CRUD
          </p>
          <SearchBar onSearch={handleSearch} />

          <button
            className="mb-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-700 text-sm "
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? "Close Form" : "Create Post"}
          </button>

          {showForm && (
            <PostForm
              onSubmit={handleDeletePost}
              onCancel={() => setShowForm(false)}
            />
          )}

          <PostList
            posts={posts}
            loading={loading}
            hasMore={hasMore}
            onLoadMore={loadMore}
            onDelete={handleDeletePost}
          />
        </header>

        <footer className="text-center mt-8 text-gray-700">
          <p>Belajar Fetching</p>
        </footer>
      </div>
    </main>
  );
}
