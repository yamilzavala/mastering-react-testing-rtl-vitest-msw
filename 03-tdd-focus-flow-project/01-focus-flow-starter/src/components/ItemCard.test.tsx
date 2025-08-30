import {render, screen, logRoles } from '@testing-library/react';
import userEvent, {UserEvent} from '@testing-library/user-event'
import ItemCard from './ItemCard';
import { Item } from '../utils';

describe('Form component', () => {
    let user: UserEvent;
    const onDeleteMock = vi.fn()
    const mockItem: Item = {
        id: '1',
        description: 'desc',
        title: 'some title',
        category: 'low'
    }

    beforeEach(() => {
        onDeleteMock.mockClear()
        user = userEvent.setup();
    })
    
    test('verify content', () => {
        const {container} = render(<ItemCard item={mockItem} onDelete={onDeleteMock}/>)
        logRoles(container);

        expect(screen.getByRole('heading', {level: 3, name: /some title/i})).toBeInTheDocument();
        expect(screen.getByRole('article')).toBeInTheDocument();
        expect(screen.getByText(/desc/i)).toBeInTheDocument();
        expect(screen.getByText(/category/i)).toBeInTheDocument();
    })

    test('onDelete check', async () => {
        render(<ItemCard item={mockItem} onDelete={onDeleteMock}/>)

        const deleteBtn = screen.queryByRole('buttom', {name: /delete/i});
        if(deleteBtn) {
            await user.click(deleteBtn);
            expect(deleteBtn).toHaveBeenCalledWith('1')
        }
    })
})
