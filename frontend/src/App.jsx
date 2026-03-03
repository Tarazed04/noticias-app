import { useEffect, useState } from 'react'
import './App.css'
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
        <div key={noticia.id} className="noticia">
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