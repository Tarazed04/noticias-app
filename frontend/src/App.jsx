import { useEffect, useState } from 'react'

function App() {
  const [noticias, setNoticias] = useState([])

  useEffect(() => {
    fetch('http://localhost:3001/api/noticias')
      .then(res => res.json())
      .then(data => setNoticias(data))
      .catch(error => console.error(error))
  }, [])

  return (
    <div style={{ padding: '20px' }}>
      <h1>Noticias</h1>

      {noticias.map(noticia => (
        <div key={noticia.id} style={{
          border: '1px solid gray',
          padding: '10px',
          marginBottom: '15px'
        }}>
          <h2>{noticia.titulo}</h2>

          {noticia.imagen && (
            <img 
              src={noticia.imagen} 
              alt="imagen"
              style={{ width: '100%', maxWidth: '300px' }}
            />
          )}

          {noticia.texto && (
            <p>{noticia.texto}</p>
          )}
        </div>
      ))}
    </div>
  )
}

export default App