import './App.css'

function App() {
  const handleClick = () => {
    alert('Hi....!')
  }

  return (
    <>
      <h1 className="hello-heading">Hello, World!</h1>
      <button type="button" className="hello-button" onClick={handleClick}>
        Click me to say Hello!
      </button>
    </>
  )
}

export default App
