import { useContext, useState } from 'react'
import Input from '../../form/Input'
import { Link } from 'react-router-dom'
import styles from '../../form/Form.module.css'

// Context

import { Context } from '../../../context/UserContext'

export default function Register() {

    const [user, setUser] = useState({})
    const { register } = useContext(Context)

    function handleOnChange(e) {
        setUser({ ...user, [e.target.name]: e.target.value })
    }

    function handleSubmit(e) {
        e.preventDefault()
        register(user)
    }

    return (
        <section className={styles.form_container}>
            <h1>Registrar</h1>
            <form className={styles.form_container} onSubmit={handleSubmit}>
                <Input
                    text="Nome"
                    type="text"
                    name="name"
                    id="name"
                    placeholder="Digite o seu nome"
                    handleOnChange={handleOnChange}
                />
                <Input
                    text="E-mail"
                    type="email"
                    name="email"
                    id="email"
                    placeholder="Digite o seu email"
                    handleOnChange={handleOnChange}
                />
                <Input
                    text="Telefone"
                    type="text"
                    name="phone"
                    id="phone"
                    placeholder="Digite o seu telefone"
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
                <Input
                    text="Confirme sua senha"
                    type="password"
                    name="passwordconfirmation"
                    id="passwordconfirmation"
                    placeholder="Digite a confirmação de senha"
                    handleOnChange={handleOnChange}
                />
                <input type="submit" value="Cadastrar" />
            </form>
            <p>Já é cadastrado? <Link to="/login">Clique Aqui!</Link></p>
        </section>
    )
}