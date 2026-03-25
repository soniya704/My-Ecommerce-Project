import { useState } from 'react'
import './App.css'
import { BrowserRouter } from 'react-router'
import { Navbar } from './Components/Navbar'
import { Rout } from './Components/Rout'
import { Footer } from './Components/Footer'
import { productDetail } from './assets/item'


function App() {
  const [count, setCount] = useState(0)

  //filter product
  const [product, setProduct] = useState(productDetail)

  //product detail
  const [detail, setDetail] = useState([])

  // close button
  const [close, setClose] = useState(false)

  //add to cart
  const [cart, setCart] = useState([])

  const view = (product) => {

    setDetail([{ ...product }])
    setClose(true)

  }

  const addToCart = (product) => {
    const existItem = cart.find((x) => {
      return x.id === product.id
    })
    if (existItem) {
      alert('This product is already added')
    }
    else {
      setCart([...cart, { ...product, qty: 1 }])
      alert('product is added')
    }
  }
  console.log(cart)



  const searchBtn = (product) => {
    const changeItem = productDetail.filter((x) => {
      return x.id === product.id
    })
    setProduct(changeItem)
  }

  return (
    <>
      <div className=''>
        <BrowserRouter>
          <Navbar searchBtn={searchBtn} addToCart={addToCart} />
          <Rout product={product} setProduct={setProduct} detail={detail} setDetail={setDetail} close={close} setClose={setClose} view={view} cart={cart} setCart={setCart} addToCart={addToCart} />
          <Footer />
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
