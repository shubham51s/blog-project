import React, { useEffect, useState } from "react";
import Spinner from "./Spinner";

function GlobalLoaderComp() {
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    // added message due to backend cold start
    const timer = setTimeout(() => {
      setShowMessage(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed w-full h-screen inset-0 z-[9999] flex flex-col items-center justify-center custom-bg-2 custom-gap-4">
      <Spinner />
      {showMessage && (
        <div className="text-center padding59 animate-fade-in margin79">
          <p className="font-10 color-4 font-medium">Server is waking up. This may take a few seconds...</p>
        </div>
      )}
    </div>
  );
}

export default GlobalLoaderComp;
