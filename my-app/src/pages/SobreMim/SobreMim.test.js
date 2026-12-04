import { render, screen } from '@testing-library/react'
import SobreMim from '.'

test('renderiza o título da página Sobre mim', () => {
    render(<SobreMim />)
    expect(screen.getByRole('heading', { name: /sobre mim/i })).toBeInTheDocument()
})

test('possui link para voltar à página principal', () => {
    render(<SobreMim />)
    const link = screen.getByRole('link', { name: /voltar para a página principal/i })
    expect(link).toHaveAttribute('href', '/')
})
