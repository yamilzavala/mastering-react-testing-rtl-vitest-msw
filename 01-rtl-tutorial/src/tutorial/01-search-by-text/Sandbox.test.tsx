import { render, screen } from '@testing-library/react'
import Sandbox from './Sandbox';

describe('01-search-by-text', () => {    
    it('different query methods', async () => {
        //Arrange
         render(<Sandbox />);
         screen.debug();

        // 1. getByText - exact string match - Act
        const header = screen.getByText('React Testing Library Examples')
        //Asert
        expect(header).toBeInTheDocument();

        // 2. phone number renders - Act
        const phoneText = screen.getByText(/\d{3}-\d{3}-\d{4}/)
        //Assert
        expect(phoneText).toBeInTheDocument()

        // 3. error message - Act
        const errorMessage = screen.queryByText('Error message')
        //Assert
        expect(errorMessage).not.toBeInTheDocument();

        // 4. list items - Act
        const listItems = screen.getAllByText(/item 1/i)
        //Asert
        expect(listItems).toHaveLength(3)

        // 5. message appears after delay - Act
        const message = await screen.findByText('Async message')
        //Assert
        expect(message).toBeInTheDocument()
    })
})