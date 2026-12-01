function Spinner({ bootstrapClassName }) {
    return <div className={`spinner-border ${bootstrapClassName}`} role="status">
        <span className="visually-hidden">Loading...</span>
    </div>
}

export default Spinner;