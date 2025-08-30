import {http, HttpResponse} from 'msw';
import { type Post } from '../hooks/usePosts';

//http intercep the request and response another response with help from HttpResponse


//mock url
const url = 'http://localhost:4000/posts';

//mock response
export let posts: Post[] = [
    {
        id: '1',
        title: 'First Post',
        likes: 5,
    },
    {
        id: '2',
        title: 'Second Post',
        likes: 10,
    }
]

//interceps
export const handlers = [
    http.get(url, async () => {
       return HttpResponse.json(posts)
    }),
    http.post(url, async ({request}) => {
        const newPost = (await request.json()) as Post; // <- lee el body del request
        newPost.id = Date.now().toString() 
        posts.push(newPost)
        return HttpResponse.json(newPost, {status: 201})
    }),
    http.put(`${url}/:id`, async ({params, request}) => {
        const {id} = params; // <- viene de la URL, ej: /posts/2
        const updatedPost = (await request.json()) as Post; // <- body con datos nuevos
        const index = posts.findIndex((post) => post.id === id);
        posts[index] = updatedPost;
        return HttpResponse.json(updatedPost, {status: 200})
    }),
    http.delete(`${url}/:id`, async ({params}) => {
        const {id} = params;
        posts = posts.filter(item => item.id !== id)
        return HttpResponse.json(null, {status: 202})
    })
]

// error handler
export const getErrorHandler = [
    http.get(url, async () => {
        return HttpResponse.json({message: 'Failed to fetch posts'}, {status: 500})
    })
]

export const createErrorHandler = [
    http.post(url, async () => {
        return HttpResponse.json({message: 'Failed to create posts'}, {status: 400})
    })
]

export const updateErrorHandler = [
    http.put(`${url}/:id`, async () => {
        return HttpResponse.json({message: 'Failed to update posts'}, {status: 500})
    })
]

export const deleteErrorHandler = [
    http.delete(`${url}/:id`, async () => {
        return HttpResponse.json({message: 'Failed to delete posts'}, {status: 500})
    })
]

