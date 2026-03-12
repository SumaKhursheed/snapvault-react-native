import { MMKV } from "react-native-mmkv"

// Fallback to in-memory storage when the native MMKV module is not available

let mmkv: MMKV | null = null

try {
  mmkv = new MMKV()
} catch {
  mmkv = null
}

const memoryStore = new Map<string, string>()

function getString(key: string): string | null {
  if (mmkv) return mmkv.getString(key) ?? null
  return memoryStore.get(key) ?? null
}

function setString(key: string, value: string) {
  if (mmkv) mmkv.set(key, value)
  else memoryStore.set(key, value)
}

function deleteKey(key: string) {
  if (mmkv) mmkv.delete(key)
  else memoryStore.delete(key)
}

function clearAll() {
  if (mmkv) mmkv.clearAll()
  else memoryStore.clear()
}

/**
 * Loads a string from storage.
 */
export function loadString(key: string): string | null {
  try {
    return getString(key)
  } catch {
    return null
  }
}

/**
 * Saves a string to storage.
 */
export function saveString(key: string, value: string): boolean {
  try {
    setString(key, value)
    return true
  } catch {
    return false
  }
}

/**
 * Loads something from storage and runs it thru JSON.parse.
 */
export function load<T>(key: string): T | null {
  let raw: string | null = null

  try {
    raw = getString(key)
    return JSON.parse(raw ?? "") as T
  } catch {
    return (raw as T) ?? null
  }
}

/**
 * Saves an object to storage.
 */
export function save(key: string, value: unknown): boolean {
  try {
    setString(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

/**
 * Removes something from storage.
 */
export function remove(key: string): void {
  try {
    deleteKey(key)
  } catch {}
}

/**
 * Burn it all to the ground.
 */
export function clear(): void {
  try {
    clearAll()
  } catch {}
}
