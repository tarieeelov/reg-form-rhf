function Field(props){
  var err = props.error

  return (
    <div className="reg-form__group">
      <label className="reg-form__label" htmlFor={props.name}>{props.label}</label>
      <input
        id={props.name}
        className={err ? 'reg-form__input reg-form__input_error' : 'reg-form__input'}
        type={props.type}
        placeholder={props.placeholder}
        {...props.register(props.name,props.rules)}
      />
      {err ? <p className="reg-form__error">{err.message}</p> : null}
    </div>
  )
}

export default Field
