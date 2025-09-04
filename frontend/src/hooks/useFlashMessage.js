import bus from '../utils/bus'

export default function useFlashMessage() {
    function setFlashMessage(msg, type) {

        console.log(msg, type)
        bus.emit('flash', {
            message: msg,
            type,
        })
    }

    return { setFlashMessage }
}

