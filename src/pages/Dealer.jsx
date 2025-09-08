import React from 'react'

const Dealer = () => {
    
  const products = [
    { name: "Wings Of Fire", stock: 20,img:"" },
    { name: " Psychology of money book", stock: 15 },
    { name: "Neha", stock: 10 },
  ];
  return (
     <div className="container mt-5">
      <h2 className='text-center'>Stacks</h2>
      <div className="row">
        {products.map((p, i) => (
          <div className="col-md-4 mb-3" key={i}>
            <div className="card p-3 shadow">
              <h5>{p.name}</h5>
              <p>Stock: {p.stock}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dealer