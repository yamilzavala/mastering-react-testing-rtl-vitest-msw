import { render, screen, fireEvent, logRoles } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Sandbox from './Sandbox'

describe('04. user events', () => {
    test('count is initially 0', () => {
        const {container} = render(<Sandbox />);
        console.log(screen.debug())
        logRoles(container);

        expect(screen.getByText(/count: 0/i)).toBeInTheDocument()
    })

    test('buttons exist', () => {
        render(<Sandbox />)
 
        const btnInc = screen.getByRole('button', {name: /increase/i});       
        expect(btnInc).toBeInTheDocument();

        const btnDec = screen.getByRole('button', {name: /decrease/i});       
        expect(btnDec).toBeInTheDocument();
    })

    test('count is 1 after clicking the increase with userEvent ', async () => {
        render(<Sandbox />)
 
        const increaseButton = screen.getByRole('button', { name: /increase/i });       
        await userEvent.click(increaseButton);

        expect(screen.getByText(/count: 1/i)).toBeInTheDocument()
    })

    test('count is 1 after clicking the increase with fireEvent ', () => {
        render(<Sandbox />)
 
        const increaseButton = screen.getByRole('button', { name: /increase/i });       
        fireEvent.click(increaseButton);

        expect(screen.getByText(/count: 1/i)).toBeInTheDocument()
    })

    test('count is 0 after clicking the decrease ', async () => {
        render(<Sandbox />)
 
        const btnInc = screen.getByRole('button', {name: /increase/i});   
        const btnDec = screen.getByRole('button', {name: /decrease/i}); 
     
        await userEvent.click(btnInc);
        await userEvent.click(btnDec);

        expect(screen.getByText(/count: 0/i)).toBeInTheDocument()
    })

    test('toggles between unlike and like buttons when clicked', async () => {
        render(<Sandbox />)
 
        const unlikeButton = screen.getByRole('button', { name: 'unlike button' });
        expect(unlikeButton).toBeInTheDocument();    
        expect(
            screen.queryByRole('button', { name: 'like button' })
        ).not.toBeInTheDocument();      

        await userEvent.click(unlikeButton);
        const likeButton = screen.getByRole('button', { name: 'like button' });
        expect(likeButton).toBeInTheDocument()
        expect(screen.queryByRole('button', { name: 'unlike button' })).not.toBeInTheDocument();
    })
})