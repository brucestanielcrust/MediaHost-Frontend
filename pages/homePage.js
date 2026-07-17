import { root } from "../root.js"
import { ImagesPage } from "./imagesPage.js"

export const HomePage = () => {
	const home = document.createElement("div")
	home.id = "home-page"
	home.textContent = "Hello Home"

	return home
}