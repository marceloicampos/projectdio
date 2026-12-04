import { render, screen } from '@testing-library/react'
import App from './App'

test('renders learn react link', () => {
    render(<App />)
    const linkElement = screen.getByText(/learn react/i)
    expect(linkElement).toBeInTheDocument()
})

test('possui link para a página Sobre mim', () => {
    render(<App />)
    const link = screen.getByRole('link', { name: /sobre mim/i })
    expect(link).toHaveAttribute('href', '/sobre_mim')
})
