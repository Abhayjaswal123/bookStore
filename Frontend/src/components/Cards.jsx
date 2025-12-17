import React from 'react'

const Cards = ({item}) => {

    const {image, name, category, Title, price} = item || {};
  return (
    <>
      <div className='mt-4 my-9 px-2'>
        <div className="card bg-base-100 shadow-sm hover:scale-105 duration-300 dark:bg-slate-900 dark:text-white dark:border">
  <figure>
    <img
      className='cover '
      src= {image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      {name}
      <div className="badge badge-secondary">{category}</div>
    </h2>
    <p>{Title}</p>
    <div className="card-actions flex justify-between">
      <div className="badge badge-outline">${price}</div>
      <div className="cursor-pointer rounded-full border-[1px] hover:bg-pink-500 hover:text-white px-2 py-1 duration-200">Buy Now</div>
    </div>
  </div>
</div>
      </div>
    </>
  )
}

export default Cards
