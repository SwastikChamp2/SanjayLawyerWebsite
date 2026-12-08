import { Link } from 'react-router-dom';
import MetaSEO from '../components/MetaSEO.jsx';
import PageHero from '../components/PageHero.jsx';

const adminPages = [
    { title: 'Add article', description: 'Create and publish a new article.', to: '/add-article/' },
    { title: 'Article overview', description: 'View and manage published articles.', to: '/article-overview/' },
    { title: 'Add job', description: 'Create and publish a new job listing.', to: '/add-job/' },
    { title: 'Job overview', description: 'View and manage job listings.', to: '/job-overview/' },
];

export default function Admin() {
    return (
        <>
            <MetaSEO title="Admin" path="/admin/" noindex />
            <PageHero
                crumbs={[{ label: 'Home', to: '/' }, { label: 'Admin' }]}
                title="Admin"
                sub="Choose an admin page to continue. Each page requires its own password."
            />
            <section className="block-section paper">
                <div className="wrap">
                    <nav aria-label="Admin pages" className="grid grid-cols-1 gap-5 min-[701px]:grid-cols-2">
                        {adminPages.map((page) => (
                            <Link
                                key={page.to}
                                to={page.to}
                                className="border border-line bg-white p-6 no-underline transition-colors hover:border-gold"
                            >
                                <h2 className="text-[24px]">{page.title}</h2>
                                <p className="mt-2 text-[15px] text-muted">{page.description}</p>
                                <span className="mt-5 inline-block text-[13px] font-semibold uppercase tracking-[.1em] text-gold">
                                    Open page →
                                </span>
                            </Link>
                        ))}
                    </nav>
                </div>
            </section>
        </>
    );
}
