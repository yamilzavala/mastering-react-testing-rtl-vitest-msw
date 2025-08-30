import { render, screen } from '@testing-library/react'
import StatsCard from '@/components/user/StatsCard'


describe('StatsCard component', () => {

    test('Render StatsCard with a title "Total Users" and count 42', () => {
        render(<StatsCard title='Total Users' count={42} />)
        expect(screen.getByText('Total Users')).toBeInTheDocument()
        expect(screen.getByText('42')).toBeInTheDocument()
    })

    test('Render StatsCard with a title "Active Sessions" and count 0', () => {
        render(<StatsCard title='Active Sessions' count={0} />)
        expect(screen.getByText('Active Sessions')).toBeInTheDocument()
        expect(screen.getByText('0')).toBeInTheDocument()
    })

    test('Render StatsCard with a title "Total Views" and count 1000000', () => {
        render(<StatsCard title='Total Views' count={1000000} />)
        expect(screen.getByText('Total Views')).toBeInTheDocument()
        expect(screen.getByText('1000000')).toBeInTheDocument()
    })
})