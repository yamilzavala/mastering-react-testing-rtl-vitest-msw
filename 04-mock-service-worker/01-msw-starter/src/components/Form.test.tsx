import {render, screen} from '@testing-library/react'
import Form from './Form'
import userEvent, {UserEvent} from '@testing-library/user-event'

const onSubmitMock = vi.fn()

const customRender = () => {
    render(<Form onSubmit={onSubmitMock}/>)
}

export const getFormElements = () => ({
    titleInput: screen.getByRole('textbox', {name: /title/i}),
    submitBtn: screen.getByRole('button', {name: /add post/i}),
})

const emulateAddTask = async (user: UserEvent) => {
    const {titleInput, submitBtn} = getFormElements()
    await user.type(titleInput, 'Title test')
    await user.click(submitBtn)
}

describe('Form component', () => {
    let user: UserEvent;    

    beforeEach(() => {
        vi.clearAllMocks()
        onSubmitMock.mockClear()

        user = userEvent.setup();
        customRender()
    })

    test('renders correctly', () => {
        const {titleInput, submitBtn} = getFormElements() 
        expect(titleInput).toHaveValue('')
        expect(submitBtn).toBeInTheDocument()
    })

    test('updates input value on change', async () => {
        const {titleInput} = getFormElements() 
        await user.type(titleInput, 'Test content')
        expect(titleInput).toHaveValue('Test content')
    })

    test('requires title input before submission', async () => {
        const {submitBtn} = getFormElements() 
        await user.click(submitBtn)
        expect(onSubmitMock).not.toHaveBeenCalled()
    })

    test('submits the form with correct data', async () => {
        const {titleInput} = getFormElements() 
        await emulateAddTask(user)
        expect(titleInput).toHaveValue('')
        expect(onSubmitMock).toHaveBeenCalledWith({
            likes: 0,
            title: 'Title test' 
        })
    })
})