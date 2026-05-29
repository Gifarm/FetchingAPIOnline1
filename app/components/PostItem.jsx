"use client";

import React, { useState, useEffect } from "react";

export default function PostItem({ post, onDelete }) {
  return (
    <>
      <div className="border rounded-lg p-4 hover:shadow-md transition bg-white">
        <h3 className="font-semibold text-lg mb-3">{post.title}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-3">{post.body}</p>

        <div className="flex justify-between items-center text-xs text-gray-400">
          <span> User ID : {post.userId}</span>

          <button
            className="text-red-500 hover:text-red-700 font-medium"
            onClick={() => onDelete?.(post.id)}
          >
            Hapus
          </button>
        </div>
      </div>
    </>
  );
}
