import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import ImageCarousel from './components/ImageCarousel'
import './App.css'

// Sample carousel images (URLs can be replaced with actual image URLs)
const sampleImages = [
  { src: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop', alt: 'Mountain landscape' },
  { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop', alt: 'Forest scenery' },
  { src: 'https://images.unsplash.com/photo-1495467537745-a54a8b0c6218?w=800&h=600&fit=crop', alt: 'Ocean waves' },
  { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop', alt: 'Sunset view' },
  { src: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=800&h=600&fit=crop', alt: 'Desert dunes' },
]

function App() {
  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Image Carousel Demo</h1>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="carousel-demo">
        <h1>Image Carousel Component Demo</h1>
        <p>
          Experience the interactive carousel component with auto-slide, manual navigation, and hover-to-pause functionality.
        </p>

        <div className="carousel-examples">
          <div className="example">
            <h3>Auto-sliding Carousel (5s interval)</h3>
            <p className="description">Hovers to pause automatically</p>
            <ImageCarousel
              images={sampleImages}
              autoSlideInterval={5000}
              pauseOnHover={true}
              title="Featured Products"
            />
          </div>

          <div className="example">
            <h3>Fast Auto-sliding Carousel (2s interval)</h3>
            <p className="description">Rapid transitions between slides</p>
            <ImageCarousel
              images={sampleImages}
              autoSlideInterval={2000}
              pauseOnHover={true}
              title="Quick View"
            />
          </div>

          <div className="example">
            <h3>Manual Navigation Only</h3>
            <p className="description">No auto-slide, click buttons or indicators to navigate</p>
            <ImageCarousel
              images={sampleImages}
              autoSlideInterval={0}
              title="Browse Gallery"
            />
          </div>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
