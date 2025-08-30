import { render, screen, logRoles } from '@testing-library/react';
import userEvent, {UserEvent} from '@testing-library/user-event';
import Sandbox from './Sandbox';
import { getFormElements } from './Form.test.tsx';

describe('Sandbox component', () => {
    const mockOnSubmit = vi.fn()
    let user: UserEvent;

    beforeEach(() => {
        user = userEvent.setup()
        mockOnSubmit.mockClear()
    })

    test('renders Reviews App title', () => {
        const {container} = render(<Sandbox />)
        screen.debug()
        logRoles(container)

        expect(screen.getByRole('heading', {level: 1, name: /reviews app/i})).toBeInTheDocument();    
    })

    test('adds a new review when form is submitted', async () => {
        render(<Sandbox />)
        const {email, textArea, submitBtn, rating} = getFormElements()

        await user.type(email, 'test@example.com')
        await user.selectOptions(rating, '1')
        await user.type(textArea, 'Some valit text to send')
        await user.click(submitBtn)

        expect(screen.getByText('test@example.com')).toBeInTheDocument()
        expect(screen.getByText('Some valit text to send')).toBeInTheDocument()
        expect(screen.getByText('⭐'.repeat(Number(1)))).toBeInTheDocument()
    })
})