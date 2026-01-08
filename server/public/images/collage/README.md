# Photo Collage Images

This folder contains images for the landing page photo collage.

## Location
`server/public/images/collage/`

## Required Images (12 total)

Replace the placeholder SVG files with actual JPG images:

### Large Photos (2x2 grid cells):
1. **mountain1.jpg** - Mountain landscape or scenic mountain view
2. **hiking1.jpg** - Adventure hiking or trekking scene
3. **beach2.jpg** - Tropical beach or coastal destination

### Medium Photos (2x1 or 1x2 grid cells):
4. **beach1.jpg** - Beach paradise or ocean view
5. **travelers1.jpg** - Happy travelers or tourists
6. **mountain2.jpg** - Mountain peak or alpine scenery
7. **couple1.jpg** - Couple traveling together
8. **friends1.jpg** - Group of friends exploring

### Small Photos (1x1 grid cells):
9. **group1.jpg** - Travel group or tour participants
10. **city1.jpg** - City skyline or urban destination
11. **waterfall1.jpg** - Scenic waterfall or nature
12. **desert1.jpg** - Desert landscape or adventure

## Image Specifications

- **Format**: JPG, PNG, or SVG
- **Recommended Size**: 800x800px minimum
- **Orientation**: Any (images will be cropped to fit)
- **Quality**: High resolution for best display

## How Images Are Served

Images are served from the backend at:
`http://localhost:5000/images/collage/[filename]`

The frontend fetches them dynamically from this endpoint.

## To Replace Images

1. Download 12 high-quality travel/destination images
2. Rename them according to the list above
3. Replace the placeholder files in this folder
4. Images will be immediately available (no restart needed)

## Free Image Sources

- Unsplash: https://unsplash.com/s/photos/travel
- Pexels: https://www.pexels.com/search/travel/
- Pixabay: https://pixabay.com/images/search/travel/
