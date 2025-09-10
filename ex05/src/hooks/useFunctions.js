// import { useState } from "react" // precimas importar o useState do react!!!

// export default function useFunctions(){
//   const [email, setEmail]= useState('')
//   const [text, setText]= useState('')
//   const [comments, setComments]=useState([])

//   function sendComment({email,text}){
//     const id = Math.floor(Math.random() * 100000)
//     // new Date() precisa do toLocaleString() para que o React possa renderizar. pois new Date() retorna um objeto dentro de objeto eu acho
//     const time = new Date().toLocaleString() 
//     const comment = {email,text,id,time}
//     setComments([...comments,comment].reverse()) // invertemos a ordem da nossa array
//   }

//   function handleSubmit(ev){
//     ev.preventDefault()
//     sendComment({email, text})
//     setEmail('')
//     setText('')
//   }
//   return {email,setEmail,text,setText,comments,setComments,sendComment,handleSubmit}
// }