const Star = ({ index, rating, onRatingChange }) => {
    const handleLeftClick = () => onRatingChange(index, true)
    const handleRightClick = () => onRatingChange(index, false)

    const isFullStar = rating >= index + 1
    const isHalfStar = rating >= index + .5 && rating < index + 1
    const starClass = isFullStar ? 'bxs-star' : isHalfStar ? 'bxs-star-half' : 'bx-star'

  return (
    <div className="relative">
      <i
        className={`bx ${starClass} text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-green-400`}
      ></i>
    <button onClick={handleLeftClick} className="absolute top-0 left-0 w-1/2 h-full cursor-pointer" />
    <button onClick={handleRightClick} className="absolute top-0 right-0 w-1/2 h-full cursor-pointer" />
    </div>
  );
};

export default Star;
