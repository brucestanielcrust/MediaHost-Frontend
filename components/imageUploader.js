import { postResource } from "../connections.js"
import { RESOURCES_TYPES } from "../data.js"
import { Observer } from "../utils/observer.js"

export const ImageUploader = () => {
    const imageUploader = document.createElement("div")
    imageUploader.id = "image-upload-container"

    const uploaderInput = document.createElement("input")
    uploaderInput.type = "file"
    uploaderInput.multiple = true
    uploaderInput.id = "image-uploader"

    const uploadButton = document.createElement("button")
    uploadButton.textContent = "Upload"
    uploadButton.id = "image-upload-button"

    uploadButton.addEventListener("click", (e) => {
        console.log(`Amt of files: ${uploaderInput.files.length}`)

        if (uploaderInput.files.length > 0) {
            postResource(uploaderInput.files, RESOURCES_TYPES.IMAGE).then(response => {
                const event = new Event("images-uploaded")
                document.dispatchEvent(event)
            })
            Observer.setImageUploaded(true)
        }
    })

    imageUploader.append(uploaderInput)
    imageUploader.append(uploadButton)

    return imageUploader
}