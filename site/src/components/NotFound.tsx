import { href } from '../lib';

export function NotFound() {
  return (
    <main id="main" className="wrap split">
      <div className="intro">
        <h1>Nothing here</h1>
        <p>
          There’s no page at this address. Try <a href={href()}>the home page</a>.
        </p>
      </div>
    </main>
  );
}
