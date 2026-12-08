import { useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import PageHero from '../components/PageHero.jsx';
import AdminLogin from '../components/AdminLogin.jsx';
import MetaSEO from '../components/MetaSEO.jsx';
import { formatDate } from '../data.jsx';
import { isAdmin, logoutAdmin } from '../admin/adminAuth';
import { useJobs } from '../hooks/useJobs';
import { todayISO } from '../utils/articleUtils';

const btn = 'inline-flex h-10 items-center justify-center border px-4 text-[13px] font-semibold uppercase tracking-[.1em] no-underline transition-colors duration-300 disabled:opacity-50';

export default function JobOverview() {
    const [authed, setAuthed] = useState(isAdmin());
    const { jobs, setJobs, loading, error } = useJobs(authed);
    const [busy, setBusy] = useState(null);
    const [notice, setNotice] = useState('');

    const remove = async (job) => {
        if (!window.confirm(`Delete "${job.title}"? This cannot be undone.`)) return;
        setBusy(job.slug);
        setNotice('');
        try {
            await deleteDoc(doc(db, 'jobs', job.slug));
            setJobs((list) => list.filter((j) => j.slug !== job.slug));
            setNotice(`Deleted "${job.title}".`);
        } catch (e) {
            console.error(e);
            setNotice(`Could not delete "${job.title}". Please try again.`);
        } finally {
            setBusy(null);
        }
    };

    return (
        <>
            <MetaSEO title="Manage jobs" path="/job-overview/" noindex />
            <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Careers', to: '/careers/' }, { label: 'Manage jobs' }]} title="Manage jobs" sub="View, edit or delete job listings." />
            <section className="block-section paper">
                <div className="wrap">
                    {!authed ? <AdminLogin onSuccess={() => setAuthed(true)} /> : (
                        <>
                            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                                <Link to="/add-job/" className={`${btn} border-navy bg-navy text-white hover:text-gold`}>+ Add job</Link>
                                <button type="button" onClick={() => { logoutAdmin(); setAuthed(false); }} className="text-sm font-semibold text-muted hover:text-gold">Sign out</button>
                            </div>
                            {notice && <p role="status" className="mb-6 text-sm font-semibold text-navy">{notice}</p>}
                            {loading || error || !jobs.length ? (
                                <p className="text-center text-muted">{loading ? 'Loading jobs…' : error || 'No jobs yet. Use “Add job” to publish one.'}</p>
                            ) : (
                                <ul className="list-none border-t border-line">
                                    {jobs.map((j) => (
                                        <li key={j.slug} className="flex flex-wrap items-center justify-between gap-4 border-b border-line py-5">
                                            <div>
                                                <h2 className="text-[22px] text-navy">{j.title}</h2>
                                                <p className="text-[14px] text-muted">
                                                    {j.type} · {j.location}
                                                    {j.lastDate && (j.lastDate < todayISO() ? ' · Closed' : ` · Apply by ${formatDate(j.lastDate)}`)}
                                                </p>
                                            </div>
                                            <div className="flex gap-2">
                                                <Link to={`/careers/${j.slug}/`} className={`${btn} border-line text-navy hover:border-gold hover:text-gold`}>View</Link>
                                                <Link to={`/edit-job/${j.slug}/`} className={`${btn} border-line text-navy hover:border-gold hover:text-gold`}>Edit</Link>
                                                <button type="button" onClick={() => remove(j)} disabled={busy !== null} className={`${btn} border-[#a4453a] text-[#a4453a] hover:bg-[#a4453a] hover:text-white`}>
                                                    {busy === j.slug ? 'Deleting…' : 'Delete'}
                                                </button>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </>
                    )}
                </div>
            </section>
        </>
    );
}