import { Link } from 'react-router-dom';
import { PageShell } from '../components/PageShell';

export function NotFoundPage() {
  return (
    <PageShell
      title="Not Found — Eats nRoots"
      description="The page you’re looking for doesn’t exist—but the crunchy makhana does. Head back to Eats nRoots to keep snacking."
      showCart={false}
    >
      <div className="utility-page-wrap">
        <div className="utility-page-content _404">
          <h1 className="h1-heading-main _404">Page Not Found</h1>
          <div className="paragraph">
            The page you are looking for doesn&apos;t exist or has been moved
          </div>
          <div className="button-container inline-block">
            <Link to="/" className="button utility _02 w-button">
              Go Home
            </Link>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
