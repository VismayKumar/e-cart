import React, { useEffect, useState } from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link } from 'react-router-dom';
import Form from 'react-bootstrap/Form';
import { Badge } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { searchProducts } from '../Redux/slice/productSlice';

function Header({insideHome}) {
  const dispatch = useDispatch();

  const {wishlist} = useSelector(state=>state.wishlistReducer); // or directly put wishlist.length inside the wish list icon's count

  const[wishlistCount,setwishtlistCount] = useState(0)
  const[cartCount,setCartCount] = useState(0)
  const cart = useSelector(state=>state.cartReducer)

  useEffect(()=>{
    setwishtlistCount(wishlist.length)
    setCartCount(cart.length)
  },[wishlist,cart])
  return (
    <>
      <Navbar expand="lg" className="bg-info fiexed-top" >
      <Container>
        <Navbar.Brand>
          <Link to={'/'} style={{textDecoration:"none", fontSize:"30px", color:"yellow"}}>
            <i className="fa-solid fa-truck-ramp-box fa-shake"></i>   E-Cart</Link>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        {insideHome&& 
        <Form.Control 
        type="text" 
        placeholder="Search" 
        className='ms-5 w-25' 
        onChange={e=>dispatch(searchProducts(e.target.value.toLowerCase()))}/>
        }
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link className='btn btn-outline-light'>
              <Link to={'/wishlist'} style={{color:"black" , fontWeight:"bold" ,textDecoration:"none"}}><i className="fa-solid fa-heart text-danger"></i>Wishlist<Badge bg='success rounded ms-2 border border-2 border-black'>{wishlistCount}</Badge></Link>
            </Nav.Link>
            <Nav.Link className='btn btn-outline-light ms-2'>
              <Link to={'/cart'} style={{color:"black" , fontWeight:"bold" ,textDecoration:"none"}}><i class="fa-solid fa-cart-shopping text-warning"></i>Cart<Badge bg='success rounded ms-2 border border-black border-2'>{cartCount}</Badge></Link>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </>
  )
}

export default Header