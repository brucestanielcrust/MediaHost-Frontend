import { serverUrl } from "../data.js"
import { createToast } from "./toast.js"

export const DeleteIcon = (fileName, element, resourseType) => {
    const icon = document.createElement("button")
    icon.innerHTML = "x"
    icon.className = "delete-icon"

    icon.addEventListener("click", (e) => {
        fetch(`${serverUrl}/delete/${resourseType}/${fileName}`, {
            method: "DELETE",
            mode: 'cors',
	    }).then(response => {
            if (response.ok) {
                createToast("File deleted")
                element.remove()
            }
	    })
    })

    return icon
}