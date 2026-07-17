import { root } from "../root.js"
import { Header } from "../components/header.js"

export const swapPage = (page) => {
    root.innerHTML = ''
    root.appendChild(Header())
    root.appendChild(page)
}