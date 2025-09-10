import PropTypes from 'prop-types';

export default function Form({handleSubmit, setValueEmail, setValueText, email, text}){
  return(
    <form onSubmit={handleSubmit}>
      <h2>Seção de Comentários</h2>
      <label htmlFor="email">Email:</label>
      {/* // a arrow function de baixo, a linha 9, retorna undefined, mas conseguimos setar um valor no email */}
      <input type="text" id="email" value={email} onChange={(ev)=> setValueEmail(ev.target.value)} />
      <label htmlFor="comment">Comentário:</label>
      <textarea rows="6" cols="10" id="comment" value={text} onChange={(ev) => setValueText(ev.target.value)}></textarea>
      <button type="submit">Enviar Comentário</button>
    </form>
  )
}

Form.proptypes ={
  handleSubmit: PropTypes.func,
  setValueEmail: PropTypes.func,
  setValueText: PropTypes.func,
  email: PropTypes.string,
  text: PropTypes.string
}