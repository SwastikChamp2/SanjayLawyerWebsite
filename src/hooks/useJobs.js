import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/firebase';

export function useJobs(enabled = true) {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!enabled) return;
        let alive = true;
        getDocs(collection(db, 'jobs'))
            .then((snap) => {
                if (!alive) return;
                const list = snap.docs.map((d) => ({ ...d.data(), slug: d.id }));
                list.sort((a, b) => (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0));
                setJobs(list);
            })
            .catch((e) => { console.error(e); if (alive) setError('Could not load openings. Please refresh the page.'); })
            .finally(() => { if (alive) setLoading(false); });
        return () => { alive = false; };
    }, [enabled]);

    return { jobs, setJobs, loading, error };
}