import { render, screen, logRoles } from '@testing-library/react';
import Sandbox from './Sandbox';

describe('03. search by role', () => {
    test('render nav and links items', () => {
        // Arrange
        const { container } = render(<Sandbox />)
        logRoles(container)
        //Assert
        expect(screen.getByRole('navigation')).toBeInTheDocument()
        expect(screen.getByRole('link', {name: 'Home'})).toBeInTheDocument()
        expect(screen.getByRole('link', {name: 'About'})).toBeInTheDocument()
    })

    test('render heading', () => {
        render(<Sandbox />)
        expect(screen.getByRole('heading', {name: 'Main Heading', level: 1})).toBeInTheDocument()
        expect(screen.getByRole('heading', {name: 'Subheading', level: 2})).toBeInTheDocument()
    })

    test('render image', () => {
        render(<Sandbox />)
        expect(screen.getByRole('img', {name: 'Example'})).toBeInTheDocument()
    })

    test('render buttons', () => {
        render(<Sandbox />)
        expect(screen.getByRole('button', {name: 'Submit'})).toBeInTheDocument()
        expect(screen.getByRole('button', {name: 'Cancel'})).toBeInTheDocument()
        expect(screen.getByRole('button', {name: 'Click me'})).toBeInTheDocument()
    })

    test('render async', () => {
        render(<Sandbox />)
        expect( screen.queryByRole('button', {name: 'Error'})).not.toBeInTheDocument()
    })

    test('render async', async () => {
        render(<Sandbox />)
        expect( screen.queryByRole('button', {name: /async button/i})).not.toBeInTheDocument()
        expect( await screen.findByRole('button', {name: /async button/i})).toBeInTheDocument()
    })
})

