import React, { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap'
import Header from '../Components/Header'
import { useParams } from 'react-router'
import { useDispatch, useSelector } from 'react-redux';
import { addToWishlist, removeFromWishlist } from '../Redux/slice/wishlistSlice';
import { addToCart } from '../Redux/slice/cartSlice';

function View() {
  const {id} = useParams();
  const[product,setProduct] = useState({})
  const dispatch = useDispatch();
  const {wishlist} = useSelector(state=>state.wishlistReducer);
  const cart = useSelector(state=>state.cartReducer)

  const handleAddToWishlist = (product) => {
    const existingProduct = wishlist.find(item=>item.id==product.id);
    if(existingProduct){
      alert("Product already in WishList...")
    }else{
      dispatch(addToWishlist(product));
      alert("Item added to WishList...")
    }
  }

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    dispatch(removeFromWishlist(product.id))
    alert("Product added to cart successfully...")
  }

  useEffect(()=>{
    const allProducts = JSON.parse(localStorage.getItem("allProducts"));
    setProduct(allProducts?.find(item=>item.id == id));
  },[])

  console.log(product);

  return (
    <div>
        <Header/>
      <div style={{marginTop:"200px"}}>
        <div className="row w-100 container">
          <div className="col-lg-4 mt-5">
            <img src={product.thumbnail} alt="" />
          </div>
          <div className="col-lg-2"></div>
          <div className="col-lg-6 mt-5">
            <p>pid:{product.id}</p>
            <h1>{product.title}</h1>
            <p>{product.description}</p>
            <h3>Price: <span className='text-danger'>{product.price}</span></h3>
            <div className='d-flex justify-content-between'>
                <Button onClick={() => handleAddToWishlist(product)} className='btn btn-info rounded'>wishlist<i class="fa-solid fa-heart text-danger"></i></Button>
                <Button onClick={()=>handleAddToCart(product)} className='btn btn-info rounded'>Cart<i class="fa-solid fa-cart-shopping text-warning"></i></Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default View