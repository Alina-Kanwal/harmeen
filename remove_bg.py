from rembg import remove
from PIL import Image

input_path = 'logo_one.jpg'
output_path = 'public/images/logo_one.png'

input_image = Image.open(input_path)
output_image = remove(input_image)
output_image.save(output_path)
