import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001';

export interface Blog {
    id: string; // json-server uses/can use strings or numbers, sample showed 1 (number) but db.json showed "1" (string) in user request (wait, user request sample showed `id: 1`, but db.json showed `"id": "1"`). I will treat as string to be safe or use string | number. db.json showed strings.
    title: string;
    category: string[];
    description: string;
    date: string;
    coverImage: string;
    content: string;
}

export type CreateBlogInput = Omit<Blog, 'id'>;

export const api = {
    getBlogs: async (): Promise<Blog[]> => {
        const response = await axios.get(`${API_BASE_URL}/blogs`);
        return response.data;
    },

    getBlogById: async (id: string): Promise<Blog> => {
        const response = await axios.get(`${API_BASE_URL}/blogs/${id}`);
        return response.data;
    },

    createBlog: async (blog: CreateBlogInput): Promise<Blog> => {
        const response = await axios.post(`${API_BASE_URL}/blogs`, blog);
        return response.data;
    }
};
