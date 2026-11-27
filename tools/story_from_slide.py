"""Make the post story: the post's first slide, shrunk and centred on a 1080x1920 frame,
so Instagram shows the whole page instead of cropping its edges.

Usage: python3 -I story_from_slide.py posts/<date>/01.jpg posts/<date>/story.jpg
"""
import sys
from PIL import Image

BG = (15, 27, 43)  # #0f1b2b, a shade darker than the navy cover so the page edge shows
W, H = 1080, 1920
SLIDE_W = 900      # leaves room for Instagram's top bar and reply box


def main(src, out):
    slide = Image.open(src).convert("RGB")
    h = round(slide.height * SLIDE_W / slide.width)
    slide = slide.resize((SLIDE_W, h), Image.LANCZOS)
    frame = Image.new("RGB", (W, H), BG)
    frame.paste(slide, ((W - SLIDE_W) // 2, (H - h) // 2))
    frame.save(out, quality=92)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
