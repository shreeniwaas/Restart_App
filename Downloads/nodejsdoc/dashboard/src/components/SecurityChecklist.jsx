import React, { useState } from 'react';
import { Shield, ShieldAlert, CheckSquare, Square, Award } from 'lucide-react';

export default function SecurityChecklist() {
  const [checkedItems, setCheckedItems] = useState({
    helmet: true,
    rateLimit: true,
    payloadLimit: true,
    zodValidation: true,
    dualTokenAuth: true,
    argon2Hash: true,
    pinoLogger: true,
    nonRootDocker: true,
    gracefulShutdown: true
  });

  const securityItems = [
    { id: 'helmet', category: 'HTTP Security', label: 'Helmet HTTP Headers Enabled', desc: 'Sets HSTS, X-Frame-Options, CSP, and strips X-Powered-By Express headers.' },
    { id: 'rateLimit', category: 'DoS Prevention', label: 'Express Rate Limiting (Redis)', desc: 'Limits IP requests per 15m window to stop brute-force attacks on auth endpoints.' },
    { id: 'payloadLimit', category: 'DoS Prevention', label: 'JSON Body Payload Guard', desc: 'Restricts express.json({ limit: "10kb" }) to prevent memory exhaustion.' },
    { id: 'zodValidation', category: 'Input Sanitization', label: 'Strict Zod / Joi Schema Validation', desc: 'Prevents SQL/NoSQL Injection and mass assignment vulnerabilities.' },
    { id: 'dualTokenAuth', category: 'Authentication', label: 'JWT Access + HTTP-Only Refresh Cookies', desc: 'Short-lived access JWTs stored in memory; refresh tokens in HTTP-Only SameSite cookies.' },
    { id: 'argon2Hash', category: 'Cryptography', label: 'Argon2 / Bcrypt Password Hashing', desc: 'Protects passwords against GPU cracking table attacks with salt + memory factor.' },
    { id: 'pinoLogger', category: 'Observability', label: 'Fast Pino JSON Logger', desc: 'Emits structured JSON with correlation IDs instead of synchronous console.log.' },
    { id: 'nonRootDocker', category: 'Container Ops', label: 'Non-Root Container User', desc: 'Runs app under unprivileged USER appuser inside distroless/Alpine Docker containers.' },
    { id: 'gracefulShutdown', category: 'Resilience', label: 'SIGTERM / SIGINT Graceful Handlers', desc: 'Drains HTTP connections and closes DB pools before pod termination.' }
  ];

  const toggleItem = (id) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const totalCount = securityItems.length;
  const activeCount = Object.values(checkedItems).filter(Boolean).length;
  const scorePercent = Math.round((activeCount / totalCount) * 100);

  return (
    <div className="space-y-6">
      {/* Score Overview Header */}
      <div className="glass-panel p-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-emerald-400" />
            <h2 className="text-2xl font-bold text-slate-100">OWASP Express Production Security Auditor</h2>
          </div>
          <p className="text-slate-400 text-sm mt-1">
            Audit your Express API against enterprise security, cryptography, and container guidelines.
          </p>
        </div>

        {/* Audit Score Badge */}
        <div className="flex items-center gap-4 bg-slate-900/80 px-6 py-4 rounded-2xl border border-slate-800">
          <Award className={`w-10 h-10 ${scorePercent === 100 ? 'text-emerald-400' : scorePercent >= 70 ? 'text-amber-400' : 'text-rose-400'}`} />
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400">Security Score</div>
            <div className="text-2xl font-bold font-mono text-slate-100">{scorePercent}% Ready ({activeCount}/{totalCount})</div>
          </div>
        </div>
      </div>

      {/* Security Items List */}
      <div className="glass-panel p-6 space-y-4">
        {securityItems.map((item) => {
          const isChecked = checkedItems[item.id];
          return (
            <div
              key={item.id}
              onClick={() => toggleItem(item.id)}
              className={`p-4 rounded-xl border cursor-pointer transition-all flex items-start gap-4 ${
                isChecked
                  ? 'bg-slate-900/60 border-slate-800 hover:border-emerald-500/40'
                  : 'bg-slate-950/40 border-slate-900 opacity-60 hover:opacity-80'
              }`}
            >
              <button className="mt-0.5 text-emerald-400 focus:outline-none">
                {isChecked ? <CheckSquare className="w-5 h-5 text-emerald-400" /> : <Square className="w-5 h-5 text-slate-600" />}
              </button>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono px-2 py-0.5 bg-slate-800 text-slate-300 rounded-md">
                    {item.category}
                  </span>
                  <h3 className={`text-sm font-bold ${isChecked ? 'text-slate-100' : 'text-slate-400'}`}>{item.label}</h3>
                </div>
                <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
