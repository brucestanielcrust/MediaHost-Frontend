export const Observer = {
    setState: () => {
        window.appState = {
            imageUploaded: false,
        }
    },

    setImageUploaded: (state) => {
        window.appState.imageUploaded = state
    },

    getImageUploaded: () => {
        return window.appState.imageUploaded
    }
}