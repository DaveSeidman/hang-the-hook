import React, { useEffect, useRef, useState } from "react";
import "./index.scss";

const FULLSCREEN_ERRS_TO_IGNORE = new Set([
  "document is not in a state that allows fullscreen",
  "fullscreen error",
]);

export default function App() {


  return (
    <div className="app">
      <iframe className="app-form" src="https://form.everestwebdeals.co/?form=cf5392e15e061528acf246b11042a14e" />
    </div>
  );
}
