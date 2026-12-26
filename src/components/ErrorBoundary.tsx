import React from 'react';
import { Link } from 'react-router-dom';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('Unhandled page render error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="utility-page-wrap">
          <div className="utility-page-content _404">
            <h1 className="h1-heading-main _404">Something went wrong</h1>
            <p className="paragraph">
              We hit a snag loading this page. Head back home to keep browsing Eats nRoots.
            </p>
            <div className="button-container inline-block">
              <Link
                to="/"
                className="button utility _02 w-button"
                onClick={() => this.setState({ hasError: false })}
              >
                Go Home
              </Link>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
