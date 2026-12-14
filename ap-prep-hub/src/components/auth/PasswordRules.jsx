import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { validatePassword } from 'firebase/auth';
import { auth } from '../../config/firebase';
import { passwordChecklist } from '../../utils/firebaseErrorMessages';

export { missingRulesMessage } from '../../utils/firebaseErrorMessages';

/** The project's password rules for `password`, checked as the student types. */
export function usePasswordRules(password, active = true) {
    const [rules, setRules] = useState([]);
    useEffect(() => {
        if (!active) return undefined;
        let live = true;
        validatePassword(auth, password)
            .then((status) => { if (live) setRules(passwordChecklist(status)); })
            .catch(() => { /* no policy reachable: Firebase still checks on submit */ });
        return () => { live = false; };
    }, [active, password]);
    return rules;
}

export function PasswordRules({ id, rules }) {
    if (!rules.length) return null;
    return (
        <ul id={id} className="mt-2 space-y-1 text-xs" aria-label="Password requirements">
            {rules.map((r) => (
                <li key={r.label} className={`flex items-center gap-1.5 ${r.ok ? 'text-success-400' : 'text-content-muted'}`}>
                    {r.ok ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <X className="w-3.5 h-3.5" aria-hidden="true" />}
                    <span>{r.label}<span className="sr-only">{r.ok ? ' (done)' : ' (missing)'}</span></span>
                </li>
            ))}
        </ul>
    );
}
