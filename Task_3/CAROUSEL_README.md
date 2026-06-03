# Image Carousel Component - Task 3

A highly reusable, production-ready React image carousel component similar to product image viewers on platforms like Flipkart and Amazon.

## Features

✅ **Props Architecture** - Accepts arrays of image URLs or objects
✅ **Manual Navigation** - Functional Next/Previous arrow buttons
✅ **Auto-Slide Automation** - Configurable auto-sliding with JavaScript timers
✅ **Hover-to-Pause** - Automatically pauses auto-slide when hovering
✅ **Click Indicators** - Clickable dots to jump to specific slides
✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
✅ **Accessibility** - ARIA labels and keyboard-friendly buttons
✅ **Slide Counter** - Shows current slide number out of total

## Component Location

- **Component**: [src/components/ImageCarousel.jsx](src/components/ImageCarousel.jsx)
- **Styles**: [src/components/ImageCarousel.css](src/components/ImageCarousel.css)
- **Demo**: [src/App.jsx](src/App.jsx)

## Installation

The component is already set up in this project. No additional dependencies are required beyond React.

## Usage

### Basic Usage

```jsx
import ImageCarousel from './components/ImageCarousel'

const images = [
  'https://example.com/image1.jpg',
  'https://example.com/image2.jpg',
  'https://example.com/image3.jpg',
]

function App() {
  return <ImageCarousel images={images} />
}
```

### With Image Objects (Recommended)

```jsx
const images = [
  { src: 'https://example.com/image1.jpg', alt: 'Product 1' },
  { src: 'https://example.com/image2.jpg', alt: 'Product 2' },
  { src: 'https://example.com/image3.jpg', alt: 'Product 3' },
]

function App() {
  return (
    <ImageCarousel
      images={images}
      autoSlideInterval={5000}
      pauseOnHover={true}
      title="Product Gallery"
    />
  )
}
```

### With Custom Configuration

```jsx
<ImageCarousel
  images={images}
  autoSlideInterval={3000}     // Auto-slide every 3 seconds
  pauseOnHover={true}          // Pause when hovering
  title="Featured Items"       // Optional title
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `images` | Array | `[]` | Array of image URLs (strings) or image objects with `src` and optional `alt` properties |
| `autoSlideInterval` | number | `5000` | Interval in milliseconds for auto-sliding. Set to `0` to disable auto-slide |
| `pauseOnHover` | boolean | `true` | Whether to pause auto-slide when hovering over the carousel |
| `title` | string | `''` | Optional title displayed above the carousel |

## Component Features

### Navigation
- **Previous Button** (❮) - Navigate to the previous image
- **Next Button** (❯) - Navigate to the next image
- **Indicator Dots** - Click any dot to jump to that specific slide
- **Wrap-around** - Clicking next on the last slide goes to the first, and vice versa

### Auto-Slide
- Automatically advances to the next slide at the specified interval
- When hovering over the carousel, the auto-slide timer pauses
- Pauses are maintained until the mouse leaves the carousel
- Can be disabled by setting `autoSlideInterval={0}`

### Visual Feedback
- Slide counter showing current position (e.g., "3 / 5")
- Active indicator dot highlighting
- Smooth transitions between slides
- Hover effects on buttons and indicators
- Responsive aspect ratio that adapts to screen size

## Example Usage in App

Three different carousel configurations are demonstrated in [src/App.jsx](src/App.jsx):

1. **Standard Auto-sliding** (5-second interval)
   - Typical e-commerce product gallery
   - Pauses on hover
   
2. **Fast Auto-sliding** (2-second interval)
   - Rapid transitions
   - Good for promotional/featured content
   
3. **Manual Navigation Only**
   - No auto-slide
   - User-controlled browsing

## Styling

The component comes with a modern, professional stylesheet that includes:
- Gradient background
- Smooth transitions and animations
- Responsive breakpoints for mobile and tablet
- Hover effects on interactive elements
- Accessible color contrast

### Customization

To customize the styling, modify [src/components/ImageCarousel.css](src/components/ImageCarousel.css):

```css
.carousel-container {
  max-width: 100%;
  /* Customize colors, spacing, borders, etc. */
}

.carousel-button {
  /* Style for Previous/Next buttons */
}

.indicator {
  /* Style for slide indicator dots */
}
```

## Accessibility

The component includes:
- ARIA labels for navigation buttons
- Semantic HTML button elements
- Keyboard-accessible indicators
- `aria-pressed` attribute for active indicators
- Descriptive alt text support for images

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance Notes

- Uses `useEffect` for efficient timer management
- Properly cleans up intervals to prevent memory leaks
- Optimized re-renders using React hooks
- CSS transitions for smooth animations without JavaScript overhead

## Common Use Cases

### E-commerce Product Gallery
```jsx
<ImageCarousel
  images={productImages}
  autoSlideInterval={0}        // Manual control preferred
  pauseOnHover={true}
  title="Product Images"
/>
```

### Featured Content Carousel
```jsx
<ImageCarousel
  images={featuredItems}
  autoSlideInterval={5000}     // Auto-advance
  pauseOnHover={true}
  title="Featured This Week"
/>
```

### Image Slider (Quick View)
```jsx
<ImageCarousel
  images={quickViewImages}
  autoSlideInterval={2000}     // Fast transitions
  pauseOnHover={true}
/>
```

## Troubleshooting

### Images not loading?
- Verify image URLs are correct
- Check CORS settings if loading from external domains
- Ensure images array is properly formatted

### Auto-slide not working?
- Confirm `autoSlideInterval` is greater than 0
- Check that `pauseOnHover` is not indefinitely pausing the slide
- Verify the interval is in milliseconds (e.g., 5000 = 5 seconds)

### Styling issues?
- Ensure CSS file is imported in the parent component
- Check for CSS conflicts with global styles
- Use browser DevTools to inspect computed styles

## Future Enhancements

Possible additions:
- Touch/swipe support for mobile devices
- Keyboard navigation (arrow keys)
- Thumbnail strip preview
- Custom button/indicator templates
- Image lazy-loading
- Carousel animations (fade, slide, etc.)

## License

This component is part of the SWC Task 3 project and can be used freely in personal and commercial projects.
