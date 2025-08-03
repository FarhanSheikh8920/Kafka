import bgImage from './image/new.jpg';
import React from 'react';

const LandingPage = () => {
  
  
  const emitEvent = (eventName) => {
   fetch('http://localhost:9098/producer/event', {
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
  emitEvent('userClick');


  }
const readMore = () => {
  window.open("https://www.dataversity.net/brief-history-deep-learning/", "_blank");
};
    return (<>

        <div className="course-container">
        <h1>Deep Learning course </h1>
        <p>This course covers foundational deep learning theory and practice. We begin with how to think about deep learning
        </p>
        <button onClick={readMore}>Read More</button>
        </div> 
       
    <div className="landing-page">
      <h2>Welcome to the Enrollment System</h2>
      <p>Your journey to a better education starts here.</p>
      <button onClick={handleCourse}>Get Started</button>
    </div>
  

    </>
  );
}
export default LandingPage;