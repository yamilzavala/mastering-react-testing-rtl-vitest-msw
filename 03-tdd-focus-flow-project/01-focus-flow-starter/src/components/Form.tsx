import { useState } from "react";
import { type ItemWithoutId, type ItemCategory } from "../utils"

type FormProps = {
    onSubmit: (item: ItemWithoutId) => void;
}

export const ITEM_CATEGORIES = ['urgent', 'important', 'normal', 'low'] as const;

const Form = ({onSubmit}: FormProps) => {
  const [title, setTitle] = useState<string>('')
  const [description, setDescription] = useState<string>('')
  const [category, setCategory] = useState<ItemCategory | ''>('')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(!title || !description || !category) return;
    onSubmit({title, description, category})
    setTitle('')
    setDescription('')
    setCategory('')
  }

  return (
    <div className='max-w-xl'>
      <h2 className='text-xl font-semibold mb-2'>Add New Task</h2>
      <form onSubmit={handleSubmit} className='space-y-4'>
        <div>
          <label htmlFor='title' className='text-sm font-medium leading-none block mb-2'>
            Title
          </label>
          <input 
            id='title'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className='flex h-10 w-full rounded-md border px-3 py-2 text-sm'
          />
        </div>

            <div>
                <label className='text-sm font-medium leading-none block mb-2' htmlFor="description">Description</label>
                <input className='flex h-10 w-full rounded-md border  px-3 py-2 text-sm' type="text" id="description" required value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>

            <div>
                <label className='text-sm font-medium leading-none block mb-2' htmlFor="category">Category</label>
                <select className='flex h-10 w-full rounded-md border  px-3 py-2 text-sm' id="category" onChange={e => setCategory(e.target.value as ItemCategory)} value={category}>
                    <option value=''>Select category</option>
                    {ITEM_CATEGORIES.map(category => (
                        <option key={category}>{category}</option>
                    ))}
                </select>
            </div>

            <button className='rounded text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 h-10 px-4 py-2 ' type="submit">add task</button>
      </form>
    </div>
  )
}

export default Form