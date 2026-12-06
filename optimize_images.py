
from pathlib import Path
from PIL import Image, ImageOps
import os
import tempfile

# =========================================
# IMAGE OPTIMIZATION
# =========================================

IMAGE_FOLDER = Path("public/images")

# Maksimal sisi terpanjang gambar
MAX_DIMENSION = 2000

# Kualitas JPEG (1-95)
QUALITY = 82

EXTENSIONS = {".jpg", ".jpeg"}

def format_size(size):
    return f"{size / (1024 * 1024):.2f} MB"

def optimize_image(file_path):
    original_size = file_path.stat().st_size

    with Image.open(file_path) as original:
        # Pertahankan orientasi foto
        image = ImageOps.exif_transpose(original)

        # Gunakan RGB untuk JPEG
        if image.mode != "RGB":
            image = image.convert("RGB")

        # Perkecil hanya jika terlalu besar
        image.thumbnail(
            (MAX_DIMENSION, MAX_DIMENSION),
            Image.Resampling.LANCZOS
        )

        # Buat file sementara di folder yang sama
        with tempfile.NamedTemporaryFile(
            suffix=".jpeg",
            dir=file_path.parent,
            delete=False
        ) as temp:
            temp_path = Path(temp.name)

        try:
            image.save(
                temp_path,
                format="JPEG",
                quality=QUALITY,
                optimize=True,
                progressive=True
            )

            optimized_size = temp_path.stat().st_size

            # Hanya ganti jika hasilnya lebih kecil
            if optimized_size < original_size:
                os.replace(temp_path, file_path)

                print(
                    f"OK  {file_path.name}: "
                    f"{format_size(original_size)} -> "
                    f"{format_size(optimized_size)}"
                )
            else:
                temp_path.unlink()

                print(
                    f"SKIP {file_path.name}: "
                    "file asli sudah lebih kecil"
                )
        finally:
            if temp_path.exists():
                temp_path.unlink()

def main():
    if not IMAGE_FOLDER.exists():
        print("Folder public/images tidak ditemukan.")
        return

    images = sorted(
        path
        for path in IMAGE_FOLDER.rglob("*")
        if path.is_file()
        and path.suffix.lower() in EXTENSIONS
    )

    print(f"Menemukan {len(images)} foto.")
    print("Memulai optimasi...\n")

    for image_path in images:
        try:
            optimize_image(image_path)
        except Exception as error:
            print(
                f"ERROR {image_path.name}: {error}"
            )

    print("\nOptimasi selesai!")

if __name__ == "__main__":
    main()
