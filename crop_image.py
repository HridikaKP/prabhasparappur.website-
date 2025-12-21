from PIL import Image

def crop_bottom(image_path, output_path, crop_percentage=0.15):
    try:
        img = Image.open(image_path)
        width, height = img.size
        # Crop off the bottom 15% to remove the text overlay
        new_height = int(height * (1 - crop_percentage))
        img_cropped = img.crop((0, 0, width, new_height))
        img_cropped.save(output_path)
        print(f"Successfully cropped image to {output_path}")
    except Exception as e:
        print(f"Error cropping image: {e}")

crop_bottom('public/artist_raw.jpg', 'public/artist.jpg')
