import { useState } from 'react'
import { Container } from 'react-bootstrap'
import Header from './components/Header'
import Banner from './components/Banner'
import ProductList from './components/ProductList'
import Footer from './components/Footer'
import products from './data/products'
import './App.css'

function App() {
  const [cartCount, setCartCount] = useState(0)
  const [addedItems, setAddedItems] = useState({})

  const handleAddToCart = (productId) => {
    if (addedItems[productId]) {
      return
    }

    setAddedItems((prev) => ({ ...prev, [productId]: true }))
    setCartCount((prev) => prev + 1)
  }

  return (
    <div>
      <Header cartCount={cartCount} />
      <main className="app-main">
        <Container fluid className="px-0">
          <Banner />
          <section id="products" className="py-5">
            <Container>
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-start mb-4">
                <div>
                  <h2 className="section-title">Product List</h2>
                  <p className="text-muted">Discover our latest fashion pieces and add your favourites to cart.</p>
                </div>
                <div>
                  <span className="badge bg-secondary fs-6">Cart items: {cartCount}</span>
                </div>
              </div>
              <ProductList
                products={products}
                onAddToCart={handleAddToCart}
                addedItems={addedItems}
              />
            </Container>
          </section>
        </Container>
      </main>
      <Footer />
    </div>
  )
}

export default App
