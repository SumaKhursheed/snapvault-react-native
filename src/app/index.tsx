import { View, ViewStyle, TextStyle } from "react-native"
import { Screen, PhotosList, Button, Text, type ScreenProps } from "@/components"
import { useSavedPhotos } from "@/services/api/hooks"
import { spacing, colors } from "@/theme"
import { useRouter } from "expo-router"

export default function WelcomeScreen() {
  const router = useRouter()

  // Load the user's saved photos
  const { data: photos = [] } = useSavedPhotos()

  const navigateToEditPhotos = () => {
    router.push("/edit-photos")
  }

  // Open photo in full screen preview mode
  const openPreview = (id: string) => {
    router.push(`/photo-preview?id=${id}`)
  }

  return (
    <Screen contentContainerStyle={$screen}>
      <View style={$innerContainer}>
        {!photos.length && (
          <Text tx="photosScreen:empty" style={$emptyText} />
        )}
        <PhotosList 
          photos={photos}
          style={$photosList}
          onPressPhoto={openPreview}
        />
        <Button 
          style={$buttonPadding} 
          tx="photosScreen:edit" 
          onPress={navigateToEditPhotos}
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

const $emptyText: TextStyle = {
  textAlign: "center",
  marginVertical: spacing.lg,
  color: colors.textDim,
}
