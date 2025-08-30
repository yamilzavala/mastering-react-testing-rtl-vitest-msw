import {render, screen, logRoles} from '@testing-library/react';
import Sandbox from './Sandbox';
import userEvent, { UserEvent } from '@testing-library/user-event';

const getFormElements = () => {
    const elements = {
        email: screen.getByRole('textbox', {name: /email address/i}),
        password: screen.getByLabelText('Password'),
        consfirmPassword: screen.getByLabelText('Confirm Password'),
        submitBtn: screen.getByRole('button', { name: /submit/i }),
    }
    return elements
}

describe('05. form testing', () => {
    let user: UserEvent;

    beforeEach(() => {
        user = userEvent.setup();
        render(<Sandbox />)
    })

    it('inputs should be initially empty', () => {        
        // const {container} = render(<Sandbox />)
        // screen.debug()
        // logRoles(container);

        const {email, password, consfirmPassword} = getFormElements();
        expect(email).toHaveValue('')
        expect(password).toHaveValue('')
        expect(consfirmPassword).toHaveValue('')
    })

    it('should be able to type in the input', async () => {
        const {email, password, consfirmPassword} = getFormElements();
        
        await user.type(email, 'test@test.com')
        expect(email).toHaveValue('test@test.com')
        await user.type(password, 'secret')
        expect(password).toHaveValue('secret')
        await user.type(consfirmPassword, 'secret')
        expect(consfirmPassword).toHaveValue('secret')
    })

    it('should show email error if email is invalid', async () => {
         const { email, submitBtn } = getFormElements();
        expect(screen.queryByText(/invalid email/i)).not.toBeInTheDocument();
        await user.type(email, 'invalid');
        await user.click(submitBtn);
        expect(screen.getByText(/invalid email/i)).toBeInTheDocument();
    })

    it('should show password error if password is less than 5 characters', async () => {
        const {password, submitBtn, email} = getFormElements()
        expect(screen.queryByText(/password must be at least 5 characters/i)).not.toBeInTheDocument()

        await user.type(email, 'test@test.com')
        await user.type(password, 'abc')
        await user.click(submitBtn)
        expect(screen.getByText(/password must be at least 5 characters/i)).toBeInTheDocument()
    })

    it('should show error if passwords do not match', async () => {
        const {password, consfirmPassword, submitBtn, email} = getFormElements();
        await user.type(email, 'test@gmail.com')
        await user.type(password, 'secret')
        await user.type(consfirmPassword, 'nosecret')
        await user.click(submitBtn)
        expect(screen.getByText('Passwords do not match')).toBeInTheDocument()
    })

    it('valid inputs show no errors and clear fields', async () => {
        const {password, consfirmPassword, submitBtn, email} = getFormElements();
        await user.type(email, 'test@gmail.com')
        await user.type(password, 'secret')
        await user.type(consfirmPassword, 'secret')
        await user.click(submitBtn)
        expect(screen.queryByText(/invalid email/i)).not.toBeInTheDocument();
        expect(screen.queryByText(/password must be at least 5 characters/i)).not.toBeInTheDocument()
        expect(screen.queryByText('Passwords do not match')).not.toBeInTheDocument()
        expect(email).toHaveValue('')
        expect(password).toHaveValue('')
        expect(consfirmPassword).toHaveValue('')
    })
})

