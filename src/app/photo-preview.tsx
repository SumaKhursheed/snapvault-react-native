import { View, Image, ImageStyle, ViewStyle } from "react-native"
import { useLocalSearchParams, Stack } from "expo-router"
import { Screen, Text } from "@/components"
import { useAvailablePhotos } from "@/services/api/hooks"

export default function PhotoPreviewScreen() {
  // Normalize route params for web, where query values can be arrays
  const params = useLocalSearchParams<{ id?: string | string[] }>()
  const id = Array.isArray(params.id) ? params.id[0] : params.id

  const { data: photos = [] } = useAvailablePhotos()
  const photo = photos.find((p) => String(p.id) === id)

  if (!photo) {
    return (
      <Screen>
        <Text text="Photo not found" style={{ color: "white" }} />
      </Screen>
    )
  }

  return (
    <>
      <Stack.Screen options={{ title: "" }} />
      {/* fixed screen layout to avoid scroll padding and allow true full screen preview */}
      <View style={$container}>
        <Image
          source={photo.photo}
          style={$image}
          resizeMode="contain"
        />
      </View>
    </>
  )
}

const $container: ViewStyle = {
  flex: 1,
  backgroundColor: "black",
}

const $image: ImageStyle = {
  width: "100%",
  height: "100%",
}
