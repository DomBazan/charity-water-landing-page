import './App.css';
import { IconBox, IconRoll, IconGraduation } from './Icons';
import cwLogo2 from './image/cw_logo-2.png';
import cwLogo from './image/cw_logo.png';
import waterCan from './image/water-can-transparent.png';
import screenshot from './image/Screenshot 2025-08-30 at 9.56.38 PM.png';

function App() {
  return (
    <div className="App">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content curved-container">
          <img src={waterCan} alt="Water Canister" className="hero-water-can left" />
          <div className="hero-text">
            <h1>
              Turn Your Passion <br /> Into Proven Impact
            </h1>
            <p>
              <img src={waterCan} alt="Water Canister" className="inline-icon" />
              Charity: water makes it simple to support clean water projects with complete transparency, empowering you to see the lives you’ve changed and the communities you’ve strengthened.
            </p>
            <a href="#donate" className="donate-button">
              Donate Now
            </a>
          </div>
          {/* Remove the right jerry can image to keep layout clean */}
          {/* <img src={waterCan} alt="Water Canister" className="hero-water-can right" /> */}
        </div>
      </section>

      {/* Impact Story Section */}
      <section className="story">
        <div className="impact-image-container">
          <img
            src={screenshot}
            alt="Impact Story Screenshot"
            className="impact-image"
          />
          <div className="impact-text curved-container">
            <h2>See the Change You Create</h2>
            <div className="impact-point">
              <IconBox className="impact-icon" />
              <div>
                <h3>Empower Communities</h3>
                <p>Your support directly impacts lives by providing access to clean water.</p>
              </div>
            </div>
            <div className="impact-point">
              <IconRoll className="impact-icon" />
              <div>
                <h3>See Your Impact</h3>
                <p>Track every dollar and witness the tangible change you create.</p>
              </div>
            </div>
            <div className="impact-point">
              <IconGraduation className="impact-icon" />
              <div>
                <h3>Time is Money</h3>
                <p>Students can volunteer time to make a difference, even without donating.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="call-to-action" id="donate">
        <h2>Make Every Drop Count</h2>
        <p>
          Join thousands of students who are helping solve the global water crisis. Whether you give once, start a fundraiser, or volunteer, your support creates real, measurable change.
        </p>
        <button className="donate-button">Donate Today</button>
      </section>

      {/* Footer */}
      <footer>
        <img src={cwLogo2} alt="charity water logo" className="footer-logo" />
      </footer>
    </div>
  );
}

export default App;
