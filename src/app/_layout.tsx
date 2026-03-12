import { useEffect, useState } from "react"
import { SplashScreen, Stack } from "expo-router"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { useFonts } from "@expo-google-fonts/space-grotesk"
import { customFontsToLoad } from "@/theme"
import { initI18n } from "@/i18n"
import { loadDateFnsLocale } from "@/utils/formatDate"
import { useThemeProvider } from "@/utils/useAppTheme"

// Shared React Query client for the app
const queryClient = new QueryClient()

SplashScreen.preventAutoHideAsync()

export default function Root() {
  const [fontsLoaded, fontError] = useFonts(customFontsToLoad)
  const [isI18nInitialized, setIsI18nInitialized] = useState(false)
  const { themeScheme, setThemeContextOverride, ThemeProvider } = useThemeProvider()

  useEffect(() => {
    initI18n()
      .then(() => setIsI18nInitialized(true))
      .then(() => loadDateFnsLocale())
  }, [])

  const loaded = fontsLoaded && isI18nInitialized

  useEffect(() => {
    if (fontError) throw fontError
  }, [fontError])

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync()
    }
  }, [loaded])

  if (!loaded) {
    return null
  }

  return (
    // Provide React Query context to the entire app
    <QueryClientProvider client={queryClient}>
      <ThemeProvider value={{ themeScheme, setThemeContextOverride }}>
        <Stack initialRouteName="index">
          <Stack.Screen name="index" options={{ title: "Photos" }} />
          <Stack.Screen name="add-photos" options={{ title: "Add Photos" }} />
          <Stack.Screen name="edit-photos" options={{ title: "Edit Photos" }} />
        </Stack>
      </ThemeProvider>
    </QueryClientProvider>
  )
}
