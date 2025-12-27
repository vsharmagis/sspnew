# Image Folder Guide

This folder contains all local image assets for the packaging company website.

## Folder Structure

```
public/images/
├── products/          # Product images
│   ├── edge-protector.jpg
│   ├── pp-box.jpg
│   └── foam-fitment.jpg
├── hero/              # Hero section background images
│   └── hero-bg.jpg
├── logo.png           # Company logo
└── IMAGE_GUIDE.md     # This file
```

## How to Add Images

1. **Product Images**: Place product images in the `products/` folder
   - Recommended size: 600x400px or larger
   - Format: JPG, PNG, WebP
   - Name examples: `edge-protector.jpg`, `pp-box.jpg`, `foam-fitment.jpg`

2. **Hero/Background Images**: Place large background images in the `hero/` folder
   - Recommended size: 1200x600px or larger
   - Format: JPG, PNG, WebP

3. **Company Logo**: Place your company logo as `logo.png` in the root `images/` folder
   - Recommended size: 200x80px or larger
   - Format: PNG (for transparency), SVG, or JPG

## Image Usage in Components

### In HomePage (Carousel):
```tsx
image: '/images/products/edge-protector.jpg'
```

### In ProductsPage:
```tsx
image: '/images/products/pp-box.jpg'
```

### In Navbar (Logo):
```tsx
src="/images/logo.png"
```

## Image Optimization Tips

- Use compressed images to reduce page load time
- Use responsive image formats (WebP with fallbacks)
- Optimize images before uploading (use tools like TinyPNG, ImageOptim)
- Keep consistent naming conventions (lowercase, hyphens)

## File Size Guidelines

- Product images: 50-150 KB
- Hero images: 100-300 KB
- Logo: 10-50 KB

---

To add your images:
1. Copy your image files to the appropriate folder
2. Update the file paths in the React components if needed
3. Refresh the browser to see changes (hot reload)
