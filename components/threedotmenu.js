import { deleteImage, get } from "../connections.js"
import { RESOURCES_TYPES } from "../data.js"
import { createToast } from "./toast.js"

export const ThreeDotMenu = (element, resourceName) => {
    const container = document.createElement("button")
    container.className = "three-dot-menu-container"
    container.textContent = ". . ."

    const downloadBtn = document.createElement("button")
    downloadBtn.className = "download-button"
    downloadBtn.textContent = "Download"

    const deleteBtn = document.createElement("button")
    deleteBtn.className = "delete-button"
    deleteBtn.textContent = "Delete"

    downloadBtn.addEventListener("click", (e) => {
        get(`download/image/${resourceName}`)
            .then(console.log("Downloaded file"))
    })

    /**
     * TODO:
     * - Close the overlay and remove the full size image
     * - Remove the thumbnail
     * - Add a confirmation message
     */
    deleteBtn.addEventListener("click", (e) => {
        deleteImage(RESOURCES_TYPES.IMAGE, resourceName)
            .then(response => {
                if (response.ok) {
                    createToast("File deleted")
                    element.remove()
                }
        })
    })

    container.append(downloadBtn)
    container.append(deleteBtn)

    return container
}