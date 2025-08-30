import {render, screen, logRoles} from '@testing-library/react'
import List from './List'
import {Review} from './Sandbox'
import userEvent, { UserEvent } from '@testing-library/user-event';

//mock
const mockReviews: Review[] = [
   {
    email: 'test@example.com',
    rating: '4',
    text: 'Great product!',
  },
  {
    email: 'user@example.com',
    rating: '5',
    text: 'Excellent service',
  },
];

describe('List component', () => {
    let user: UserEvent;
    beforeEach(() => {
        user = userEvent.setup()
        
    })

    test('renders heading', () => {
        const {container} = render(<List reviews={[]} />)
        logRoles(container);

        expect(screen.getByRole('heading', {level: 2, name: /reviews/i})).toBeInTheDocument()
    })

    test('displays "No reviews yet" when reviews array is empty', () => {
        render(<List reviews={[]}/>)
        expect(screen.getByText('No reviews yet')).toBeInTheDocument()
    })

    test('renders reviews correctly when provided', () => {
        render(<List reviews={mockReviews}/>)

        mockReviews.forEach(review => {
            expect(screen.getByText(review.email)).toBeInTheDocument()
            expect(screen.getByText(review.text)).toBeInTheDocument()
            const starts = '⭐'.repeat(Number(review.rating))
            expect(screen.getByText(starts)).toBeInTheDocument()
        })
    })
})