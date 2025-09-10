import style from "./style/Card.module.css" 
export default function Card(){
    return(
        <div className={style.container} >
            <img style={{width:"auto",height:'400px'}} src="https://i.pinimg.com/originals/ba/94/64/ba9464145eba8762f6286a3c8387c951.jpg" alt="" />
            <div className={style.content}>
                <h1 className={style.texto}>Pôster Star Wars (1977)</h1>
                <p className={style.texto}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora nemo corporis eligendi maiores doloremque non accusantium praesentium aliquam cum ea natus cupiditate atque amet, vero, aspernatur tempore inventore est minus magnam. Suscipit provident laborum ullam?</p>
                <button className={style.texto+' '+style.button}>Comprar agora!</button>
            </div>
        </div>
    )
}