import Link from './components/Link';
import { Footer, Header } from './components/Chrome';
import { site } from './site';

export default function NotFound() {
  return (
    <>
      <Header plain={!site.launched} />
      <main className="wrap band tall">
        <h1>This page isn’t here</h1>
        <p>The link may be old, or the address may have a typo.</p>
        <p className="actions"><Link className="btn dark" href="/">Go to the home page</Link></p>
      </main>
      <Footer plain={!site.launched} />
    </>
  );
}
