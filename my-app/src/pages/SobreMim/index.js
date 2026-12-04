import './SobreMim.css'

// Edite estes dados com as suas informações
const usuario = {
    nome: 'Marcelo I. Campos',
    usuarioGithub: 'marceloicampos',
    descricao: 'Desenvolvedor em formação, estudando React e Next.js nos projetos da DIO.',
    tecnologias: ['JavaScript', 'React', 'Next.js', 'TypeScript', 'CSS'],
}

export default function SobreMim() {
    const { nome, usuarioGithub, descricao, tecnologias } = usuario
    const githubUrl = `https://github.com/${usuarioGithub}`

    return (
        <div className="App">
            <main className="App-header">
                <img
                    src={`${githubUrl}.png`}
                    alt={`Foto de perfil de ${nome}`}
                    className="SobreMim-avatar"
                />
                <h1>Sobre mim</h1>
                <h2 className="SobreMim-nome">{nome}</h2>
                <p className="SobreMim-descricao">{descricao}</p>

                <section aria-labelledby="tecnologias-titulo">
                    <h3 id="tecnologias-titulo">Tecnologias</h3>
                    <ul className="SobreMim-tecnologias">
                        {tecnologias.map((tecnologia) => (
                            <li key={tecnologia}>{tecnologia}</li>
                        ))}
                    </ul>
                </section>

                <a className="App-link" href={githubUrl} target="_blank" rel="noopener noreferrer">
                    github.com/{usuarioGithub}
                </a>

                <a className="App-link SobreMim-voltar" href="/">
                    ← Voltar para a página principal
                </a>
            </main>
        </div>
    )
}
