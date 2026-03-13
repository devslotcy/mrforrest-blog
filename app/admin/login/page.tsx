/**
 * Admin login page
 */

'use client';

import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [twoFactorToken, setTwoFactorToken] = useState('');
  const [requires2FA, setRequires2FA] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // If we haven't checked for 2FA yet, check first
      if (!requires2FA) {
        const checkResponse = await fetch('/api/admin/check-2fa', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });

        const checkData = await checkResponse.json();

        if (!checkResponse.ok) {
          setError(checkData.error || 'Invalid credentials');
          setIsLoading(false);
          return;
        }

        // If 2FA is required, show the 2FA screen
        if (checkData.requires2FA) {
          setRequires2FA(true);
          setIsLoading(false);
          return;
        }

        // If no 2FA, proceed with normal login
      }

      // Perform the actual login
      const result = await signIn('credentials', {
        email,
        password,
        twoFactorToken: requires2FA ? twoFactorToken : undefined,
        redirect: false,
      });

      if (result?.error) {
        if (requires2FA) {
          setError('Invalid verification code');
        } else {
          setError('Invalid credentials');
        }
        setIsLoading(false);
        return;
      }

      router.push('/admin');
      router.refresh();
    } catch (err) {
      setError('An error occurred');
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50">
      <div className="w-full max-w-md space-y-8 bg-white p-8 rounded-lg border border-neutral-200">
        <div>
          <h1 className="text-2xl font-medium tracking-tight">Admin Login</h1>
          <p className="mt-2 text-sm text-neutral-600">
            MH Forrest Content Management
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!requires2FA ? (
            <>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium mb-2">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                />
              </div>
            </>
          ) : (
            <div>
              <label htmlFor="twoFactorToken" className="block text-sm font-medium mb-2">
                Verification Code
              </label>
              <p className="text-xs text-neutral-600 mb-3">
                Enter the 6-digit code from your authenticator app
              </p>
              <input
                id="twoFactorToken"
                type="text"
                value={twoFactorToken}
                onChange={(e) => setTwoFactorToken(e.target.value.replace(/\D/g, ''))}
                placeholder="000000"
                maxLength={6}
                autoFocus
                required
                className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent text-center text-2xl font-mono tracking-wider"
              />
              <button
                type="button"
                onClick={() => {
                  setRequires2FA(false);
                  setTwoFactorToken('');
                  setError('');
                }}
                className="mt-3 text-xs text-neutral-600 hover:text-neutral-900"
              >
                ← Back to login
              </button>
            </div>
          )}

          {error && (
            <div className="text-sm text-red-600">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading || (requires2FA && twoFactorToken.length !== 6)}
            className="w-full bg-neutral-900 text-white py-2 px-4 rounded-md hover:bg-neutral-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Verifying...' : requires2FA ? 'Verify Code' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
