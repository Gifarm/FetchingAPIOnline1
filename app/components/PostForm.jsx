"use client";

import React, { useState, useEffect } from "react";

export default function PostForm({ onSubmit, onCancel }) {
  const [form, setForm] = useState({
    title: "",
    body: "",
    userId: 1,
  });

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) return;

    setSubmitting(true);
    try {
      await onSubmit?.(form);
      setForm({ title: "", body: "", userId: 1 });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <form
        action=""
        className="space-y-4 mb-5 p-4 border rounded-lg bg-gray-500"
      >
        <h4 className="font-medium">Tambah Post Baru</h4>

        <input
          type="text"
          placeholder="Title..."
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          disabled={submitting}
        />
        <textarea
          type="text"
          placeholder="Input post..."
          value={form.body}
          onChange={(e) => setForm({ ...form, body: e.target.value })}
          className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          disabled={submitting}
        />

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={submitting || !form.title.trim()}
            className="px-4 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? "Keep.." : "Save"}
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-3 py-2 border rounded hover:bg-gray-100"
            >
              Batal
            </button>
          )}
        </div>
      </form>
    </>
  );
}
