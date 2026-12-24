import { href } from '../lib';

export function NotFound() {
  return (
    <main id="main">
      <header className="band">
        <div className="wrap title">
          <h1>Nothing here</h1>
          <p>
            There’s no page at this address. Try <a href={href()}>the home page</a>.
          </p>
        </div>
      </header>
    </main>
  );
}
