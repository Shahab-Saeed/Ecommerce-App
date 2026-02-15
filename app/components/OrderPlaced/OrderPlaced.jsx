"use client"
import React from 'react'

const OrderPlaced = ({setorderPlaced}) => {
  return (
    <section className='flex justify-center items-center bg-black/95 fixed inset-0 z-40'>
        <div className="bg-zinc-100 p-8 w-[400px] rounded-lg border-1 border-zinc-300 text-center">
                <h2 className='text-3xl text-green-600 font-bold'>Order Placed</h2>
                <p className='text-zinc-800 my-4'>Thanks for your purchase!</p>
                <button 
                onClick={()=>setorderPlaced(false)}
                className='px-6 py-3 bg-blue-600 cursor-pointer active:bg-blue-700 text-white rounded'>Close</button>
        </div>
    </section>
  )
}

export default OrderPlaced
