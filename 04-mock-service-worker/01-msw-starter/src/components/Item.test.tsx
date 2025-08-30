import {render, screen} from '@testing-library/react'
import Item from './Item'
import userEvent, {UserEvent} from '@testing-library/user-event'
import { Post } from '../hooks/usePosts';

const mockItem: Post = {
      id: "1",
      title: "task 1",
      likes: 10
    };

const mockOnLike = vi.fn()
const mockOnDelete = vi.fn();

const customRender = () => {
    render(<Item post={mockItem} onDelete={mockOnDelete} onLike={mockOnLike}/>)
}

const getFormElements = () => ({
    titleHeader: screen.getByRole('heading', {level: 3, name: /task 1/i}),
    deleteBtn: screen.getByRole('button', {name: /delete/i}),
    likeBtn: screen.getByText(`👍 ${mockItem.likes}`),
})

describe('ItemComponent', () => {
    let user: UserEvent;

    beforeEach(() => {
        vi.clearAllMocks()
        mockOnLike.mockClear()
        mockOnDelete.mockClear()
        user = userEvent.setup();
        customRender()
    })

    test('renders post title correctly', () => {
        const {titleHeader} = getFormElements()
        expect(titleHeader).toBeInTheDocument()
    })

    test('displays correct number of likes', async () => {
        const {likeBtn} = getFormElements()
        expect(likeBtn).toBeInTheDocument()
    })
    
    test('calls onLike when like button is clicked', async () => {
        const {likeBtn} = getFormElements()
        await user.click(likeBtn)
        expect(mockOnLike).toHaveBeenCalledOnce()
        expect(mockOnLike).toHaveBeenCalledWith(mockItem.id)
    })

    test('calls onDelete when delete button is clicked', async () => {
        const {deleteBtn} = getFormElements()
        await user.click(deleteBtn)        
        expect(mockOnDelete).toHaveBeenCalledTimes(1)
        expect(mockOnDelete).toHaveBeenCalledWith(mockItem.id)
        
    })

})