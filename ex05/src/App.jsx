import { useState } from "react"

function App() {
  const [email, setEmail]= useState('')
  const [text, setText]= useState('')
  const [comments, setComments]=useState([])

  function sendComment({email,text}){
    const id = Math.floor(Math.random() * 100000)
    // new Date() precisa do toLocaleString() para que o React possa renderizar. pois new Date() retorna um objeto dentro de objeto eu acho
    const time = new Date().toLocaleString() 
    const comment = {email,text,id,time}
    setComments([...comments,comment].reverse()) // invertemos a ordem da nossa array
  }

  function handleSubmit(ev){
    ev.preventDefault()
    sendComment({email, text})
    setEmail('')
    setText('')
  }
  
  return (
    <div id="app">
      <form onSubmit={handleSubmit}>
        <h2>Seção de Comentários</h2>
        <label htmlFor="email">Email:</label>
        <input type="text" id="email" value={email} onChange={(ev)=> setEmail(ev.target.value)} />
        <label htmlFor="comment">Comentário:</label>
        <textarea rows="6" cols="10" id="comment" value={text} onChange={(ev) => setText(ev.target.value)}></textarea>
        <button type="submit">Enviar Comentário</button>
      </form>
        <hr />
        <div className="comments">
          {comments.map(comment => (
            <div key={comment.id}>
              <p>Em {comment.time}</p>
              <p>{comment.email}</p>
              <p>{comment.text}</p>
            </div>
          ))}
        </div>
    </div>
  )
}

export default App
