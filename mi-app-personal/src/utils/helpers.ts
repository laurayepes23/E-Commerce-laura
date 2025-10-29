// src/utils/helpers.ts

/**
 * Función que formatea un texto a mayúsculas para display.
 * @param text El texto a formatear.
 * @returns El texto en mayúsculas.
 */
export function formatTextForDisplay(text: string): string {
  // ✅ CORREGIDO: Usando 'return' para devolver el valor procesado. (Bug #5 Corregido)
  return text.toUpperCase()
}

/**
 * Función que genera un ID único básico (para demostración).
 * @returns String con ID único.
 */
export function generateUniqueId(): string {
  return Math.random().toString(36).substring(2, 9)
}