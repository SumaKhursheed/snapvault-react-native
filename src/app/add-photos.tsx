import { View, ViewStyle } from "react-native"
import { useState } from "react"
import { Screen, PhotosList, Button, type ScreenProps } from "@/components"
import { spacing } from "@/theme"
import { useAvailablePhotos, useAddPhotos } from "@/services/api/hooks"
import { useRouter } from "expo-router"

export default function AddPhotosScreen() {
  const router = useRouter()
  const [selectedPhotos, setSelectedPhotos] = useState<string[]>([])

  // Load available photos
  const { data: photos = [] } = useAvailablePhotos()
  const addPhotos = useAddPhotos()

  // Toggle a photo id in the current selection
  const toggleSelect = (id: string) => {
    setSelectedPhotos((prevIds) =>
      prevIds.includes(id) ? prevIds.filter((prevId) => prevId !== id) : [...prevIds, id],
    )
  }

  // Save selected photos and navigate back to the previous screen
  const handleAddPhotos = async () => {
    await addPhotos.mutateAsync(selectedPhotos)
    setSelectedPhotos([])
    router.back()
  }

  return (
    <Screen contentContainerStyle={$screen}>
      <View style={$innerContainer}>
        <PhotosList
          photos={photos}
          selectable
          selectedIds={selectedPhotos}
          onToggleSelect={toggleSelect}
          style={$photosList}
        />

        <Button
          style={$buttonPadding}
          tx="addPhotosScreen:addSelected"
          disabled={!selectedPhotos.length}
          onPress={handleAddPhotos}
        />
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

const $buttonPadding: ViewStyle = {
  marginBottom: spacing.xl,
}
