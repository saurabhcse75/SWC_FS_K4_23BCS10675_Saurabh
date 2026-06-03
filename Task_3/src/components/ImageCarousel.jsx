import { useState, useEffect } from 'react'
import './ImageCarousel.css'

/**
 * ImageCarousel - A reusable image carousel component
 * 
 * @param {Object} props - Component props
 * @param {Array} props.images - Array of image URLs or objects with src property
 * @param {number} [props.autoSlideInterval=5000] - Interval in ms for auto-slide (0 to disable)
 * @param {boolean} [props.pauseOnHover=true] - Whether to pause auto-slide on hover
 * @param {string} [props.title] - Optional carousel title
 * @returns {JSX.Element} Carousel component
 */
export default function ImageCarousel({
  images = [],
  autoSlideInterval = 5000,
  pauseOnHover = true,
  title = ''
}) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  // Validate images array
  if (!Array.isArray(images) || images.length === 0) {
    return <div className="carousel error-message">No images provided</div>
  }

  // Convert images to standard format (handle both URLs and objects)
  const normalizedImages = images.map(img =>
    typeof img === 'string' ? { src: img } : img
  )

  // Auto-slide effect
  useEffect(() => {
    if (autoSlideInterval <= 0 || (pauseOnHover && isHovered)) {
      return
    }

    const timer = setInterval(() => {
      setCurrentIndex(prevIndex =>
        prevIndex === normalizedImages.length - 1 ? 0 : prevIndex + 1
      )
    }, autoSlideInterval)

    return () => clearInterval(timer)
  }, [autoSlideInterval, isHovered, normalizedImages.length, pauseOnHover])

  // Navigation handlers
  const goToPrevious = () => {
    setCurrentIndex(prevIndex =>
      prevIndex === 0 ? normalizedImages.length - 1 : prevIndex - 1
    )
  }

  const goToNext = () => {
    setCurrentIndex(prevIndex =>
      prevIndex === normalizedImages.length - 1 ? 0 : prevIndex + 1
    )
  }

  const goToSlide = (index) => {
    setCurrentIndex(index)
  }

  const currentImage = normalizedImages[currentIndex]

  return (
    <div
      className="carousel-container"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {title && <h2 className="carousel-title">{title}</h2>}

      <div className="carousel-wrapper">
        {/* Main image display */}
        <div className="carousel-image-container">
          <img
            src={currentImage.src}
            alt={currentImage.alt || `Slide ${currentIndex + 1}`}
            className="carousel-image"
          />

          {/* Previous button */}
          <button
            className="carousel-button carousel-button-prev"
            onClick={goToPrevious}
            aria-label="Previous image"
          >
            &#10094;
          </button>

          {/* Next button */}
          <button
            className="carousel-button carousel-button-next"
            onClick={goToNext}
            aria-label="Next image"
          >
            &#10095;
          </button>
        </div>

        {/* Indicators */}
        <div className="carousel-indicators">
          {normalizedImages.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentIndex ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-pressed={index === currentIndex}
            />
          ))}
        </div>
      </div>

      {/* Slide counter */}
      <div className="carousel-counter">
        {currentIndex + 1} / {normalizedImages.length}
      </div>
    </div>
  )
}
