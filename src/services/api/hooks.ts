import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import api from "./api"

// React Query hooks for the photo client API.
// Query keys for photo related queries
export const photosKeys = {
  available: ["photos", "available"] as const,
  saved: ["photos", "saved"] as const,
}

// Fetch the full list of available photos
export function useAvailablePhotos() {
  return useQuery({
    queryKey: photosKeys.available,
    queryFn: () => api.getAvailable(),
  })
}

// Fetch the user's saved photos
export function useSavedPhotos() {
  return useQuery({
    queryKey: photosKeys.saved,
    queryFn: () => api.getSaved(),
  })
}

// Add photos and refresh the saved photos query
export function useAddPhotos() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (ids: string[]) => api.add(ids),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: photosKeys.saved })
    },
  })
}

// Remove photos and refresh the saved photos query
export function useRemovePhotos() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (ids: string[]) => api.remove(ids),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: photosKeys.saved })
    },
  })
}
