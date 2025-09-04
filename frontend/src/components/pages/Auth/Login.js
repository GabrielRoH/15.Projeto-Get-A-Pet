import { useState, useContext } from 'react'
import Input from '../../form/Input'
import { Link } from 'react-router-dom'
import styles from '../../form/Form.module.css'
import { Context } from '../../../context/UserContext'

export default function Login() {
    const [user, setUser] = useState({})
    const { login } = useContext(Context)

    function handleOnChange(e) {
        setUser({ ...user, [e.target.name]: e.target.value })
    }

    function handleSubmit(e) {
        e.preventDefault()
        console.log(user)
        login(user)
    }

    return (
        <section className={styles.form_container}>
            <h1>Logar</h1>
            <form className={styles.form_container} onSubmit={handleSubmit}>
                <Input
                    text="E-mail"
                    type="email"
                    name="email"
                    id="email"
                    placeholder="Digite o seu email"
                    handleOnChange={handleOnChange}
                />
                <Input
                    text="Senha"
                    type="password"
                    name="password"
                    id="password"
                    placeholder="Digite o sua senha"
                    handleOnChange={handleOnChange}
                />
                <input type="submit" value="Entrar" />
            </form>
            <p>Não é cadastrado? <Link to="/register">Clique Aqui!</Link></p>
        </section>
    )
}