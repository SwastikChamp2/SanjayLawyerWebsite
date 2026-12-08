import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import MetaSEO from '../components/MetaSEO.jsx';
import { Reveal } from '../components/Motion.jsx';
import { useJobs } from '../hooks/useJobs';
import { todayISO } from '../utils/articleUtils';

export default function Careers() {
    const { jobs, loading, error } = useJobs();
    const open = jobs.filter((j) => !j.lastDate || j.lastDate >= todayISO());

    return (
        <>
            <MetaSEO title="Careers" path="/careers/" description="Current openings at Sanjay Achhra Law Chambers, Mulund, Mumbai." />
            <PageHero
                crumbs={[{ label: 'Home', to: '/' }, { label: 'Careers' }]}
                title="Careers"
                sub="Current openings at Sanjay Achhra Law Chambers, Mulund."
            />
            <section className="block-section paper" aria-label="Current openings">
                <div className="wrap">
                    {loading || error || !open.length ? (
                        <p className="text-center text-muted">{loading ? 'Loading openings…' : error || 'There are no openings at present.'}</p>
                    ) : (
                        <div className="grid grid-cols-1 gap-8 min-[701px]:grid-cols-2 min-[1001px]:grid-cols-3">
                            {open.map((j, i) => (
                                <Reveal as="article" key={j.slug} delay={(i % 3) * 0.1} className="group relative flex flex-col border border-line bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-[0_24px_40px_-28px_rgba(18,60,79,.4)]">
                                    <span className="text-xs font-semibold uppercase tracking-[.14em] text-gold">{j.type}</span>
                                    <h2 className="mt-4 text-[26px] leading-[1.2] transition-colors duration-500 group-hover:text-gold">
                                        <Link to={`/careers/${j.slug}/`} className="stretched text-inherit no-underline">{j.title}</Link>
                                    </h2>
                                    <p className="mt-2 text-[13px] text-muted">{j.location} · {j.experience}</p>
                                    <p className="mt-3 line-clamp-3 text-[15.5px] text-muted">{j.summary}</p>
                                    <span className="mt-auto pt-6 text-[13px] font-semibold uppercase tracking-[.14em] text-gold">View opening →</span>
                                </Reveal>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}