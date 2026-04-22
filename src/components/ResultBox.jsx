function ResultBox(props){
  var d = props.data
  if(!d){
    return null
  }

  return (
    <div className="result">
      <h2 className="result__title">Данные отправлены</h2>

      <p className="result__line"><span>Имя:</span> {d.name}</p>
      <p className="result__line"><span>Email:</span> {d.email}</p>
      <p className="result__line"><span>Пароль:</span> {d.password}</p>
    </div>
  )
}

export default ResultBox
