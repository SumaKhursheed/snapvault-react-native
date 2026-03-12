import { useState } from "react"
import { View, ViewStyle, TextStyle } from "react-native"
import { useRouter } from "expo-router"

import { Screen, PhotosList, Button, Text, type ScreenProps, type ButtonProps } from "@/components"
import { spacing, colors } from "@/theme"
import { useSavedPhotos, useRemovePhotos } from "@/services/api/hooks"

export default function EditPhotosScreen() {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)
  const [selectedPhotos, setSelectedPhotos] = useState<string[]>([])

  // Load saved photos
  const { data: photos = [] } = useSavedPhotos()
  const removePhotos = useRemovePhotos()

  // Toggle a photo id in the current selection
  const toggleSelect = (id: string) => {
    setSelectedPhotos((prevIds) =>
      prevIds.includes(id) ? prevIds.filter((prevId) => prevId !== id) : [...prevIds, id],
    )
  }

  // Delete the selected photos and refresh the list
  const handleDelete = async () => {
    await removePhotos.mutateAsync(selectedPhotos)
    setSelectedPhotos([])
    setIsDeleting(false)
  }

  // Navigate to Add Photos screen
  const navigateToAddPhotos = () => {
    router.push("/add-photos")
  }

  // Open photo in full screen preview mode
  const openPreview = (id: string) => {
    if (isDeleting) return
    router.push(`/photo-preview?id=${id}`)
  }

  return (
    <Screen contentContainerStyle={$screen}>
      <View style={$innerContainer}>
        {!photos.length && !isDeleting && (
          <Text tx="editPhotosScreen:empty" style={$emptyText} />
        )}
        {/* Display saved photos and enable selection only in delete mode */}
        <PhotosList
          photos={photos}
          selectable={isDeleting}
          selectedIds={selectedPhotos}
          onToggleSelect={toggleSelect}
          onPressPhoto={openPreview}
          style={$photosList}
        />

        <View style={$buttons}>
          <Button
            style={$button}
            preset={isDeleting ? "reversed" : "default"}
            tx={isDeleting ? "editPhotosScreen:cancel" : "editPhotosScreen:select"}
            onPress={() => {
              // Clear any previous selection when exiting delete mode
              if (isDeleting) {
                setSelectedPhotos([])
              }
              setIsDeleting(!isDeleting)
            }}
          />

          <Button
            style={$button}
            preset={isDeleting ? "danger" : "default"}
            tx={isDeleting ? "editPhotosScreen:delete" : "editPhotosScreen:add"}
            disabled={isDeleting && !selectedPhotos.length}
            onPress={isDeleting ? handleDelete : navigateToAddPhotos}
          />
        </View>
      </View>
    </Screen>
  )
}

const $screen: ScreenProps["contentContainerStyle"] = {
  flex: 1,
}

const $innerContainer: ViewStyle = {
  flex: 1,
  paddingHorizontal: spacing.md,
}

const $photosList: ViewStyle = {
  flex: 1,
}

const $buttons: ViewStyle = {
  flexDirection: "row",
  gap: spacing.md,
  marginBottom: spacing.xl,
}

const $button: ButtonProps["style"] = {
  flex: 1,
}

const $emptyText: TextStyle = {
  textAlign: "center",
  marginVertical: spacing.lg,
  color: colors.textDim,
}
