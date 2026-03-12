import photos from "assets/photos"
import { load, save } from "@/utils/storage"

// Storage key for the user's saved photo ids
const SAVED_PHOTOS_KEY = "saved-photos"

function getAvailablePhotos() {
  return photos
}

// Retrieve the user's currently saved photos by matching the stored photo ids
// with the list of available photos.
async function getSavedPhotos() {
  const savedIds = load<string[]>(SAVED_PHOTOS_KEY) ?? []

  return photos.filter((photo) => savedIds.includes(photo.id))
}

// Add the selected photo ids to the user's saved photos
// Preserve existing order and avoid duplicates
async function addPhotos(ids: string[]) {
  if (!ids.length) return

  const existingPhotoIds = load<string[]>(SAVED_PHOTOS_KEY) ?? []
  const addedPhotoIds = [...existingPhotoIds]

  for (const id of ids) {
    if (!addedPhotoIds.includes(id)) {
      addedPhotoIds.push(id)
    }
  }

  save(SAVED_PHOTOS_KEY, addedPhotoIds)

  console.log("saved ids", addedPhotoIds)
}

// Remove the given photo ids from the user's saved photos
async function removePhotos(ids: string[]) {
  if (!ids.length) return

  const existingPhotoIds = load<string[]>(SAVED_PHOTOS_KEY) ?? []
  const remainingPhotoIds = existingPhotoIds.filter((id) => !ids.includes(id))

  save(SAVED_PHOTOS_KEY, remainingPhotoIds)

  console.log("remaining ids", remainingPhotoIds)
}

export default {
  getAvailable: getAvailablePhotos,
  getSaved: getSavedPhotos,

  add: addPhotos,
  remove: removePhotos,
}
