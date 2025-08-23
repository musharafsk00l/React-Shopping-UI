import React from 'react'

const Collections = (props) => {
  const {title, image1, image2, image3, image4, image5, image6, image7} = props.gentsFashion
  return (
    <div className='collectionSection'>
      <h2>{title}</h2>

<div className="menImages">
      <img src="images\Men\image1.jpg" alt={title} />
      <img src="images\Men\image2.jpg" alt={title} />
      <img src="images\Men\image3.jpg" alt={title} />
      <img src="images\Men\image4.jpg" alt={title} />
      <img src="images\Men\image5.jpg" alt={title} />
      <img src="images\Men\image6.jpg" alt={title} />
      <img src="images\Men\image7.jpg" alt={title} />

</div>
</div>
  )
}

export default Collections
