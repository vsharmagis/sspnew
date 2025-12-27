# Image Structure Guide

This document explains the organized image folder structure for the Sai Super Pack website.

## Folder Organization

```
/images/products/
├── home/
│   ├── gallery-1.jpg          (Manufacturing Facility)
│   ├── gallery-2.jpg          (Product Range)
│   ├── gallery-3.jpg          (Quality Standards)
│   ├── carousel-1.jpg         (PP Reusable Boxes carousel)
│   ├── carousel-2.jpg         (Paper Edge Protector carousel)
│   ├── carousel-3.jpg         (EPE Foam Fitments carousel)
│   └── carousel-4.jpg         (Paper Angle Board carousel)
│
├── paper/
│   ├── edge-protector-1.jpg   (Edge Protector - View 1)
│   ├── edge-protector-2.jpg   (Edge Protector - View 2)
│   ├── angle-board-1.jpg      (Angle Board - View 1)
│   ├── angle-board-2.jpg      (Angle Board - View 2)
│   └── angle-board-3.jpg      (Angle Board - View 3)
│
├── plastic/
│   ├── pp-box-1.jpg           (PP Box - View 1)
│   ├── pp-box-2.jpg           (PP Box - View 2)
│   ├── nestable-bin-1.jpg     (Nestable Bin - View 1)
│   └── nestable-bin-2.jpg     (Nestable Bin - View 2)
│
└── led/
    ├── led-warehouse-1.jpg    (Warehouse LED - View 1)
    └── led-warehouse-2.jpg    (Warehouse LED - View 2)
```

## Where Each Folder is Used

### Home Folder (`/images/products/home/`)
- **Gallery Section**: Displays `gallery-1.jpg`, `gallery-2.jpg`, `gallery-3.jpg` with metadata
- **Carousel Section**: Rotates through `carousel-1.jpg` to `carousel-4.jpg`
- **Featured Products**: Uses carousel images for featured product display

### Paper Division Folder (`/images/products/paper/`)
- **ProductsPage**: All paper products display images from this folder
- **Image Gallery Modal**: Shows all paper product images with metadata
- **Featured Products Section**: Uses `edge-protector-1.jpg` and `angle-board-1.jpg`

### Plastic Division Folder (`/images/products/plastic/`)
- **ProductsPage**: All plastic products display images from this folder
- **Image Gallery Modal**: Shows all plastic product images with metadata
- **Featured Products Section**: Uses `pp-box-1.jpg`

### LED Division Folder (`/images/products/led/`)
- **ProductsPage**: All LED products display images from this folder
- **Image Gallery Modal**: Shows all LED product images with metadata

## Image Naming Convention

- Use lowercase with hyphens: `edge-protector-1.jpg`
- Include view number for multiple angles: `view-1.jpg`, `view-2.jpg`
- Use descriptive names: `carousel-1.jpg`, `gallery-1.jpg`
- Supported formats: `.jpg`, `.jpeg`, `.png`, `.avif`

## Adding New Images

To add a new image to a product:

1. **Place the image** in the appropriate division folder (`/paper/`, `/plastic/`, or `/led/`)
2. **Update ProductsPage.tsx** - Add an entry to the `images` array in the product object
3. **Add metadata** - Include dimension, material, usage, packageFor, and colours

Example:
```tsx
{
  id: 'new-image-id',
  src: '/images/products/paper/new-product.jpg',
  alt: 'Product Description',
  metadata: {
    dimension: '(25×25) to (100×100) mm',
    material: 'Kraft Paper Board',
    usage: 'Edge protection',
    packageFor: 'Electronics, Automobile',
    colours: ['Natural Brown', 'White'],
  }
}
```

## Notes

- Images are organized by division for easy management
- Home folder contains gallery and carousel images separate from product divisions
- The system dynamically displays all images in the configured arrays
- Metadata is attached to each image for rich product information display
