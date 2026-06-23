import "./Diet.css";

function Diet() {
  return (
    <div className="diet">
      <h1>Diet Recommendations</h1>

      <div className="diet-card">
        <h2>🤒 Fever</h2>
        <h3>Foods to Eat</h3>
        <ul>
          <li>Soup</li>
          <li>Fresh Fruits</li>
          <li>Coconut Water</li>
          <li>Warm Water</li>
        </ul>

        <h3>Foods to Avoid</h3>
        <ul>
          <li>Junk Food</li>
          <li>Soft Drinks</li>
          <li>Oily Foods</li>
        </ul>
      </div>

      <div className="diet-card">
        <h2>🤧 Cold & Cough</h2>
        <h3>Foods to Eat</h3>
        <ul>
          <li>Honey</li>
          <li>Ginger Tea</li>
          <li>Warm Water</li>
        </ul>

        <h3>Foods to Avoid</h3>
        <ul>
          <li>Ice Cream</li>
          <li>Cold Drinks</li>
        </ul>
      </div>

      <div className="diet-card">
        <h2>🩸 Diabetes</h2>
        <h3>Foods to Eat</h3>
        <ul>
          <li>Vegetables</li>
          <li>Whole Grains</li>
          <li>Nuts</li>
        </ul>

        <h3>Foods to Avoid</h3>
        <ul>
          <li>Sugar</li>
          <li>Sweets</li>
          <li>Soft Drinks</li>
        </ul>
      </div>
    </div>
  );
}

export default Diet;