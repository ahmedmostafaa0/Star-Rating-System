import { useState } from "react";
import Star from "./Star";

const Rating = () => {
  const [rating, setRating] = useState(0);
  const handleRating = (starIndex, isLeftHalf) => {
    const newRating = isLeftHalf ? starIndex + .5 : starIndex + 1
    setRating(newRating)
  }
  return (
    <div className="bg-[#f5ffbe] p-6 sm:p-10 md:p-14 lg:p-18 rounded-xl shadow-xl text-center">
      <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-gray-600 font-bold mb:4 sm:mb-6">
        Star Rating
      </h1>
      <div className="flex justify-center mb-4 gap-1 sm:gap-2">
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            index={index}
            rating={rating}
            onRatingChange={handleRating}
          />
        ))}
      </div>
      <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-gray-600">
        {rating} out of 5
      </div>
    </div>
  );
};

export default Rating;
