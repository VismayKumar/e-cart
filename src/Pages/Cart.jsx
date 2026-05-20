import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'
import Header from '../Components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { decrementCart, emptyCart, incrementCart, removeFromCart } from '../Redux/slice/cartSlice'

function Cart() {
      const cart = useSelector(state=>state.cartReducer)

      const [total,setTotal] = useState(0);

      const dispatch = useDispatch();

      useEffect(()=>{
        if(cart.length>0){
            setTotal(cart.map(item=>item.totalPrice).reduce((p1,p2)=>p1+p2).toFixed(2));
        }else{
            setTotal(0)
        }
      },[cart])

  return (
    <>
     <Header/>
    <div style={{marginTop:'100px'}}>
       
       {cart.length>0?(<div className='container-fluid row w-100'>
            <div className="col-lg-1"></div>
            <div className="col-lg-6">
                <div className="card rounded mt-3 p-3">
                    <table>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Title</th>
                                <th>Image</th>
                                <th>Quantity</th>
                                <th>Price</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cart.map((product,index)=>(
                                <tr>
                                <td>{index+1}</td>
                                <td>{product.title}</td>
                                <td><img src={product.thumbnail} alt="" /></td>
                                <td>
                                    <button onClick={()=>dispatch(decrementCart(product.id))} className='btn text-danger fw-bolder'>-</button>
                                    <input className='tex-center' readOnly value={product.quantity} type="text" style={{width:"25%"}} />
                                    <button onClick={()=>dispatch(incrementCart(product))} className='btn text-success fw-bolder'>+</button>
                                </td>
                                <td className='text-danger'>{product.totalPrice}</td>
                                <td>
                                    <button onClick={()=>dispatch(removeFromCart(product))} className='btn'><i class="fa-solid fa-trash text-danger"></i></button>
                                </td>
                            </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="d-flex justify-content-between mt-2">
                        <button onClick={()=>dispatch(emptyCart())} className='btn btn-danger'>Empty Cart</button>
                        <Link to={'/'} className='btn btn-warning'>Shop More</Link>
                    </div>
                </div>
            </div>
            <div className="col-lg-4">
                <div className="card shadow p-5">
                    <h1>Cart Summary</h1>
                    <h2>Total Products:</h2>
                    <h3>Total Price: <span className='text-danger'>{total}</span></h3>
                </div>
                <div className="d-grid m-2">
                    <button className='btn btn-success rounded'>Checkout</button>
                </div>
            </div>
            <div className="col-lg-1"></div>
        </div>):<div className='text-center'>
          <img src="https://krosfitsports.com/public/empty-cart.gif" alt="" />
          <h1 className='text-danger mt-5'>Your WishList is Empty...</h1>
        </div>}
        
        


    </div>
    </>
  )
}

export default Cart