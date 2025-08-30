import { render, screen } from "@testing-library/react";
import Sandbox from './Sandbox'

describe('02-tdd-example', () => {
    test('should render header', () => {
        //Arrange
        render(<Sandbox />)

        //Act
        const header = screen.getByText(/testing/i)

        //Assert
        expect(header).toBeInTheDocument()
    })
})