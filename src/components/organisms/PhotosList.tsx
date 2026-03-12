import { FlatList, Image, View, ViewProps, ViewStyle, ImageStyle, Pressable } from "react-native"
import { Icon } from "@/components"
import api from "@/services/api/api"
import { colors } from "@/theme"

/**
 * Renders a photo grid with optional selection support.
 * Selection behavior is controlled by the parent screen.
 */

type Photo = ReturnType<typeof api.getAvailable>[number]

export type PhotoListProps = ViewProps & {
  photos: Photo[]
  selectable?: boolean
  selectedIds?: string[]
  onToggleSelect?: (id: string) => void
  onPressPhoto?: (id: string) => void
}

export function PhotosList({ photos, selectable, selectedIds, onToggleSelect, onPressPhoto, style, ...props }: PhotoListProps) {
  // Renders a 2 column photo grid used across multiple screens.
  return (
    <View style={[$container, style]} {...props}>
      <FlatList
        data={photos}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={$row}
        renderItem={({ item }) => {
          return (
            <Pressable
              style={$item}
              onPress={() => {
                // Parent screen handles selection when selection mode is enabled
                if (selectable) {
                  onToggleSelect?.(item.id)
                } else {
                  onPressPhoto?.(item.id)
                }
              }}
            >
              <Image source={item.photo} style={$image} />
              {/* Overlay to indicate a selected photo */}
              {selectable && selectedIds?.includes(item.id) && (
              <>
                <View style={$selectedItem} />
                <View style={$checkContainer}>
                  <Icon icon="check" size={16} color={colors.background} />
                </View>
              </>
            )}
            </Pressable>
          )
        }}
      />
    </View>
  )
}

const $container: ViewStyle = {
  flex: 1,
  paddingBottom: 10,
}

const $row: ViewStyle = {
  gap: 12,
  marginBottom: 12,
}

const $item: ViewStyle = {
  flex: 1,
  aspectRatio: 1,
  borderRadius: 8,
  overflow: "hidden",
}

const $image: ImageStyle = {
  width: "100%",
  height: "100%",
}

const $selectedItem: ViewStyle = {
  position: "absolute",
  top: 0,
  bottom: 0,
  left: 0,
  right: 0,
  backgroundColor: "rgba(0, 0, 0, 0.54)",
}

const $checkContainer: ViewStyle = {
  position: "absolute",
  bottom: 8,
  right: 8,
  width: 24,
  height: 24,
  borderRadius: 12,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: colors.tint,
}
