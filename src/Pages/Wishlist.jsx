import React from 'react'
import { Card, Button, Col, Row } from 'react-bootstrap'
import Header from '../Components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromWishlist } from '../Redux/slice/wishlistSlice';
import { addToCart } from '../Redux/slice/cartSlice';

function Wishlist() {
  const {wishlist} = useSelector(state=>state.wishlistReducer);
  const dispatch = useDispatch();
  const cart = useSelector(state=>state.cartReducer)

  const handleRemove = (product)=>{
    dispatch(removeFromWishlist(product.id))
  }

  const handleAddToCart = (product) => {
      dispatch(addToCart(product));
      dispatch(removeFromWishlist(product.id))
      alert("Product added to cart successfully...")
    }
  
  
  return (
    <>
    <Header/>
    <div style={{ marginTop: "100px" }} className='container-fluid'>
        
        
      <Row>
        {wishlist?.length>0?wishlist.map((product,index)=>(<Col key={index} className='m-3'>
          <Card style={{ width: '18rem' }}>
            
              <Card.Img
                variant="top"
                src={product.thumbnail}
              />
          

            <Card.Body>
              <Card.Title>{product.title}</Card.Title>

              <Card.Text>
                {product.description.slice(0,50)}
              </Card.Text>

              <div className="d-flex justify-content-between">
                <Button onClick={()=>handleRemove(product)} className='btn btn-light'>
                  <i className="fa-solid fa-trash text-danger"></i>
                </Button>

                <Button onClick={()=>handleAddToCart(product)} className='btn btn-light'>
                  <i className="fa-solid fa-cart-shopping text-warning"></i>
                </Button>
              </div>
            </Card.Body>

          </Card>
        </Col>)):<div className='text-center'>
          <img src="https://krosfitsports.com/public/empty-cart.gif" alt="" />
          <h1 className='text-danger mt-5'>Your WishList is Empty...</h1>
        </div>}
      </Row>
    </div>
    </>
  )
}

export default Wishlist