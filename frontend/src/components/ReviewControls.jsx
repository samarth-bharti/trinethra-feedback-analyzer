import { useState } from "react";

const options = ["Accept", "Needs Review", "Reject"];

function ReviewControls() {
  const [selected, setSelected] = useState("Needs Review");

  return (
    <div className="review-controls" aria-label="Review controls">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={selected === option ? "review-button active" : "review-button"}
          onClick={() => setSelected(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default ReviewControls;
