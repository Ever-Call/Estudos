import PropTypes from "prop-types"

export default function Comments({comments}){
  return(
    <div className="comments">
      {comments.map(comment => (
        <div key={comment.id}>
          <p>Em {comment.time}</p>
          <p>{comment.email}</p>
          <p>{comment.text}</p>
        </div>
      ))}
    </div>
  )
}

Comments.proptypes ={
  comments: PropTypes.array
}