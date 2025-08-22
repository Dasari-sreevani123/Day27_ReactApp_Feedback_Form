import React, { useState, useEffect } from "react";

function FeedbackForm() {
  const [comment, setComment] = useState("");
  const [milestone, setMilestone] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(true); // simulate login status
  const [error, setError] = useState("");

  //  Logging when form is opened
  useEffect(() => {
    console.log("[LOG] Feedback Form opened");
  }, []);

  //  Authentication check
  if (!isLoggedIn) {
    return <p> Please login to access this form.</p>;
  }

  //  Handle Submit with Validation + Logging
  const handleSubmit = (e) => {
    e.preventDefault();


    if (!comment || !milestone) {
      setError(" Please fill all fields before submitting.");
      console.log("[LOG] Validation error occurred");
      return;
    }


    console.log(`[LOG] Form submitted with milestone=${milestone}`);
    console.log(`[LOG] Comment: ${comment}`);

    
    alert(` Feedback saved!\nComment: ${comment}\nMilestone: ${milestone}`);

    setComment("");
    setMilestone("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded">
      <h2>Employee Feedback Form</h2> <br/>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div>
        <label>Comments:</label>
        <input
          type="text"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Write your feedback..."
        />
      </div>

      <div>
        <label>MileStone2 Completed?</label><br/>
        <select
          value={milestone}
          onChange={(e) => setMilestone(e.target.value)}
        >
          <option value="">--Select--</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>
      </div><br/>

      <button type="submit">Submit</button>
    </form>
  );
}

export default FeedbackForm;
