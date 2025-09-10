import { useState } from "react"

export default function useGameCollection(){
    const[games, setGames] = useState(()=>{
    const storedGames = localStorage.getItem("game-lib")
    if(!storedGames) return [] // se a minha storedGames iniciar vazio então retorna um array vazio, e não executa as linhas de baixo
    const gameArray = JSON.parse(storedGames)
    return gameArray
  })
  

  // setGames(JSON.parse(localStorage.getItem("game-lib")))   ISTO ESTÁ ERRADO, VAI BUGAR NOSSA PAGINA

  const addGame = ({title, cover}) => {
    const id = Math.floor(Math.random()*1000000)
    const game = {id,title,cover}
    setGames(state => {
      const newState =[...state, game] // aqui usam o spread '...', por isso colocam dentro de uma array
      localStorage.setItem("game-lib", JSON.stringify(newState))
      return newState
    }) 
    // console.log(games) parece que o react não atualiza na hora o 'games', fazendo com no console não apareça nada
  }

  const removeGame = (id) => {
    setGames(state => {
      const newState = state.filter(game => game.id !== id)// isto é um exemplo de return implícito
      localStorage.setItem("game-lib", JSON.stringify(newState))
      return newState
    }) 
  }
  return {addGame, games, removeGame}
}