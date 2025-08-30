import StatsContainer, { StatsContainerProps } from './StatsContainer'
import { render, screen } from '@testing-library/react'
import { expect } from 'vitest'

const statisticsMock: StatsContainerProps = {
  totalRepos: 25,
  followers: 100,
  following: 50,
  gists: 10
}
 
describe('StatsContainer component', () => {

    test('renders all stats cards with correct values', () => {
        const props = {...statisticsMock}
        render(<StatsContainer {...props} />)

        expect(screen.getByText('Total Repositories')).toBeInTheDocument()
        expect(screen.getByText('25')).toBeInTheDocument()

        expect(screen.getByText('Followers')).toBeInTheDocument()
        expect(screen.getByText('100')).toBeInTheDocument()

        expect(screen.getByText('Following')).toBeInTheDocument()
        expect(screen.getByText('50')).toBeInTheDocument()

        expect(screen.getByText('Gists')).toBeInTheDocument()
        expect(screen.getByText('10')).toBeInTheDocument()
    })
})
