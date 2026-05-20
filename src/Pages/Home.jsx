import React, { useEffect } from 'react'
import { Col, Row, Spinner } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import Header from '../Components/Header';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../Redux/slice/productSlice';
import { addToWishlist } from '../Redux/slice/wishlistSlice';
import { addToCart } from '../Redux/slice/cartSlice';

function Home() {

  const dispatch = useDispatch();
  const {allProducts,loading,error} = useSelector(state=>state.productReducer)
  const {wishlist} = useSelector(state=>state.wishlistReducer)
  const cart = useSelector(state=>state.cartReducer)
  

  useEffect(()=>{
    dispatch(fetchProducts())
  },[])

  const handleAddToWishlist = (product) => {
    const existingProduct = wishlist.find(item=>item.id==product.id)
    if(existingProduct){
      alert("Product already exists...");
    }else{
      dispatch(addToWishlist(product));
      alert("Item added to wishlist...")
    }
  }

  const handleAddToCart = (product) => {
    const existingProduct = cart.find(item=>item.id==product.id)
    if(existingProduct){
      dispatch(addToCart(product));
      alert("Items added...");
    }else{
      dispatch(addToCart(product));
      alert("Item added...")
    }
  }

  console.log(allProducts)
  return (
    <div>
        <Header insideHome/>
      <div style={{ marginTop: "100px" }} className="container-fluid">
        {loading?<div className='text-center'>
           <Spinner animation="border" variant="danger" />
        </div>: <Row>
          {allProducts?.length>0?allProducts.map(product=>(
            <Col className='m-3' key={product.id}>
            <Card style={{ width: '18rem' }}>
              <Link to={`/view/${product.id}`}><Card.Img variant="top" src={product?.thumbnail} />
              </Link>
              <Card.Body>
                <Card.Title>{product?.title}</Card.Title>
                <Card.Text>
                  {product?.description.slice(0,50)}...
                </Card.Text>
                <div className="d-flex justify-content-between">
                  <Button onClick={()=>handleAddToWishlist(product)} className='btn btn-light'><i class="fa-solid fa-heart text-danger"></i></Button>
                  <Button onClick={()=>handleAddToCart(product)} className='btn btn-light'><i class="fa-solid fa-cart-shopping text-warning"></i></Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
          )):null}
          
        </Row>}
       
      </div>
    </div>
  )
}

export default Home