async function petBelongsUser(res, pet, user, ifThereIs) {

    // ifThereIs -  Se existir
    if (ifThereIs) {
        if (pet.user._id.equals(user._id)) {
            res.status(422).json({ message: 'Você não pode agendar uma visita com o seu próprio Pet!' })
            return
        }
    } else {
        if (pet.user._id.toString() !== user._id.toString()) {
            res.status(422).json({ message: 'Houve um problema em processar sua solicitação, tente novamente mais tarde!' })
            return
        }
    }

}

module.exports = petBelongsUser