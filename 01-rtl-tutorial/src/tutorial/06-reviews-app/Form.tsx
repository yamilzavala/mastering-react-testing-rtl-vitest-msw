import React, {useState} from 'react'
import {Review} from './Sandbox'

type ReviewProps = {
    onSubmit: (review: Review) => void;
}

const Form = ({onSubmit}: ReviewProps) => {
  const [email, setEmail] = useState('');
  const [rating, setRating] = useState('');
  const [text, setText] = useState('');
  const [textError, setTextError] = useState('');

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    e.preventDefault()
    if(text.length >= 10) {
        const newReview = {email, rating, text};
        onSubmit(newReview);
        setEmail('')
        setRating('')
        setText('')
        setTextError('')
    } else {
        setTextError('Review must be at least 10 characters long')
    }
  }

  return (
    <form className='space-y-4 mb-8'>
        <div>
            {/* email field */}
            <label className='block mb-2' htmlFor="email">Email</label>
            <input required className='w-full border p-2 rounded' type="email" id='email' value={email} onChange={e => setEmail(e.target.value)}/>
        </div>

        <div>
            {/* rating field */}
            <label className='block mb-2' htmlFor="rating">Rating</label>
            <select required className='w-full border p-2 rounded' id='rating' value={rating} onChange={e => setRating(e.target.value)}>
                <option value=''>Select rating</option>
                {[5,4,3,2,1].map((score) => (
                    <option value={score} key={score}>
                        {score} start{score !== 1 ? 's':''}
                    </option>
                ))}
            </select>
        </div>

        <div>
            {/* text field */}
            <label className='block mb-2' htmlFor="text">Text</label>
            <textarea required className='w-full border p-2 rounded' rows={4} id='text' value={text} onChange={e => setText(e.target.value)}/>
        </div>

        {textError && <p className='text-red-500 text-sm mt-1'>{textError}</p>}

        <button className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600' type='button' onClick={handleSubmit}>
            Submit
        </button>
    </form>
  )
}

export default Form