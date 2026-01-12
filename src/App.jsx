import ExcuseGenerator from './components/ExcuseGenerator'

function App() {
    return (
        <div className="container">
            <header style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
                <h1 className="title-glow">
                    <span className="title-emoji">✨</span> How Antisocial Talk <span className="title-emoji">☁️</span>
                </h1>
                <p style={{ color: 'var(--text-primary)', fontSize: '1rem', margin: '0.5rem 0' }}>
                    Cute excuses for staying in bed. 🛌
                </p>
            </header>

            <main>
                <ExcuseGenerator />
            </main>
        </div>
    )
}

export default App
