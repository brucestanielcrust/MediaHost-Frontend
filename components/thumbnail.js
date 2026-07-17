import { DeleteIcon } from "./deleteIcon.js"
import { RESOURCES_TYPES } from "../data.js"
import { Image } from "./image.js"
import { root } from "../root.js"
import { ThreeDotMenu } from "./threedotmenu.js"

export const Thumbnail = (resourceName, url) => {
    const container = document.createElement("div")
    container.className = "thumbnail-container"

    const image = document.createElement("div")
    image.style.backgroundImage = `url(${url})`
    image.className = 'image'
    container.append(image)

    // container.append(DeleteIcon(filename, container, RESOURCES_TYPES.IMAGE))

    image.addEventListener("click", (e) => {
        image.remove()

        const fullSizeImageInnerContainer = document.createElement("div")
        fullSizeImageInnerContainer.className = "full-size-image-inner-container"

        const fullSizeImage = Image(url)
        fullSizeImageInnerContainer.fullSizeImage

        const threeDotMenu = ThreeDotMenu(fullSizeImage, resourceName)
        fullSizeImageInnerContainer.append(threeDotMenu)
        fullSizeImageInnerContainer.append(fullSizeImage)
        
        container.append(fullSizeImageInnerContainer)
        container.className = "full-size-image-container"

        const overlay = document.createElement("div")
        overlay.id = "overlay"
        root.append(overlay)
        document.body.style.overflowY = "hidden"

        fullSizeImage.addEventListener("click", (e) => {
            container.className = "thumbnail-container"
            container.append(image)
            
            fullSizeImage.remove()
            overlay.remove()

            document.body.style.overflowY = "auto"
            e.stopPropagation()
        })
    })

    return container
}