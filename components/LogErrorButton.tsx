'use client';

// Logs an error to the console from this file, at a known line.
export default function LogErrorButton() {
  function logAnError() {
    console.error('Could not load the price list');
  }
  return (
    <button className="button" type="button" onClick={logAnError}>
      Log an error
    </button>
  );
}
