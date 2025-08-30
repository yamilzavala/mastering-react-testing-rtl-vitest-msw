import { screen, render, logRoles, getByAltText } from "@testing-library/react";
import Form from "./Form";
import userEvent, { UserEvent } from '@testing-library/user-event';

export const getFormElements = () => {
    const email = screen.getByRole('textbox', {name: /email/i})
    const textArea = screen.getByRole('textbox', {name: /text/i})
    const rating = screen.getByRole('combobox', {name: /rating/i})
    const submitBtn = screen.getByRole('button', {name: /submit/i})

    return {
        email,
        textArea,
        rating,
        submitBtn
    }
}

describe('Form component', () => {
    let user: UserEvent;
    const mockOnSubmit = vi.fn()

    beforeEach(() => {
        user = userEvent.setup();
        mockOnSubmit.mockClear()
    })

    test('renders form elements correctly', () => {
        const {container} = render(<Form onSubmit={mockOnSubmit} />)
        logRoles(container)

        const {email, textArea, submitBtn, rating} = getFormElements()
        expect(email).toHaveValue('')
        expect(textArea).toHaveValue('')
        expect(rating).toHaveValue('')
        expect(submitBtn).toBeInTheDocument()
    })

    test('shows error message when review is too short', async () => {        
        render(<Form onSubmit={mockOnSubmit}/>)

        const {email, textArea, submitBtn, rating} = getFormElements() 

        await user.type(email, 'test@example.com')
        await user.selectOptions(rating, '1')
        await user.type(textArea, 'short')
        await user.click(submitBtn)

        expect(screen.getByText('Review must be at least 10 characters long')).toBeInTheDocument()
        expect(mockOnSubmit).not.toHaveBeenCalled()
    })

    test('submits form with valid data', async () => {        
        render(<Form onSubmit={mockOnSubmit}/>)

        const {email, textArea, submitBtn, rating} = getFormElements() 

        await user.type(email, 'test@example.com')
        await user.selectOptions(rating, '1')
        await user.type(textArea, 'valit message to validate as ok')
        await user.click(submitBtn)
        
        expect(mockOnSubmit).toHaveBeenCalledWith({
            email: 'test@example.com',
            rating: '1',
            text: 'valit message to validate as ok'
        })

        expect(email).toHaveValue('')
        expect(rating).toHaveValue('')
        expect(textArea).toHaveValue('')
    })
})
