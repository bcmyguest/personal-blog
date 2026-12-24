import { href } from '../lib';

export function NotFound() {
  return (
    <main id="main" className="wrap split">
      <div className="intro">
        <h1>Nothing here</h1>
        <p>
          There’s no page at this address. The projects are all on <a href={href()}>the list</a>.
        </p>
      </div>
    </main>
  );
}
