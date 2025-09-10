import Game from "./components/Games"
import NewGameForm from "./components/NewGameForm"
import useGameCollection from "./hooks/useGameCollection"

export default function App(){
  const {games, addGame, removeGame} = useGameCollection()

  return(
    <div id="app">
      <h1>Biblioteca de Jogos</h1>
      <NewGameForm addGame={addGame}/>
      {/* mostrar biblioteca */}
      <div className="games">
        {games.length>0 ? games.map(game => (
          <Game 
            key={game.id} 
            title={game.title} 
            cover={game.cover} 
            onRemove={()=>removeGame(game.id)} // isto serve para evitar uma execução imediata, pois queremos que a função execute depois de um evento
          />
        )):(
          <h2>Parece que ainda não tem nada aqui. Tente adicionar alguns jogos!</h2>
        )}
      </div>
    </div>
  )
}