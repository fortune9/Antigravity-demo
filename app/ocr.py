import easyocr
import numpy as np
from PIL import Image
import io


class OCRProcessor:
    def __init__(self, languages=["en"]):
        self.reader = easyocr.Reader(languages)

    def process_image(self, image_bytes: bytes) -> str:
        """
        Process an image from bytes and return the recognized text.
        """
        try:
            # Convert bytes to PIL Image
            image = Image.open(io.BytesIO(image_bytes))

            # Convert PIL Image to numpy array (required by EasyOCR)
            image_np = np.array(image)

            # Run OCR
            result = self.reader.readtext(image_np, detail=0)

            # Join recognized text
            return " ".join(result)
        except Exception as e:
            print(f"Error processing image: {e}")
            return ""


# Global instance to be reused
ocr_processor = OCRProcessor()
