import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../../../utils/api'
import styles from './PetDetails.module.css'
import useFlashMessage from '../../../hooks/useFlashMessage'

export default function PetDetails() {

    const [pet, setPet] = useState({})
    const { id } = useParams()
    const { setFlashMessage } = useFlashMessage()
    const [token] = useState(localStorage.getItem('token') || "")

    useEffect(() => {
        api.get(`/pets/${id}`).then(response => setPet(response.data.pet))
    }, [id])

    async function schedule() {
        let msgType = 'success'

        const data = await api.patch(`/pets/schedule/${pet._id}`, {
            Authorization: `Bearer ${JSON.parse(token)}`
        }).then(response => {
            console.log(data)
            return response.data
        }).catch(err => {
            console.log(data)
            msgType = 'error'
            return err.response.data
        })

        setFlashMessage(data.message, msgType)
    }


    return (
        <> {pet.name && (
            <section className={styles.pet_details_container}>
                <div className={styles.pet_details_header}>
                    <h1>Conehcendo o Pet: {pet.name}</h1>
                    <p>Se você se interessou, marque uma visita para conhecê-lo</p>
                </div>
                <div className={styles.pet_images}>
                    {pet.images.map((image, index) => (
                        <img alt={pet.name} src={`${process.env.REACT_APP_API}/images/pets/${image}`} key={index} />
                    ))}
                </div>
                <p>
                    <span className='bold'>Peso:</span> {pet.weight}
                </p>
                <p>
                    <span className='bold'>Idade:</span> {pet.age} anos
                </p>
                <p>
                    <span className='bold'>Cor:</span> {pet.color}
                </p>
                {token ?
                    (
                        <button onClick={schedule}>Solicitar visita</button>
                    ) :
                    (
                        <p>Você precisa <span className='bold'><Link to='/register'>criar uma conta</Link></span> para solicitar a visita</p>
                    )
                }

            </section >

        )
        }
        </>
    )
}