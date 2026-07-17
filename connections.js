import { serverUrl } from "./data.js";

export const getJson = async (path) => {
	const response = await get(path)

	return await response.json()
}

export const get = async (path) => {
    const response = await fetch(`${serverUrl}/${path}`)
    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
    }

    return response
}

export const postResource = (resources, resourceType) => {
    const body = new FormData()

    const lst = [...resources]
    lst.forEach(resource => {
        body.append('file', resource)
    })

    return fetch(`${serverUrl}/upload/${resourceType}`, {
        method: "POST",
        mode: 'cors',
        body: body
    })
}

export const deleteImage = (resourceType, resourceName) => {
    return fetch(`${serverUrl}/delete/${resourceType}/${resourceName}`, {
        method: "DELETE",
        mode: 'cors'
    })
}