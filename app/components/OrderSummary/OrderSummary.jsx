"use client"

import React from 'react'

const OrderSummary = ({setCart, setorderSummary, cart,subTotal,shippingfee, orderTotal, setorderPlaced}) => {

    const handlePlaceOrder=()=>{
        setorderSummary(false)
        setorderPlaced(true)
        setCart([])
    }

  return (
    <section className='flex justify-center items-center bg-black/95 fixed inset-0 z-40'>
        <div className="bg-zinc-100 p-8 w-[600px] rounded-lg border-1 border-zinc-300">
            <h2 className='text-3xl text-zinc-800 font-bold mb-5 text-center'>Order Summary</h2>
            <div>
                <div>
                    {
                        cart.map(item=>(
                            <div key={item.i} className='flex justify-between items-center border-b border-zinc-300 '>
                                <span className='text-zinc-800 py-2'>{item.name}(X{item.quantity})</span>
                                <span className='text-zinc-800 py-2'>${(item.price*item.quantity).toFixed(2)}</span>
                            </div>


                        ))
                    }
                </div>

                <div className='flex justify-between pt-3' >
                    <span className='text-zinc-800'>SubTotal</span>
                    <span className='text-zinc-800'>${subTotal.toFixed(2)}</span>
                </div>
                <div className='flex justify-between py-3' >
                    <span className='text-zinc-800'>Shipping & Handling</span>
                    <span className='text-zinc-800'>${shippingfee.toFixed(2)}</span>
                </div>
                <div className='flex justify-between pt-3 border-t-1 border-zinc-400 mb-5' >
                    <span className='text-blue-800 font-bold text-xl'>Order Total</span>
                    <span className='text-blue-600 font-bold text-xl'>${orderTotal.toFixed(2)}</span>
                </div>
            </div>

            <div className='flex mt-10 gap-x-3'>
                <button 
                onClick={()=> setorderSummary(false)}
                className='bg-zinc-800 flex-1 py-3 active:bg-zinc-900 cursor-pointer text-white rounded-lg'>Close</button>
                <button 
                onClick={handlePlaceOrder}
                className='bg-blue-600 flex-1 py-3 active:bg-blue-700 cursor-pointer text-white rounded-lg'>Place Order</button>
            </div>
        </div>
    </section>
  )
}

export default OrderSummary
