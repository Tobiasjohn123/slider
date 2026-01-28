import React, { useState, useEffect } from 'react';
import data from './data';
import Sliders from './slider';
function App() {
  const [index,setIndex] = useState(0)
const nextSlide = () => {
  // what goes here?
  setIndex(index === index.length -1 ? 0 : index +1)
}

const prevSlide = () => {
  // what goes here?
}
  return (
    <>
     <Sliders  {...data[index]} nextSlide={nextSlide}/>
    </>
  )
}

export default App;
