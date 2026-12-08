'use client';

function throwAnError() {
  throw new Error('Boom');
}

function rejectAPromise() {
  Promise.reject(new Error('Nobody handles this'));
}

// Two buttons for checks that watch the page's errors.
export default function ErrorButtons() {
  return (
    <>
      <button className="button" type="button" onClick={throwAnError}>
        Throw an error
      </button>
      <button className="button" type="button" onClick={rejectAPromise}>
        Reject a promise
      </button>
    </>
  );
}
