import React from 'react'

export default function Sliders({id, image, name, title, quote,nextSlide}) {
  return (
     <>
   
 <>
  <div className="d-flex justify-content-center align-items-center vh-50 mt-5">
    <div className="slider position-relative" style={{ width: '400px' }}>
      {/* Card */}
      <div className="card text-center">
        <img src={image} className="card-img-top" alt={name} />
        <div className="card-body">
          <h5 className="card-title">{name}</h5>
          <h6 className="card-subtitle mb-2 text-muted">{title}</h6>
          <p className="card-text">{quote}</p>
        </div>
      </div>
      
      {/* Previous Button */}
      <button className="btn btn-primary position-absolute top-50 start-0 translate-middle-y rounded-circle">
        &lt;
      </button>
      
      {/* Next Button */}
      <button className="btn btn-primary position-absolute top-50 end-0 translate-middle-y rounded-circle"  onClick={nextSlide}>
        &gt;
      </button>
    </div>
  </div>
</>
</>
     
     
  )
}
