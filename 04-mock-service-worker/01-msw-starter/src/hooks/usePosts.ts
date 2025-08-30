import axios from "axios";
import { useState } from "react";

export type Post = {
    id: string;
    title: string;
    likes: number;
}

export type PostWithoutId = Omit<Post, 'id'>

const API_URL = 'http://localhost:4000/posts';

export const usePosts = () => {
    const [posts, setPosts] = useState<Post[]>([])
    const [error, setErr] = useState<string>('')

    const fetchPosts = async (): Promise<void> => {
        try {
            const { data } = await axios.get<Post[]>(API_URL)
            console.log(data)
            setPosts(data)
            setErr('')
        } catch (error) {
            setErr('Failed to fetch posts')
        }
    }

    const handleCreatePost = async (postData: PostWithoutId): Promise<void> => {
        try {
            await axios.post(API_URL, { ...postData });
            await fetchPosts()
            setErr('')
        } catch (error) {
            setErr('Failed to create posts')
        }
    }

    const handleLike = async (postId: string): Promise<void> => {
        try {
            const post = posts.find(item => item.id === postId)
            if (!post) {
                setErr('Post not found')
                return;
            }
            await axios.put(`${API_URL}/${postId}`, {
                ...post,
                likes: post.likes + 1
            })
            await fetchPosts()
            setErr('')
        } catch (error) {
            setErr('Failed to update posts')
        }
    }

    const handleDelete = async (postId: string): Promise<void> => {
        try {
            const post = posts.find(item => item.id === postId)
            if (!post) {
                setErr('Post not found')
                return;
            }
            await axios.delete(`${API_URL}/${postId}`)
            await fetchPosts()
            setErr('')
        } catch (error) {
            setErr('Failed to delete posts')
        }
    }

    return {
        posts,
        error,
        fetchPosts,
        handleCreatePost,
        handleLike,
        handleDelete
    }
}