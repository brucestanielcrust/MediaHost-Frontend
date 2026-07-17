export const Image = (image) => {
    const imageEl = document.createElement('img')
    imageEl.className = "full-size-image"
    imageEl.src = image

    return imageEl
}