import { Carousel, Badge } from 'react-bootstrap'
import fashionCollectionImage from '../assets/FASHION_COLLECTION_2026.jpg'
import summerSaleImage from '../assets/SUMMER SALE UP TO 50.jpg'
import newArrivalsImage from '../assets/NEW_ARRIVALS.jpg'

const slides = [
  {
    title: 'FASHION COLLECTION 2026',
    description: 'Discover the latest fashion trends for 2026 and refresh your wardrobe.',
    image: fashionCollectionImage,
    label: 'FASHION COLLECTION',
  },
  {
    title: 'SUMMER SALE UP TO 50%',
    description: 'Enjoy special discounts on selected products this season.',
    image: summerSaleImage,
    label: 'SUMMER SALE',
  },
  {
    title: 'NEW ARRIVALS',
    description: 'Explore our newest clothing collection with modern essentials.',
    image: newArrivalsImage,
    label: 'NEW ARRIVALS',
  },
]

function Banner() {
  return (
    <section id="home" className="hero-banner mb-5">
      <Carousel fade indicators controls>
        {slides.map((slide) => (
          <Carousel.Item key={slide.title} interval={3000}>
            <img
              className="d-block w-100"
              src={slide.image}
              alt={slide.title}
            />
            <Carousel.Caption className="text-start">
              <Badge bg="light" text="dark" className="mb-3">
                {slide.label}
              </Badge>
              <h2>{slide.title}</h2>
              <p>{slide.description}</p>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </section>
  )
}

export default Banner
