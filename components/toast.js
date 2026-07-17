import { root } from "../root.js"

export const createToast = (message) => {
    const toast = Toast(message)

    root.append(toast)

    setTimeout(() => {
        toast.remove()
    }, 5000)
}

export const Toast = (message) => {
    const toastContainer = document.createElement("div")
    toastContainer.className = "toast"

    const toastMessage = document.createElement("p")
    toastMessage.textContent = message

    toastContainer.append(toastMessage)

    return toastContainer
}