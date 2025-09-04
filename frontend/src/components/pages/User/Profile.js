import api from '../../../utils/api'
import { useState, useEffect, useContext } from 'react'
import Input from '../../form/Input'
import formStyles from '../../form/Form.module.css'
import styles from './Profile.module.css'
import { Context } from '../../../context/UserContext'
import useFlashMessage from '../../../hooks/useFlashMessage'
import RoundedImage from '../../layout/RoundedImage'

export default function Profile() {

    const [user, setUser] = useState({})
    const [preview, setPreview] = useState('')
    const [token] = useState(localStorage.getItem('token') || '')
    const { setFlashMessage } = useFlashMessage()

    useEffect(() => {
        api.get('/users/checkuser', {
            headers: {
                Authorization: `Bearer ${JSON.parse(token)}`
            }
        }).then(response => {
            setUser(response.data)
        })
    }, [token])

    function handleChange(e) {
        setUser({ ...user, [e.target.name]: e.target.value })
    }

    function onFileChange(e) {
        setPreview(e.target.files[0])
        setUser({ ...user, [e.target.name]: e.target.files[0] })
    }

    async function handleSubmit(e) {

        console.log('Formulário enviado!!!!')

        e.preventDefault()
        let msgType = 'success'

        const formData = new FormData()

        await Object.keys(user).forEach(key => formData.append(key, user[key]))

        if (!user.password && !user.passwordconfirmation) {
            formData.append('password', '')
            formData.append('passwordconfirmation', '')
        }


        const data = await api.patch(`/users/edit/${user._id}`, formData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(token)}`,
                'Content-Type': 'multipart/form-data'
            }
        }).then(response => {
            return response.data

        }).catch(err => {
            msgType = 'error'
            return err.response.data
        })



        setFlashMessage(data.message, msgType)

    }

    return (
        <section className={formStyles.form_container}>
            <div className={styles.profile_container}>
                <h1>Perfil</h1>
                {(user.image || preview) && (
                    <RoundedImage alt={user.name} src={preview ? URL.createObjectURL(preview) : `${process.env.REACT_APP_API}/images/users/${user.image}`} />
                )}
            </div>
            <form className={formStyles.form_container} onSubmit={handleSubmit}>
                <Input
                    text="Imagem"
                    type="file"
                    name="image"
                    id="image"
                    handleOnChange={onFileChange}
                />
                <Input
                    text="Nome"
                    type="text"
                    name="name"
                    id="name"
                    placeholder="Digite o seu nome"
                    handleOnChange={handleChange}
                    value={user.name || ''}
                />
                <Input
                    text="E-mail"
                    type="email"
                    name="email"
                    id="email"
                    placeholder="Digite o seu email"
                    handleOnChange={handleChange}
                    value={user.email || ''}
                />
                <Input
                    text="Telefone"
                    type="text"
                    name="phone"
                    id="phone"
                    placeholder="Digite o seu telefone"
                    handleOnChange={handleChange}
                    value={user.phone || ''}
                />
                <Input
                    text="Senha"
                    type="password"
                    name="password"
                    id="password"
                    placeholder="Digite o sua senha"
                    handleOnChange={handleChange}
                />
                <Input
                    text="Confirme sua senha"
                    type="password"
                    name="passwordconfirmation"
                    id="passwordconfirmation"
                    placeholder="Digite a confirmação de senha"
                    handleOnChange={handleChange}
                />
                <input type="submit" value="Editar" />
            </form>
        </section>
    )
}