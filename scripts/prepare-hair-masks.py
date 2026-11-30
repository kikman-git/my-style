import argparse
from pathlib import Path

import cv2
import mediapipe as mp
import numpy as np
from mediapipe.tasks.python import vision
from PIL import Image, ImageDraw, ImageFilter

assets = Path(__file__).resolve().parents[1] / "public" / "assets"


def prepare(segmenter, source, name):
    image = mp.Image.create_from_file(str(source))
    result = segmenter.segment(image)
    confidence = result.confidence_masks[1].numpy_view().squeeze()
    coverage = np.clip((confidence - 0.15) / 0.65, 0, 1)
    hair = Image.fromarray((coverage * 255).astype("uint8")).resize((400, 500))
    pixels = np.asarray(hair).copy()
    _, labels, stats, _ = cv2.connectedComponentsWithStats((pixels > 0).astype("uint8"))
    # Isolated low-confidence specks on the jaw and clothing are skin texture.
    pixels[stats[labels, cv2.CC_STAT_AREA] < 40] = 0
    hair = Image.fromarray(pixels)
    if name == "natural":
        # The glasses resting on the crown disappear when the original hair is replaced.
        ImageDraw.Draw(hair).polygon([(116, 89), (126, 54), (156, 44), (310, 45),
                                      (320, 82), (295, 86), (153, 78)], fill=255)
    edge = hair.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(1.7))
    mask = Image.merge("RGB", (edge, hair, Image.new("L", hair.size)))
    mask.save(assets / "hair-masks" / f"{name}.png", optimize=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("model", help="Path to the MediaPipe HairSegmenter float32 model")
    args = parser.parse_args()
    options = vision.ImageSegmenterOptions(
        base_options=mp.tasks.BaseOptions(model_asset_path=args.model),
        output_confidence_masks=True,
    )
    (assets / "hair-masks").mkdir(exist_ok=True)
    with vision.ImageSegmenter.create_from_options(options) as segmenter:
        prepare(segmenter, assets / "original.jpg", "natural")
        for source in sorted((assets / "real").glob("*.jpg")):
            if not source.stem.endswith("-angles"):
                prepare(segmenter, source, source.stem)


if __name__ == "__main__":
    main()
