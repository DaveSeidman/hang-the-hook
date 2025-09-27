import React, { useEffect, useRef, useState } from "react";
import "./index.scss";

const FULLSCREEN_ERRS_TO_IGNORE = new Set([
  "document is not in a state that allows fullscreen",
  "fullscreen error",
]);

export default function App() {


  return (
    <div className="app">
      <iframe className="app-form" src="https://docs.google.com/forms/d/e/1FAIpQLSe6MZI2ZfFJDuRYi8SaFahWD_9Cvf6NEMBwAS4D_1o0UbFfRQ/viewform?usp=header" />
    </div>
  );
}
