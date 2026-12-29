import { freeMonths } from '../plans';
import { Footer, Header } from './Chrome';
import { CityVideo } from './CityVideo';
import { HostButton } from './HostForm';
import { PlayRobot } from './PlayRobot';
import { T } from './T';

/** What tumakuru360.in shows until launch. Shop owners can already send the form. */
export function ComingSoon() {
  return (
    <>
      <main className="hero soon">
        <CityVideo />
        <Header overlay plain />
        <div className="wrap">
          <div className="hero-copy">
            <h1><T en="Something new is coming to Tumakuru" kn="ತುಮಕೂರಿಗೆ ಹೊಸದೊಂದು ಬರುತ್ತಿದೆ" /></h1>
            <p><T en="The city’s shops, services and landmarks, all in one place." kn="ನಮ್ಮ ಊರಿನ ಅಂಗಡಿ, ಸೇವೆ ಮತ್ತು ತಾಣಗಳು, ಎಲ್ಲವೂ ಒಂದೇ ಕಡೆ." /></p>
            <div className="first">
              <h2><T en="Own a business? Be one of the first." kn="ನಿಮ್ಮದು ವ್ಯಾಪಾರವೇ? ಮೊದಲಿಗರಾಗಿ." /></h2>
              <p><T en={`We build your page, free for ${freeMonths} months.`} kn={`ನಿಮ್ಮ ಪುಟ ಮಾಡುತ್ತೇವೆ, ${freeMonths} ತಿಂಗಳು ಉಚಿತ.`} /></p>
              <HostButton className="btn"><T en="List your business" kn="ವ್ಯಾಪಾರ ಸೇರಿಸಿ" /></HostButton>
            </div>
          </div>
          <PlayRobot />
        </div>
      </main>
      <Footer plain />
    </>
  );
}
