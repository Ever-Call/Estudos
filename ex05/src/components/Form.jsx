export default function Form({handleSubmit}){
  return(
    <form onSubmit={handleSubmit}>
      <h2>Seção de Comentários</h2>
      <label htmlFor="email">Email:</label>
      <input type="text" id="email" value={email} onChange={(ev)=> setEmail(ev.target.value)} />// a arrow function function retorna undefined, mas conseguimos setar um valor no email
      <label htmlFor="comment">Comentário:</label>
      <textarea rows="6" cols="10" id="comment" value={text} onChange={(ev) => setText(ev.target.value)}></textarea>
      <button type="submit">Enviar Comentário</button>
    </form>
  )
}