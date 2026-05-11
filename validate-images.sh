#!/bin/bash
# validate-images.sh
# Valida que las imágenes en la carpeta de destino existan, sean JPG y pesen menos de 2MB.

TARGET_DIR="./nuevas_imagenes"

if [ ! -d "$TARGET_DIR" ]; then
  echo "❌ La carpeta $TARGET_DIR no existe. Crea la carpeta y coloca allí tus 6 imágenes."
  exit 1
fi

echo "🔍 Validando imágenes en $TARGET_DIR..."

ERROR_COUNT=0

for img in "$TARGET_DIR"/*.jpg; do
  if [ ! -f "$img" ]; then
    echo "❌ ERROR: No se encontraron archivos .jpg en $TARGET_DIR"
    exit 1
  fi
  
  # Validar tamaño (< 2MB = 2097152 bytes)
  SIZE=$(stat -c%s "$img" 2>/dev/null || stat -f%z "$img")
  if [ $SIZE -gt 2097152 ]; then
    echo "❌ ERROR: $(basename "$img") excede los 2MB. Tamaño actual: $(echo "scale=2; $SIZE/1024/1024" | bc) MB"
    ERROR_COUNT=$((ERROR_COUNT + 1))
  else
    echo "✅ $(basename "$img") es válido ($(echo "scale=2; $SIZE/1024/1024" | bc) MB)"
  fi
done

if [ $ERROR_COUNT -gt 0 ]; then
  echo "❌ Falló la validación: $ERROR_COUNT archivo(s) no cumplen los requisitos."
  exit 1
fi

echo "🎉 Todas las imágenes pasaron la validación con éxito."
