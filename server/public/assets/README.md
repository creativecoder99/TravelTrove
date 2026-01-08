# Assets Directory

This directory contains static assets served by the backend server.

## Structure

```
assets/
└── images/
    └── destinations/
        ├── bali-1.jpg & bali-2.jpg
        ├── paris-1.jpg & paris-2.jpg
        ├── tokyo-1.jpg & tokyo-2.jpg
        ├── santorini-1.jpg & santorini-2.jpg
        ├── newyork-1.jpg & newyork-2.jpg
        ├── iceland-1.jpg & iceland-2.jpg
        ├── machupicchu-1.jpg & machupicchu-2.jpg
        ├── dubai-1.jpg & dubai-2.jpg
        ├── barcelona-1.jpg & barcelona-2.jpg
        ├── newzealand-1.jpg & newzealand-2.jpg
        ├── morocco-1.jpg & morocco-2.jpg
        ├── thailand-1.jpg & thailand-2.jpg
        ├── norway-1.jpg & norway-2.jpg
        ├── vietnam-1.jpg & vietnam-2.jpg
        ├── switzerland-1.jpg & switzerland-2.jpg
        └── downloadImages.js (helper script)
```

## ✅ All Images Downloaded

All 30 destination images have been successfully downloaded from Unsplash and are stored locally.

## Usage

Images are served via the Express static middleware:
- **Server URL**: `http://localhost:5000/assets/images/destinations/[filename]`
- **Example**: `http://localhost:5000/assets/images/destinations/bali-1.jpg`

## Image Details

### Source
- **Provider**: Unsplash (https://unsplash.com)
- **License**: Free to use (Unsplash License)
- **Quality**: High-resolution, professional photography
- **Format**: JPEG (optimized for web)
- **Size**: ~200-500KB per image

### Destinations Covered (15 locations, 30 images)

1. **Bali, Indonesia** - Beach and temple scenes
2. **Paris, France** - Eiffel Tower and Louvre
3. **Tokyo, Japan** - Cityscape and cherry blossoms
4. **Santorini, Greece** - White buildings with blue domes
5. **New York City, USA** - Manhattan skyline
6. **Iceland** - Waterfalls and northern lights
7. **Machu Picchu, Peru** - Ancient Incan ruins
8. **Dubai, UAE** - Burj Khalifa and modern architecture
9. **Barcelona, Spain** - Sagrada Familia and Park Güell
10. **New Zealand** - Fjords and mountains
11. **Morocco** - Marrakech and desert
12. **Thailand** - Temples and beaches
13. **Norway** - Fjords and Bergen
14. **Vietnam** - Halong Bay and Hanoi
15. **Switzerland** - Alps and Matterhorn

## Re-downloading Images

If you need to re-download all images (or download missing ones):

```bash
cd server
node downloadImages.js
```

The script will:
- Skip existing images (won't re-download)
- Download missing images
- Show progress for each image
- Provide a summary of successful/failed downloads

## Adding New Destination Images

1. **Option 1: Manual Download**
   - Visit [Unsplash](https://unsplash.com)
   - Search for your destination
   - Download high-quality image (1600px width recommended)
   - Rename to `[destination]-[number].jpg`
   - Save to `assets/images/destinations/`

2. **Option 2: Update Download Script**
   - Edit `downloadImages.js`
   - Add new entry to the `images` array:
     ```javascript
     { url: 'https://images.unsplash.com/photo-xxxxx?w=1600', filename: 'newdest-1.jpg' }
     ```
   - Run: `node downloadImages.js`

3. **Update Seed Data**
   - Edit `seed.js`
   - Update the `photos` array for your destination:
     ```javascript
     photos: [
       "http://localhost:5000/assets/images/destinations/newdest-1.jpg",
       "http://localhost:5000/assets/images/destinations/newdest-2.jpg"
     ]
     ```
   - Run: `npm run seed`

## Production Deployment

For production, consider:

1. **CDN Integration**
   - Upload images to AWS S3, Cloudinary, or similar
   - Update URLs in seed data
   - Reduce server load and improve performance

2. **Image Optimization**
   - Use WebP format for better compression
   - Implement responsive images (multiple sizes)
   - Add lazy loading on frontend

3. **Caching**
   - Set proper cache headers in Express
   - Use browser caching for better performance

## Notes

- The server must be running to serve these static assets
- Images are served from `http://localhost:5000/assets/` in development
- Update URLs for production deployment
- All images are licensed under Unsplash License (free for commercial use)

