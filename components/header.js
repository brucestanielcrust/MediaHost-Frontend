import { ImagesPage } from "../pages/imagesPage.js"
import { root } from "../root.js"
import { swapPage } from "../utils/swapPage.js"

const addImagesListener = (elementId) => {
	root.addEventListener("click", (e) => {
        if (e.target.id == elementId) {
            console.log("Hello world")
            swapPage(ImagesPage())
        }
	})
}

export const Header = () => {
    const header = document.createElement("header")
    header.id = "header-resource-button-container"

    const imagesResourceButton = document.createElement("button")
    imagesResourceButton.id = "images-resource-button"
    imagesResourceButton.textContent = "Images"

    addImagesListener(imagesResourceButton.id)

    header.appendChild(imagesResourceButton)

    return header
}