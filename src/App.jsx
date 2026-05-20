import { useEffect, useState } from "react";
import BsodScreen from "./components/BsodScreen";

function App() {
  const [showPopup, setShowPopup] = useState(false);
  const [showBsod, setShowBsod] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleRefresh = async () => {
    try {
      await document.documentElement.requestFullscreen();
    } catch (err) {
      console.log(err);
    }

    setShowBsod(true);
  };

  if (showBsod) {
    return <BsodScreen />;
  }

  return (
    <div className="landingPage">
      <div className="overlay"></div>

      {!showPopup && (
        <div className="loaderWrapper">
          <div className="loader"></div>

          <p className="loadingText">Loading page...</p>
        </div>
      )}

      {showPopup && (
        <div className="popup">
          <h2>The Page is taking longer than expected.</h2>

          <p>Try refreshing the page.</p>

          <button onClick={handleRefresh}>Refresh</button>
        </div>
      )}
    </div>
  );
}

export default App;
