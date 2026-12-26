import { Fragment } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BLOG_ARTICLES, getBlogBySlug } from '../content/blogs';
import { useGsapAnimations } from '../hooks/useGsapAnimations';
import { PageShell } from '../components/PageShell';
import { NotFoundPage } from './NotFoundPage';

export function BlogArticlePage() {
  const { slug = BLOG_ARTICLES[0].slug } = useParams();
  const article = getBlogBySlug(slug);

  useGsapAnimations(`blog-${slug}`);

  if (!article) {
    return <NotFoundPage />;
  }

  return (
    <PageShell
      title={`${article.title} — Eats nRoots Journal`}
      description={article.subtitle}
      navVariant="light"
    >
      {/* Hero */}
      <section
        style={{ backgroundImage: `url("${article.heroImage}")` }}
        className="section blog-post-hero"
      >
        <div className="w-layout-blockcontainer blog-hero-container article w-container">
          <div className="blog-post-hero-heading-box-wrapper">
            <div className="blog-category-buttons-container">
              <span className="blog-category-button w-inline-block">
                <div className="topic">{article.category}</div>
              </span>
            </div>
            <div className="text-box-04">
              <h1 className="blog-heading-h1 general">{article.title}</h1>
              <div className="text-box">
                <div className="paragraph no-margin white">{article.subtitle}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Body — 100% Authentic Makhana Editorial Copy */}
      <section className="section">
        <div className="w-layout-blockcontainer container blog-body w-container">
          <div className="article-text-wrapper">
            <div className="blog-post-rich-text post-body w-richtext">
              {article.sections.map((sec) => (
                <Fragment key={sec.heading}>
                  <h2>{sec.heading}</h2>
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                  {sec.quote && <blockquote>{sec.quote}</blockquote>}
                  {sec.bullets && (
                    <ul role="list">
                      {sec.bullets.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </Fragment>
              ))}
              <p>
                Ready to taste the difference?{' '}
                <Link to="/all-products">Explore all 6 roasted makhana flavors →</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="section">
        <div className="w-layout-blockcontainer container blog-recent w-container">
          <div className="heading-grid flex-vertical-left-large-mobile">
            <div className="grid-block ss-grid-blog-related">
              <div className="text-box">
                <h2 className="h2-main-heading recent-blogs">
                  Explore our curated list of related articles{' '}
                </h2>
                <div className="button-holder-container">
                  <Link
                    to={`/blog-article/${BLOG_ARTICLES[0].slug}`}
                    className="button-holder yellow w-inline-block"
                  >
                    <div className="button-hover-background">
                      <div className="second-button-text-wrapper">
                        <div className="button-text-block-second">View all</div>
                      </div>
                    </div>
                    <div className="first-text-button-wrapper">
                      <div className="button-text-block-first">View all</div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="blog-collection-general w-dyn-list">
            <div role="list" className="blog-collection-listicle w-dyn-items">
              {BLOG_ARTICLES.map((post) => (
                <div key={post.slug} role="listitem" className="blog-collection-item w-dyn-item">
                  <Link
                    to={`/blog-article/${post.slug}`}
                    aria-current={post.slug === article.slug ? 'page' : undefined}
                    className={`blog-card-wrapper light-tan w-inline-block${
                      post.slug === article.slug ? ' w--current' : ''
                    }`}
                  >
                    <div className="image-wrapper blog-thumbnail-02">
                      <img
                        loading="lazy"
                        src={post.heroImage}
                        alt={post.title}
                        className="content-image _100-width-height cover"
                      />
                    </div>
                    <div className="blog-category-text-back-container">
                      <div className="w-layout-hflex blog-category-text-box">
                        <div className="blog-article-description-content-wrapper">
                          <div className="hashtag-text-block">{post.category}</div>
                        </div>
                      </div>
                    </div>
                    <div className="blog-article-description-content-wrapper blog-collection-content">
                      <h3 className="h3-blog-name blog-collection">{post.title}</h3>
                      <div className="blog-article-description-content-wrapper _33rem">
                        <p className="blog-small-paragraph">{post.subtitle}</p>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
