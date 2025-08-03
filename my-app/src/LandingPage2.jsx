


const LandingPage2 = () => {
  
  
  const emitEvent = (eventName) => {
   fetch('http://localhost:9098/producer/event2', {
     method: 'POST',
     headers: {
         'Content-Type': 'application/json',
     },
     body: JSON.stringify({ eventName }),
     }).then(response => {
       if (!response.ok) {
         throw new Error('Network response was not ok');
       }
    }).catch(error => {
        console.error('Error:', error);
    });
  };
  
  const handleCourse = () => {
  emitEvent('userClickBuyNow');

  }
const product = {
    id: 1,
    name: 'Deep Learning Course',
    price: 499,
  };
const AddtoCard = () => {
     // Get existing cart from localStorage (or empty array if not found)
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

    // Add current product to cart
    const updatedCart = [...existingCart, product];

    // Save updated cart back to localStorage
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    alert("Product added to cart!");
};
    return (<>

        <div className="course-container">
        <h1> Add to Cart</h1>
        <p>
        This course covers foundational deep learning theory and practice. We begin with how to think about deep learning
        </p>
        <button onClick={AddtoCard}>Add to Cart</button>
        </div> 
       
    <div className="landing-page">
      <h2>Buy For lifetime </h2>
      <p>Your journey to a better education starts here.</p>
      <button onClick={handleCourse}>Buy Now</button>
    </div>
  

    </>
  );
}
export default LandingPage2;