import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import PageHero from '../components/PageHero.jsx';
import AdminLogin from '../components/AdminLogin.jsx';
import MetaSEO from '../components/MetaSEO.jsx';
import { isAdmin, logoutAdmin } from '../admin/adminAuth';
import { todayISO } from '../utils/articleUtils';

const input = 'w-full border border-line bg-white p-3 text-[16px] outline-none focus:border-gold';
const label = 'mb-1 block text-sm font-semibold text-navy';

const fields = [
    ['title', 'Job title *', 'e.g. Junior Associate, Direct Tax', 100],
    ['location', 'Location *', 'e.g. Mulund (W), Mumbai', 80],
    ['experience', 'Experience *', 'e.g. 0 to 2 years', 60],
    ['whatsapp', 'WhatsApp number for applications', 'e.g. 98765 43210', 20],
    ['applyEmail', 'Email for applications (optional)', 'careers@example.com', 120],
];

const slugify = (v) => v.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 60).replace(/^-+|-+$/g, '');

export default function AddJob() {
    const navigate = useNavigate();
    const { slug: editSlug } = useParams();
    const isEdit = Boolean(editSlug);
    const [ready, setReady] = useState(!isEdit);
    const [authed, setAuthed] = useState(isAdmin());
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [form, setForm] = useState({ title: '', type: 'Full-time', location: '', experience: '', whatsapp: '', applyEmail: '', lastDate: '', summary: '', description: '' });
    const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

    useEffect(() => {
        if (!isEdit || !authed) return;
        getDoc(doc(db, 'jobs', editSlug))
            .then((snap) => {
                if (!snap.exists()) return setError('This job no longer exists.');
                const d = snap.data();
                setForm((f) => Object.fromEntries(Object.keys(f).map((k) => [k, d[k] || ''])));
                setReady(true);
            })
            .catch((err) => { console.error(err); setError('Could not load the job. Please refresh.'); });
    }, [isEdit, editSlug, authed]);

    const submit = async (e) => {
        e.preventDefault();
        setError('');
        const data = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]));
        const slug = isEdit ? editSlug : slugify(data.title);
        if (!slug || !data.title || !data.location || !data.experience || !data.summary) return setError('Fill in all fields marked *.');
        if (data.whatsapp) {
            const digits = data.whatsapp.replace(/\D/g, '').replace(/^0+/, '');
            data.whatsapp = digits.length === 10 ? `91${digits}` : digits;
            if (data.whatsapp.length < 11 || data.whatsapp.length > 15) return setError('Enter a valid WhatsApp number.');
        }
        if (data.applyEmail && !/^\S+@\S+\.\S+$/.test(data.applyEmail)) return setError('Enter a valid email address.');
        if (!data.whatsapp && !data.applyEmail) return setError('Add a WhatsApp number or an email so people can apply.');
        if (!data.description) return setError('Job description is required.');

        setSaving(true);
        try {
            const ref = doc(db, 'jobs', slug);
            if (!isEdit && (await getDoc(ref)).exists()) throw new Error('A job with this title already exists. Change the title.');
            if (isEdit) await updateDoc(ref, { ...data, updatedAt: serverTimestamp() });
            else await setDoc(ref, { ...data, createdAt: serverTimestamp() });
            navigate('/job-overview/');
        } catch (err) {
            console.error(err);
            setError(err.message || 'Could not save the job.');
            setSaving(false);
        }
    };

    return (
        <>
            <MetaSEO title={isEdit ? 'Edit job' : 'Add job'} path={isEdit ? `/edit-job/${editSlug}/` : '/add-job/'} noindex />
            <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Careers', to: '/careers/' }, { label: isEdit ? 'Edit job' : 'Add job' }]} title={isEdit ? 'Edit job' : 'Add job'} sub={isEdit ? 'Update this opening.' : 'Publish a new opening to the site.'} />
            <section className="block-section paper">
                {!authed ? (
                    <div className="wrap"><AdminLogin onSuccess={() => setAuthed(true)} /></div>
                ) : (
                    <div className="mx-auto w-full max-w-[920px] px-6">
                        <form onSubmit={submit} className="space-y-6 border border-line bg-white p-6 shadow-sm min-[701px]:p-10">
                            <div className="flex items-center justify-between border-b border-line pb-4">
                                <Link to="/job-overview/" className="text-sm font-semibold text-gold">Manage jobs</Link>
                                <button type="button" onClick={() => { logoutAdmin(); setAuthed(false); }} className="text-sm font-semibold text-muted hover:text-gold">Sign out</button>
                            </div>
                            <div className="grid gap-6 min-[701px]:grid-cols-2">
                                {fields.map(([k, text, hint, max]) => (
                                    <label key={k} className={label}>{text}
                                        <input className={`${input} mt-1 font-normal`} value={form[k]} onChange={set(k)} placeholder={hint} maxLength={max} />
                                    </label>
                                ))}
                                <label className={label}>Job type *
                                    <select className={`${input} mt-1 font-normal`} value={form.type} onChange={set('type')}>
                                        {['Full-time', 'Part-time', 'Internship', 'Contract'].map((t) => <option key={t}>{t}</option>)}
                                    </select>
                                </label>
                                <label className={label}>Last date to apply (optional)
                                    <input type="date" min={isEdit ? undefined : todayISO()} className={`${input} mt-1 font-normal`} value={form.lastDate} onChange={set('lastDate')} />
                                </label>
                            </div>
                            <label className={label}>Short summary *
                                <textarea rows={3} maxLength={250} className={`${input} mt-1 font-normal`} value={form.summary} onChange={set('summary')} placeholder="Shown on the job card" />
                            </label>
                            <label className={label}>Job description *
                                <textarea rows={14} maxLength={20000} className={`${input} mt-1 font-normal`} value={form.description} onChange={set('description')} placeholder="Responsibilities, eligibility and how to apply" />
                            </label>
                            {error && <p role="alert" className="text-sm font-semibold text-[#a4453a]">{error}</p>}
                            <button type="submit" disabled={saving || !ready} className="bg-navy px-8 py-3 font-semibold text-white transition-colors hover:text-gold disabled:opacity-50">
                                {saving ? 'Saving…' : isEdit ? 'Update job' : 'Publish job'}
                            </button>
                        </form>
                    </div>
                )}
            </section>
        </>
    );
}