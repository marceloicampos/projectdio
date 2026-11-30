export default function Button(props) {
    const { title } = props
    return (
        <div>
            <button className="App-button">{title}</button>
        </div>
    )
}
