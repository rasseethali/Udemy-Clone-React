import two from "../assets/image/c1.jpg";
import three from "../assets/image/c2.jpg";
import four from "../assets/image/c3.jpg";
import five from "../assets/image/c4.jpg";

// Popular Section
function Popularsection() {
  return (
    <div className="popular">
      <h1 className="popular__title">Most Popular</h1>
      <p className="popular__subtitle">Pick the best fit</p>

      <div className="popular__container">

        <div className="course-card">
          <img src={two} alt="Python Data Visualization Masterclass" />
          <h3>2023 Python Data Visualization Masterclass</h3>
          <p>Col Steele</p>
          <p>4.9 ⭐⭐⭐⭐</p>
          <p>₹449 <del>₹1999</del></p>
        </div>

        <div className="course-card">
          <img src={three} alt="Web Development Bootcamp" />
          <h3>Web Development Bootcamp 2023 | Advanced</h3>
          <p>Col Steele</p>
          <p>4.9 ⭐⭐⭐⭐</p>
          <p>₹449 <del>₹1999</del></p>
        </div>

        <div className="course-card">
          <img src={four} alt="UI/UX with Figma" />
          <h3>Master UI/UX Designing with Figma 2023</h3>
          <p>Col Steele</p>
          <p>4.9 ⭐⭐⭐⭐</p>
          <p>₹449 <del>₹1999</del></p>
        </div>

        <div className="course-card">
          <img src={five} alt="Programming with EMC" />
          <h3>Basic to Advanced Programming with EMC</h3>
          <p>Col Steele</p>
          <p>4.9 ⭐⭐⭐⭐</p>
          <p>₹449 <del>₹1999</del></p>
        </div>

      </div>
    </div>
  );
}

export default Popularsection
