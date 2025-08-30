import {render, screen} from '@testing-library/react'
import List from './List'
import userEvent, {UserEvent} from '@testing-library/user-event'

const mockPosts = [
     {
      "id": "1",
      "title": "task 1",
      "likes": 10
    },
    {
      "id": "2",
      "title": "task 2",
      "likes": 15
    },
]

const mockOnLike = vi.fn()
const mockOnDelete = vi.fn();

const customRender = () => {
    render(<List posts={mockPosts} onDelete={mockOnDelete} onLike={mockOnLike}/>)
}

describe('ListComponent', () => {
    let user: UserEvent;

    beforeEach(() => {
        vi.clearAllMocks()
        mockOnLike.mockClear()
        mockOnDelete.mockClear()
        user = userEvent.setup();
    })

    test('renders correct number of articles', () => {
        customRender()
        expect(screen.getAllByRole('article')).toHaveLength(2)
    })

    test('renders empty list when no posts provided', () => {
        render(<List posts={[]} onDelete={mockOnDelete} onLike={mockOnLike}/>)
        expect(screen.queryAllByRole('article')).toHaveLength(0)
    })
})