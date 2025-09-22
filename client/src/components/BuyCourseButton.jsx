import React from 'react';
   

function BuyCourseButton({ purchased, handleBuyCourse, handleContinueCourse }) {
  return (
    <div className="flex justify-center p-4">
      {purchased ? (
        <Button
          onClick={handleContinueCourse}
          className="w-full bg-green-600 hover:bg-green-700"
        >
          Continue Learning
        </Button>
      ) : (
        <Button
          onClick={handleBuyCourse}
          className="w-full bg-blue-600 hover:bg-blue-700"
        >
          Buy Now
        </Button>
      )}
    </div>
  );
}

export default BuyCourseButton;
