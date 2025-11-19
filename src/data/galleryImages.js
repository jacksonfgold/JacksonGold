// This file contains lists of images used throughout the site.
// The paths should be relative to the `public` folder.

// All major images used for backgrounds, EPK, etc.
// To add/remove images from the site, just manage this list.
export const allSiteImages = [
  'images/gallery/portrait.png',      // Main B&W Portrait
  'images/gallery/IMG_9594.JPG',
  'images/gallery/image1.png',
  'images/gallery/image2.jpg',
  'images/gallery/image3.png',
  'images/gallery/image4.JPG',
  'images/gallery/image5.JPG',
];

// A curated list for the homepage slideshow, automatically excluding the main portrait.
export const slideshowImages = allSiteImages.filter(
  (image) => !image.includes('portrait.png')
);
