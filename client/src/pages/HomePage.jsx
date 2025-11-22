import React, { useState, useEffect } from "react";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";
import EditPostModal from "../components/EditPostModal";

const HomePage = () => {
    const { user } = useAuth();
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [category, setCategory] = useState("General");
    const [formError, setFormError] = useState("");

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPost, setEditingPost] = useState(null);

    const fetchPosts = async () => {
        try {
            setLoading(true);
            const res = await api.get("/posts");
            setPosts(res.data);
            setError("");
        } catch (err) {
            setError("Failed to fetch posts.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleCreatePost = async (e) => {
        e.preventDefault();
        if (!title || !content) return setFormError("Title and Content required.");

        try {
            const res = await api.post("/posts", { title, content, category });
            const newPost = { ...res.data, user: { username: user.username } };
            setPosts([newPost, ...posts]);
            setTitle("");
            setContent("");
            setCategory("General");
            setFormError("");
        } catch (err) {
            setFormError("Failed to create post.");
        }
    };

    const handleDeletePost = async (id) => {
        if (!window.confirm("Delete this post?")) return;
        try {
            await api.delete(`/posts/${id}`);
            setPosts(posts.filter((p) => p._id !== id));
        } catch (err) {
            setError("Failed to delete post.");
        }
    };

    const openEditModal = (post) => {
        setEditingPost(post);
        setIsModalOpen(true);
    };

    const handleUpdatePost = (updatedPost) => {
        setPosts(posts.map((p) => (p._id === updatedPost._id ? updatedPost : p)));
    };

    return (
        <div className="font-lora text-[#8b1c2e] bg-[#ffe6ec] min-h-screen p-6 sm:p-10 transition-all duration-300">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
                
                {user && (
                    <div className="md:col-span-1">
                        <div className="bg-[#fff0f4] p-6 rounded-2xl shadow-lg border border-[#f7b7c6] sticky top-8">
                            <h3 className="font-playfair text-3xl text-[#8b1c2e] mb-4">
                                ✏️ Create a New Note
                            </h3>

                            <form onSubmit={handleCreatePost} className="space-y-5">
                                {formError && (
                                    <p className="text-red-600 text-sm">{formError}</p>
                                )}

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Title
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full border-b border-[#cc7582] bg-transparent py-2 focus:outline-none focus:border-[#8b1c2e] transition-colors"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Content
                                    </label>
                                    <textarea
                                        className="w-full border border-[#f2a7b8] rounded-lg p-3 bg-[#ffe6ec] shadow-inner focus:ring-1 focus:ring-[#8b1c2e] focus:outline-none"
                                        rows="5"
                                        value={content}
                                        onChange={(e) => setContent(e.target.value)}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Category
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full border-b border-[#cc7582] bg-transparent py-2 focus:outline-none focus:border-[#8b1c2e] transition-colors"
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-[#8b1c2e] text-white py-2 rounded-md font-semibold tracking-wide hover:bg-[#6d1423] transition-colors duration-200"
                                >
                                    ❤️ Post Note
                                </button>
                            </form>
                        </div>
                    </div>
                )}

                {/* Post List */}
                <div className={user ? "md:col-span-2" : "md:col-span-3"}>
                    <h2 className="font-playfair text-5xl text-[#8b1c2e] mb-8">
                        The Pink Note Board
                    </h2>

                    {loading && <p>Loading notes...</p>}
                    {error && <p className="text-red-600">{error}</p>}

                    <div className="space-y-8">
                        {posts.map((post) => {
                            const isAuthor = user && post.user && user._id === post.user._id;

                            return (
                                <div
                                    key={post._id}
                                    className="bg-[#fff0f4] p-6 rounded-2xl shadow-md border border-[#f7b7c6] hover:shadow-xl hover:-translate-y-1 transition-all"
                                >
                                    <div className="flex justify-between items-center mb-3">
                                        <span className="text-xs font-semibold text-[#8b1c2e] bg-[#ffb3c1] px-3 py-1 rounded-full">
                                            {post.category}
                                        </span>
                                        <span className="text-sm text-[#8b1c2e] opacity-70">
                                            by {post.user?.username || "Unknown"}
                                        </span>
                                    </div>

                                    <h3 className="font-playfair text-3xl text-[#8b1c2e] mb-3">
                                        {post.title}
                                    </h3>

                                    <p className="text-[#8b1c2e] whitespace-pre-wrap leading-relaxed text-[1.05rem]">
                                        {post.content}
                                    </p>

                                    {isAuthor && (
                                        <div className="mt-4 flex justify-end space-x-4 text-sm">
                                            <button
                                                onClick={() => openEditModal(post)}
                                                className="text-[#8b1c2e] hover:text-[#d63359] transition-colors"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDeletePost(post._id)}
                                                className="text-[#8b1c2e] hover:text-red-700 transition-colors"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {isModalOpen && editingPost && (
                    <EditPostModal
                        post={editingPost}
                        onClose={() => setIsModalOpen(false)}
                        onSave={handleUpdatePost}
                    />
                )}
            </div>
        </div>
    );
};

export default HomePage;

