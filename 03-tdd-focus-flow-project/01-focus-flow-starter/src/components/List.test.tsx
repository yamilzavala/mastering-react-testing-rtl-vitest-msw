import {render, screen, logRoles } from '@testing-library/react';
import List from './List'
import userEvent, {UserEvent} from '@testing-library/user-event'
import { type Item } from '../utils';

describe('List component', () => {
    const mockList: Item[] = [
        {
            id: '1',
            title: 'tak 1',
            description: 'desc 1',
            category: 'urgent'
        },
        {
             id: '2',
            title: 'tak 2',
            description: 'desc 2',
            category: 'low'
        },
    ]
    let user: UserEvent;
    const mockDelete = vi.fn();

    beforeEach(() => {
        user = userEvent.setup();
    })

    test('renders the Flow Board heading', () => {
        const {container} = render(<List items={mockList} onDelete={mockDelete}/>)
        logRoles(container)
        expect(screen.getByRole('heading', {level: 2, name: /flow board/i})).toBeInTheDocument()
    })

    test('list items exist in the document', () => {
        render(<List items={mockList} onDelete={mockDelete}/>)
        expect(screen.getAllByRole('article')).toHaveLength(2);
    })

    test('list empty', () => {
        render(<List items={[]} onDelete={mockDelete}/>)
        expect(screen.queryAllByRole('article')).toHaveLength(0);
    })
})