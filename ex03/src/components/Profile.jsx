import style from "./profile.module.css"
export default function Profile({avatar, name, bio, email, phone, githubUrl, linkedinUrl, twitterUrl}){
    return(
        <div className={style.profile}>
            <div className={style.avatar}>
                <img src={avatar} style={{height:'140px'}}  />
            </div>
            <h2 className={style.content}>{name}</h2>
            <p className={style.content} >{bio}</p>
            <p className={style.content} >{email}</p>
            <p className={style.content} >{phone}</p>
            <button className={style.button} >{githubUrl}</button>
            <button className={style.button} >{linkedinUrl}</button>
            <button className={style.button} >{twitterUrl}</button>
        </div>
    )
}