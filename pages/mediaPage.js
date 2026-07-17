import { ImageUploader } from "../components/imageUploader.js"
import { getJson } from "../connections.js"
import { createElementFiles } from "../utils/utils.js"
import { root } from "../root.js"
import { Observer } from "../utils/observer.js"
import { createToast } from "../components/toast.js"

const MediaPage = () => {
    
}

const resetList = (id) => {
    document.getElementById(id).remove()
}

export const attachList = () => {
    let imageContainer = document.createElement("div")
    imageContainer.id = "images-container"

    getJson("files").then(result => {
        console.log(`Result length: ${result.images.length}`)
        createElementFiles("images", imageContainer, result.images)
    })

    return imageContainer
}

export const ImagesPage = () => {
    const imagesPage = document.createElement("div")
    imagesPage.id = "images-page"

    imagesPage.appendChild(ImageUploader())
    imagesPage.appendChild(attachImageList())

    document.addEventListener("images-uploaded", (e) => {
        createToast("File(s) uploaded")
        resetImageList()
        imagesPage.appendChild(attachImageList())
    })

    return imagesPage
}