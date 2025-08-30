import {render, screen, logRoles } from '@testing-library/react';
import Form from './Form'
import userEvent, {UserEvent} from '@testing-library/user-event'

export const getFormElements = () => {    
    return {
        title: screen.getByRole('textbox', { name: /title/i }),
        description: screen.getByRole('textbox', { name: /description/i }),
        category: screen.getByRole('combobox', { name: /category/i }),
        btnSubmit: screen.getByRole('button', { name: /add task/i }),
    }
}

describe('Form component', () => {
    let user: UserEvent;
    const onSubmitMock = vi.fn()

    beforeEach(() => {
        onSubmitMock.mockClear()
        user = userEvent.setup();
    })
    
    test('form fields are empty initially', () => {
        const {container} = render(<Form onSubmit={onSubmitMock} />)
        logRoles(container);

        const {title, description, category} = getFormElements();

        expect(title).toHaveValue('')
        expect(description).toHaveValue('')
        expect(category).toHaveValue('')
    })

    test('form submission ok', async () => {
        render(<Form onSubmit={onSubmitMock} />)
        const {title, description, category, btnSubmit} = getFormElements();

        await user.type(title, 'some title')
        await user.type(description, 'some description')
        await user.selectOptions(category, 'urgent')
        await user.click(btnSubmit)

        expect(onSubmitMock).toHaveBeenCalledTimes(1)
        expect(onSubmitMock).toHaveBeenCalledWith({
            title: 'some title',
            description: 'some description',
            category: 'urgent',
        })
        expect(title).toHaveValue('')
        expect(description).toHaveValue('')
        expect(category).toHaveValue('')
    })

    test('form submission empty', async () => {
        render(<Form onSubmit={onSubmitMock} />)
        const {btnSubmit} = getFormElements();

        await user.click(btnSubmit)
        expect(onSubmitMock).not.toHaveBeenCalledWith()
    })
})
