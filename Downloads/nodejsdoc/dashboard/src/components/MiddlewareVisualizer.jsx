import React, { useState } from 'react';
import { Play, CheckCircle, AlertTriangle, ShieldCheck, Database, Layers } from 'lucide-react';

export default function MiddlewareVisualizer() {
  const [selectedRoute, setSelectedRoute] = useState('GET_USERS');
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const scenarioMap = {
    GET_USERS: {
      title: 'GET /api/v1/users (Success Flow)',
      status: 200,
      steps: [
        { name: '1. Helmet Security Headers', desc: 'Sets X-Frame-Options, HSTS, CSP', pass: true },
        { name: '2. Express Body/JSON Guard', desc: 'Checks payload size <= 10kb', pass: true },
        { name: '3. JWT Auth Middleware', desc: 'Verifies Bearer Token in Auth header', pass: true },
        { name: '4. UserController.getUsers', desc: 'Queries UserService & UserRepo', pass: true },
        { name: '5. Response Sent (res.json)', desc: '200 OK - Payload returned to client', pass: true }
      ]
    },
    POST_LOGIN_VALIDATION_FAIL: {
      title: 'POST /api/v1/auth/login (Zod Validation Failure)',
      status: 400,
      steps: [
        { name: '1. Helmet Security Headers', desc: 'Sets security headers', pass: true },
        { name: '2. Zod Request Validator', desc: 'Invalid email format provided!', pass: false, error: 'ZodError: email must be valid' },
        { name: '3. Central Error Middleware (err, req, res, next)', desc: 'Catches operational error & formats standard JSON', pass: true },
        { name: '4. Error Response Sent', desc: '400 Bad Request JSON emitted', pass: true }
      ]
    },
    ASYNC_ERROR_CAUGHT: {
      title: 'GET /api/v1/orders/999 (Async Error Handler Pattern)',
      status: 404,
      steps: [
        { name: '1. Helmet Security Headers', desc: 'Sets security headers', pass: true },
        { name: '2. JWT Auth Middleware', desc: 'Authorized user token', pass: true },
        { name: '3. OrderController (wrapped in asyncHandler)', desc: 'Order.findById("999") throws ApiError.notFound()', pass: false, error: 'ApiError: Order not found' },
        { name: '4. asyncHandler Wrapper', desc: 'Forwards rejection to next(err)', pass: true },
        { name: '5. Central Error Middleware', desc: 'Formats 404 JSON error response', pass: true }
      ]
    }
  };

  const scenario = scenarioMap[selectedRoute];

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="glass-panel p-6">
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2.5 py-1 text-xs font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-md">
            EXPRESS MIDDLEWARE PIPELINE
          </span>
          <h2 className="text-2xl font-bold text-slate-100">Request Lifecycle & Error Handler Visualizer</h2>
        </div>
        <p className="text-slate-400 text-sm">
          Simulate Express HTTP requests to visualize how req/res objects flow through middleware layers and centralized error handlers.
        </p>

        {/* Route Selector */}
        <div className="flex flex-wrap gap-3 mt-6">
          <button
            onClick={() => setSelectedRoute('GET_USERS')}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold border transition ${
              selectedRoute === 'GET_USERS'
                ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            GET /api/v1/users (200 OK)
          </button>
          <button
            onClick={() => setSelectedRoute('POST_LOGIN_VALIDATION_FAIL')}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold border transition ${
              selectedRoute === 'POST_LOGIN_VALIDATION_FAIL'
                ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            POST /login (Zod 400 Error)
          </button>
          <button
            onClick={() => setSelectedRoute('ASYNC_ERROR_CAUGHT')}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold border transition ${
              selectedRoute === 'ASYNC_ERROR_CAUGHT'
                ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            GET /orders/999 (Async 404 Error)
          </button>
        </div>
      </div>

      {/* Middleware Steps Timeline */}
      <div className="glass-panel p-6 space-y-6">
        <div className="flex justify-between items-center pb-4 border-b border-slate-800">
          <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" /> Pipeline Execution Flow: {scenario.title}
          </h3>
          <span className={`px-3 py-1 text-xs font-mono font-bold rounded-lg ${
            scenario.status === 200 ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
          }`}>
            HTTP Status: {scenario.status}
          </span>
        </div>

        <div className="space-y-4">
          {scenario.steps.map((step, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-xl border flex items-start justify-between transition-all ${
                step.pass
                  ? 'bg-slate-900/60 border-slate-800 hover:border-emerald-500/40'
                  : 'bg-rose-950/30 border-rose-500/60 shadow-lg shadow-rose-500/10'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-bold ${
                  step.pass ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                }`}>
                  {idx + 1}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-100">{step.name}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">{step.desc}</p>
                  {step.error && (
                    <div className="mt-2 px-3 py-1.5 bg-rose-500/10 border border-rose-500/30 text-rose-300 font-mono text-xs rounded-md">
                      ⚠️ {step.error}
                    </div>
                  )}
                </div>
              </div>

              {step.pass ? (
                <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-rose-400 flex-shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
