import Form from "./components/Form"
import Comments from "./components/Comments"
import useFunctions from "./hooks/useFunctions"

function App() {
  const {email,setEmail,text,setText,comments,handleSubmit}= useFunctions()
  
  return (
    <div id="app">
      <Form 
        email={email} 
        handleSubmit={handleSubmit} 
        setValueEmail={setEmail} 
        setValueText={setText} 
        text={text}
      />
      <hr />
      <Comments comments={comments}/>
    </div>
  )
}

export default App
