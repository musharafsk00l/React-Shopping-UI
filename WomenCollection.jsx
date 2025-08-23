import React from 'react'

const WomenCollection = (props) => {
    const {title, image1, image2, image3, image4, image5, image6, image7, image8} = props.ladiesFashion
  return (
    <div className='collectionSection'>
      <h2> {title} </h2>
      {/*<img src="images\LadiesBanner.jpeg" alt="LadiesBanner" />*/}
<div className="ladiesImages">
      <img src="images\Women\image1.jpg" alt={title} />
      <img src="images\Women\image2.jpg" alt={title} />
      <img src="images\Women\image3.jpg" alt={title} />
      <img src="images\Women\image4.jpg" alt={title} />
      <img src="images\Women\image5.jpg" alt={title} />
      <img src="images\Women\image6.jpg" alt={title} />
      <img src="images\Women\image7.jpg" alt={title} />
      <img src="images\Women\image8.jpg" alt={title} />
</div>
    </div>
  )
}

export default WomenCollection
