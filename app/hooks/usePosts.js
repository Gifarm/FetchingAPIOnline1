"use client";

import React, { useState, useEffect, useCallback } from "react";

import { api } from "../lib/api";

export function usePosts(initialSearch = "") {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState(initialSearch);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const limit = 10;

  const fetchPosts = useCallback(
    async (pageNum, searchTerm = search) => {
      if (loading) return;

      setLoading(true);

      try {
        const data = await api.getPosts(pageNum, limit, searchTerm);

        if (pageNum === 1) {
          setPosts(data);
        } else {
          setPosts((prev) => [...prev, ...data]);
        }

        if (data.length < limit) {
          setHasMore(false);
        }
      } catch (err) {
        console.error("error fetching posts", err);
      } finally {
        setLoading(false);
      }
    },
    [loading, search],
  );

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setPage(1);
    setHasMore(true);
    fetchPosts(1);
  }, [search]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchPosts(nextPage);
    }
  }, [loading, hasMore, page, fetchPosts]);

  const addPost = async (postData) => {
    const newPost = await api.createPost(postData);
    setPosts((prev) => [newPost, ...prev]);
    return newPost;
  };

  const removePost = async (id) => {
    const succes = await api.deletePost(id);

    if (succes) {
      setPosts((prev) => prev.filter((p) => p.id !== id));
    }

    return succes;
  };

  return {
    posts,
    loading,
    hasMore,
    search,
    setSearch,
    loadMore,
    addPost,
    removePost,
    refresh: () => fetchPosts(1),
  };
}
