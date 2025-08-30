import React, { useState } from 'react'
import { PostWithoutId } from '../hooks/usePosts'

type FormProps = {
    onSubmit: (postData: PostWithoutId) => Promise<void>
}

const Form = ({ onSubmit }: FormProps) => {
    const [title, setTitle] = useState('');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!title) {
            return
        }
        onSubmit({ title, likes: 0 })
        setTitle('')
    }

    return (
        <form onSubmit={handleSubmit} className='mb-8'>
            <label className='sr-only' htmlFor="title">Title</label>
            <input
                type="text"
                placeholder='Enter post title'
                className='p-2 border rounded mr-2 w-64'
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
                id='title'
            />
            <button type='submit' className='px-4 py-2 bg-teal-500 text-white rounded'>Add post</button>
        </form>
    )
}

export default Form