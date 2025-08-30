import {render, screen, logRoles} from '@testing-library/react'
import UserCard, { UserCardProps } from './UserCard'
import { expect } from 'vitest'

const userProfileMock: UserCardProps = {
    avatarUrl: 'https://example.com/avatar.jpg',
    name: 'John Doe',
    bio: 'Frontend Developer',
    url: 'https://github.com/johndoe',
}

const userProfileEmptyNameAndBioMock: UserCardProps = {    
    ...userProfileMock,
    name: '',
    bio: '',
}

describe('UserCard component', () => {
    const props = {...userProfileMock}
    const propsEmpty = {...userProfileEmptyNameAndBioMock}

    test('renders user information correctly', () => {
        const {container} = render(<UserCard {...props}/>)
        logRoles(container)

        expect(screen.getByText('John Doe')).toBeInTheDocument()
        expect(screen.getByText('Frontend Developer')).toBeInTheDocument()

        const avatarImage = screen.getByAltText('John Doe');
        expect(avatarImage).toBeInTheDocument();
        expect(avatarImage).toHaveAttribute(
        'src',
        'https://example.com/avatar.jpg'
        );

        const followLink = screen.getByRole('link', { name: /follow/i });
        expect(followLink).toHaveAttribute('href', 'https://github.com/johndoe');
        expect(followLink).toHaveAttribute('target', '_blank');
        expect(followLink).toHaveAttribute('rel', 'noreferrer');
    })

    test('renders user empty name and bio', () => {
        const {container} = render(<UserCard {...propsEmpty}/>)
        logRoles(container)

        expect(screen.getByText('Default Name')).toBeInTheDocument()
        expect(screen.getByText('Passionate about coding and technology.')).toBeInTheDocument()
    })
})