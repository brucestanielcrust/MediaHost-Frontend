import { Thumbnail } from "../components/thumbnail.js"
import { get } from "../connections.js"

export const createElementFiles = (category, containerElement, files) => {
    files.forEach(file => {
        if (category === "images") {
            get(`images/${file}`)
                .then(result => {
                    const thumbnail = Thumbnail(file, result.url)

                    containerElement.append(thumbnail)

                    console.log("Thumbnail added")
                })
        }
    })
}