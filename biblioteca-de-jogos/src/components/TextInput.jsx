import PropTypes from "prop-types"

TextInput.propTypes = {
	id: PropTypes.string,
	label: PropTypes.string,
	value: PropTypes.string,
	onChange: PropTypes.func
}

export default function TextInput({id, label, value, onChange}){
    return(
			<div>
				<label htmlFor={id}>{label}</label>
				<input 
					type="text" 
					id={id}
					value={value}
					onChange={onChange} 
					// ev -> objeto do evento; ev.target -> o elemento que disparou o evento ; ev.target.value -> o que o usuario digitou
				/>
			</div>
		)
}