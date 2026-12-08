import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import MetaSEO from '../components/MetaSEO.jsx';
import { formatDate } from '../data.jsx';
import { useJobs } from '../hooks/useJobs';
import { todayISO } from '../utils/articleUtils';

export default function JobDetail() {
    const { slug } = useParams();
    const { jobs, loading, error } = useJobs();
    const job = jobs.find((j) => j.slug === slug);

    useEffect(() => { window.scrollTo(0, 0); }, [slug]);

    if (!job) {
        return (
            <>
                <MetaSEO title="Opening" path={`/careers/${slug}/`} noindex />
                <section className="block-section wrap">
                    <p className="mb-4 text-muted">{loading ? 'Loading opening…' : error || 'This opening is no longer listed.'}</p>
                    <Link to="/careers/" className="font-semibold text-gold">Back to Careers</Link>
                </section>
            </>
        );
    }

    const closed = job.lastDate && job.lastDate < todayISO();
    const facts = [
        ['Type', job.type],
        ['Location', job.location],
        ['Experience', job.experience],
        ['Apply by', job.lastDate && formatDate(job.lastDate)],
    ].filter(([, v]) => v);

    return (
        <>
            <MetaSEO title={job.title} path={`/careers/${job.slug}/`} description={job.summary} noindex={Boolean(closed)} />
            <PageHero
                crumbs={[{ label: 'Home', to: '/' }, { label: 'Careers', to: '/careers/' }, { label: job.title }]}
                title={job.title}
                sub={job.summary}
            />
            <div className="mx-auto w-full max-w-[860px] px-6 pt-14 pb-20">
                <dl className="mb-10 grid grid-cols-2 gap-6 border-y border-line py-6 min-[701px]:grid-cols-4">
                    {facts.map(([k, v]) => (
                        <div key={k}>
                            <dt className="text-xs font-semibold uppercase tracking-[.14em] text-gold">{k}</dt>
                            <dd className="mt-1 font-semibold text-navy">{v}</dd>
                        </div>
                    ))}
                </dl>
                <p className="whitespace-pre-line break-words text-[18px] leading-[1.75]">{job.description}</p>
                <div className="mt-12 border-t border-line pt-8">
                    {closed ? (
                        <p className="text-muted">Applications for this opening are closed.</p>
                    ) : (
                        <div className="flex flex-wrap gap-3.5">
                            {job.whatsapp && (
                                <a className="btn btn-dark" target="_blank" rel="noopener noreferrer"
                                    href={`https://wa.me/${job.whatsapp}?text=${encodeURIComponent(`Hello, I would like to apply for the position of ${job.title}.\n\nName:\nQualification:\nExperience:\nResume:`)}`}>
                                    Apply by WhatsApp
                                </a>
                            )}
                            {job.applyEmail && (
                                <a className="btn btn-dark" href={`mailto:${job.applyEmail}?subject=${encodeURIComponent(`Application: ${job.title}`)}`}>Apply by email</a>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}