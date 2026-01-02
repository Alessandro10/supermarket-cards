
#!/usr/bin/env python3
"""
make_splash.py
Crea una splash screen 3840x3840 a partire da un'icona (es. 1024x1024).

Uso:
  python make_splash.py --icon resources/icon.png --out resources/splash.png \
    --bg "#15A34A" --scale 0.35

Argomenti:
  --icon   Path dell'icona di input (PNG/JPG). Idealmente 1024x1024, sfondo pieno per iOS.
  --out    Path di output della splash (default: resources/splash.png).
  --bg     Colore di sfondo in HEX (#RRGGBB) o nome (es. "white") (default: #15A34A).
  --scale  Frazione della larghezza splash occupata dall’icona (default: 0.35).
  --padding  Margine (in px) da lasciare sui bordi; l’icona è centrata comunque (default: 0).
"""

import argparse
from PIL import Image, ImageColor
import os

SPLASH_SIZE = 3840  # 3840x3840

def parse_args():
    p = argparse.ArgumentParser(description="Genera splash 3840x3840 da un'icona.")
    p.add_argument("--icon", required=True, help="Percorso icona di input (PNG/JPG).")
    p.add_argument("--out", default="resources/splash.png", help="Percorso splash di output.")
    p.add_argument("--bg", default="#15A34A", help="Colore sfondo (HEX o nome).")
    p.add_argument("--scale", type=float, default=0.35, help="Dimensione icona come frazione della larghezza splash.")
    p.add_argument("--padding", type=int, default=0, help="Padding opzionale (px) ai bordi.")
    return p.parse_args()

def ensure_dir(path):
    os.makedirs(os.path.dirname(path), exist_ok=True)

def main():
    args = parse_args()

    # Colore di sfondo
    try:
        bg_color = ImageColor.getrgb(args.bg)
    except ValueError:
        raise SystemExit(f"Colore di sfondo non valido: {args.bg}")

    # Carica icona
    icon = Image.open(args.icon).convert("RGBA")
    w, h = icon.size
    if w != h:
        print(f"[WARN] L'icona non è quadrata ({w}x{h}). Verrà adattata uniformemente.")
    # Calcola dimensione di destinazione
    target_side = int(SPLASH_SIZE * args.scale)
    if args.padding * 2 >= SPLASH_SIZE:
        raise SystemExit("Padding troppo grande: deve essere < metà della dimensione della splash.")

    # Ridimensiona icona mantenendo proporzioni
    icon_resized = icon.resize((target_side, target_side), Image.LANCZOS)

    # Crea sfondo pieno (RGB → nessuna trasparenza)
    splash = Image.new("RGB", (SPLASH_SIZE, SPLASH_SIZE), bg_color)

    # Centro dell'immagine con eventuale padding
    x = (SPLASH_SIZE - target_side) // 2
    y = (SPLASH_SIZE - target_side) // 2

    # Applica padding (mantiene centratura, riduce area utile)
    x = max(args.padding, x)
    y = max(args.padding, y)
    # Se padding riduce troppo, ricalcola per mantenere centratura nella nuova area
    area_w = SPLASH_SIZE - args.padding * 2
    area_h = SPLASH_SIZE - args.padding * 2
    x = args.padding + (area_w - target_side) // 2
    y = args.padding + (area_h - target_side) // 2

    # Composita icona (rispetta alpha dell'icona, ma lo sfondo finale è pieno)
    splash.paste(icon_resized, (x, y), icon_resized)

    # Salva output
    ensure_dir(args.out)
    splash.save(args.out, optimize=True)
    print(f"[OK] Splash generata: {args.out} ({SPLASH_SIZE}x{SPLASH_SIZE})")

if __name__ == "__main__":
    main()
