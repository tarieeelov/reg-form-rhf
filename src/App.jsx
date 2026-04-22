import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './App.css'
import Field from './components/Field'
import ResultBox from './components/ResultBox'

function App(){
  var s = useState(null)
  var res = s[0]
  var setRes = s[1]

  var f = useForm()
  var register = f.register
  var handleSubmit = f.handleSubmit
  var errors = f.formState.errors
  var reset = f.reset
  var getValues = f.getValues

  function send(data){
    setRes({
      name: data.name,
      email: data.email,
      password: data.password
    })

    toast.success('Успешная регистрация')
    reset()
  }

  return (
    <div className="page">
      <div className="card">
        <h1 className="card__title">Регистрация пользователя</h1>

        <form className="reg-form" onSubmit={handleSubmit(send)}>
          <Field
            label="Имя"
            type="text"
            name="name"
            placeholder="Введите имя"
            register={register}
            rules={{ required: 'Поле имя обязательно' }}
            error={errors.name}
          />

          <Field
            label="Email"
            type="email"
            name="email"
            placeholder="example@mail.com"
            register={register}
            rules={{
              required: 'Поле email обязательно',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Введите корректный email'
              }
            }}
            error={errors.email}
          />

          <Field
            label="Пароль"
            type="password"
            name="password"
            placeholder="Минимум 6 символов"
            register={register}
            rules={{
              required: 'Поле пароль обязательно',
              minLength: {
                value: 6,
                message: 'Пароль должен быть минимум 6 символов'
              }
            }}
            error={errors.password}
          />

          <Field
            label="Подтверждение пароля"
            type="password"
            name="confirmPassword"
            placeholder="Повторите пароль"
            register={register}
            rules={{
              required: 'Подтвердите пароль',
              validate: function(v){
                if(v !== getValues('password')){
                  return 'Пароли не совпадают'
                }
                return true
              }
            }}
            error={errors.confirmPassword}
          />

          <button className="reg-form__btn" type="submit">Отправить</button>
        </form>
      </div>

      <ResultBox data={res} />

      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
      />
    </div>
  )
}

export default App
