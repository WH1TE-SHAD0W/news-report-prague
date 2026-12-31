#!/usr/bin/env python3
"""Makes the small pictures and films in public/media from the originals in media-originals.
Run: python3 scripts/media.py   (needs Pillow and ffmpeg). Pictures are only cropped and scaled, never changed."""
import subprocess
from pathlib import Path
from PIL import Image

SRC, OUT = Path("media-originals"), Path("public/media")
OUT.mkdir(parents=True, exist_ok=True)

# name, original, crop (left, top, right, bottom) or None, widths
PICTURES = [
    ("bridge", "image_a0144b07.png", None, [1024]),                                   # the drawing is laid out to match it: no crop
    ("rescue", "skynews-train-prague_7408691_00efb5d1.webp", (0, 40, 1240, 318), [720, 1240]),   # above the stretcher, left of the people on the stairs
    ("liben", "image_caba749a.png", (0, 60, 1024, 678), [640, 1024]),
    ("station", "image_99f4a42f.png", (0, 80, 1920, 1239), [640, 1280]),
    ("place", "image_58b36378.png", (0, 60, 1130, 670), [640, 1130]),                 # without the program's buttons
    ("points", "image_bbaae84f.png", (0, 44, 1390, 655), [640, 1390]),
]
for name, src, crop, widths in PICTURES:
    im = Image.open(SRC / src).convert("RGB")
    if crop:
        im = im.crop(crop)
    for w in widths:
        small = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        small.save(OUT / f"{name}-{w}.webp", quality=74, method=6)
        small.save(OUT / f"{name}-{w}.avif", quality=56, speed=4)

# The film moves with the scroll: a key frame every 6 frames, no sound. The part in the middle, where the camera passes a person
# being treated beside the track, is cut out: seconds 4.7 to 7.8.
cut = "[0:v]trim=0:4.7,setpts=PTS-STARTPTS[a];[0:v]trim=7.8,setpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=1[c];[c]fps=24"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", SRC / "prague-scene_85081bf5.mp4", "-filter_complex", cut, "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "28",
                "-g", "6", "-keyint_min", "6", "-sc_threshold", "0", "-pix_fmt", "yuv420p", "-movflags", "+faststart", OUT / "look.mp4"], check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", OUT / "look.mp4", "-frames:v", "1", "/tmp/poster.png"], check=True)
Image.open("/tmp/poster.png").convert("RGB").save(OUT / "look.webp", quality=72, method=6)
# Two films for those who want to see them. Never shown larger than they were taken, so they are kept sharp.
# carry: the first 4.1 seconds, uncropped: legs, a strap and a forearm. After that the head of the person comes into view.
# care: the first 3.3 seconds; below line 596 there is bare skin of a person being treated, above line 200 only sky.
for name, src, seconds, crop, at in [("carry", "prague-rescue_015944e5.mp4", 4.1, "null", 1.5), ("care", "prague-triage_9a9610bf.mp4", 3.3, "crop=368:396:0:200", 1.6)]:
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", SRC / src, "-t", str(seconds), "-vf", f"{crop},fps=30", "-c:v", "libx264", "-preset", "slower", "-crf", "23", "-pix_fmt", "yuv420p",
                    "-c:a", "aac", "-b:a", "64k", "-ac", "1", "-movflags", "+faststart", OUT / f"{name}.mp4"], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(at), "-i", OUT / f"{name}.mp4", "-frames:v", "1", "/tmp/poster.png"], check=True)
    Image.open("/tmp/poster.png").convert("RGB").save(OUT / f"{name}.webp", quality=80, method=6)
Path("/tmp/poster.png").unlink()
