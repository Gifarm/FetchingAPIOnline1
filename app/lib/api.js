const BASE_URL = "https://jsonplaceholder.typicode.com";

export const api = {
  getPosts: async (page = 1, limit = 10, search = "") => {
    const start = (page - 1) * limit;
    let url = `${BASE_URL}/posts?_start=${start}&_limit=${limit}`;

    if (search) {
      url += `&title_like=${encodeURIComponent(search)}`;
    }
    console.log(url);
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error("Failed Fetch");
    }
    const data = await res.json();
    return data;
  },

  getPostById: async (id) => {
    const res = await fetch(`${BASE_URL}/posts/${id}`);
    if (!res.ok) {
      throw new Error("Post not Found");
    }

    return res.json();
  },

  createPost: async (postData) => {
    const res = await fetch(`${BASE_URL}/posts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(postData),
    });
    return res.json();
  },
  updatePost: async (id, postData) => {
    const res = await fetch(`${BASE_URL}/posts/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(postData),
    });
    return res.json();
  },
  deletePost: async (id) => {
    const res = await fetch(`${BASE_URL}/posts/${id}`, {
      method: "DELETE",
    });
    return res.ok; //because return boolean,data really delete
  },
};
