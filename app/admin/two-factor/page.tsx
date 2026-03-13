/**
 * Two-Factor Authentication setup page
 */

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

export default function TwoFactorSetupPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [manualEntryKey, setManualEntryKey] = useState('');
  const [secret, setSecret] = useState('');
  const [verificationToken, setVerificationToken] = useState('');
  const [isEnabled, setIsEnabled] = useState(false);
  const [step, setStep] = useState<'initial' | 'setup' | 'verify'>('initial');

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/admin/login');
    } else if (status === 'authenticated') {
      // Check current 2FA status
      checkTwoFactorStatus();
    }
  }, [status, router]);

  const checkTwoFactorStatus = async () => {
    try {
      const response = await fetch('/api/admin/two-factor/status');
      const data = await response.json();

      if (response.ok && data.enabled) {
        setIsEnabled(true);
      }
    } catch (error) {
      console.error('Failed to check 2FA status:', error);
    }
  };

  const handleGenerateQRCode = async () => {
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/admin/two-factor/setup');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate QR code');
      }

      setQrCodeUrl(data.qrCodeUrl);
      setManualEntryKey(data.manualEntryKey);
      setSecret(data.secret);
      setStep('verify');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyAndEnable = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/admin/two-factor/enable', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: verificationToken,
          secret,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to enable 2FA');
      }

      setSuccess('2FA has been enabled successfully!');
      setIsEnabled(true);
      setTimeout(() => {
        router.push('/admin');
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDisable2FA = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!confirm('Are you sure you want to disable 2FA? This will make your account less secure.')) {
      return;
    }

    const password = prompt('Enter your password to disable 2FA:');
    if (!password) {
      return;
    }

    const token = prompt('Enter your 2FA code (if you still have it in your authenticator app):');
    if (!token) {
      if (!confirm('No 2FA code provided. This will attempt to disable using password only. Continue?')) {
        return;
      }
    }

    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/admin/two-factor/disable', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password, token: token || '000000' }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to disable 2FA');
      }

      setSuccess('2FA has been disabled successfully');
      setIsEnabled(false);
      setStep('initial');
      setQrCodeUrl('');
      setManualEntryKey('');
      setSecret('');
      setVerificationToken('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-neutral-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <button
            onClick={() => router.push('/admin')}
            className="text-sm text-neutral-600 hover:text-neutral-900"
          >
            ← Back to Admin
          </button>
        </div>

        <div className="bg-white p-8 rounded-lg border border-neutral-200">
          <h1 className="text-2xl font-medium tracking-tight mb-2">
            Two-Factor Authentication
          </h1>
          <p className="text-sm text-neutral-600 mb-8">
            Add an extra layer of security to your admin account
          </p>

          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md text-sm text-red-600">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-md text-sm text-green-600">
              {success}
            </div>
          )}

          {step === 'initial' && (
            <div className="space-y-6">
              <div className="prose prose-sm max-w-none">
                <p>
                  Two-factor authentication (2FA) adds an extra layer of security by requiring
                  both your password and a verification code from your phone when signing in.
                </p>
                <p>
                  You'll need an authenticator app like Google Authenticator, Authy, or
                  1Password to generate verification codes.
                </p>
              </div>

              <button
                onClick={handleGenerateQRCode}
                disabled={isLoading}
                className="w-full bg-neutral-900 text-white py-3 px-4 rounded-md hover:bg-neutral-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Generating...' : 'Enable 2FA'}
              </button>
            </div>
          )}

          {step === 'verify' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-medium mb-4">Step 1: Scan QR Code</h2>
                <p className="text-sm text-neutral-600 mb-4">
                  Scan this QR code with your authenticator app:
                </p>
                {qrCodeUrl && (
                  <div className="flex justify-center mb-6">
                    <img src={qrCodeUrl} alt="2FA QR Code" className="border border-neutral-200 rounded-lg" />
                  </div>
                )}
                <div className="bg-neutral-50 p-4 rounded-md">
                  <p className="text-xs text-neutral-600 mb-2">
                    Can't scan the code? Enter this key manually:
                  </p>
                  <code className="text-sm font-mono bg-white px-3 py-2 rounded border border-neutral-200 block">
                    {manualEntryKey}
                  </code>
                </div>
              </div>

              <form onSubmit={handleVerifyAndEnable} className="space-y-4">
                <div>
                  <h2 className="text-lg font-medium mb-4">Step 2: Verify</h2>
                  <label htmlFor="token" className="block text-sm font-medium mb-2">
                    Enter the 6-digit code from your app
                  </label>
                  <input
                    id="token"
                    type="text"
                    value={verificationToken}
                    onChange={(e) => setVerificationToken(e.target.value)}
                    placeholder="000000"
                    maxLength={6}
                    required
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent text-center text-2xl font-mono"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading || verificationToken.length !== 6}
                  className="w-full bg-neutral-900 text-white py-3 px-4 rounded-md hover:bg-neutral-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Verifying...' : 'Verify and Enable 2FA'}
                </button>

                <button
                  type="button"
                  onClick={() => setStep('initial')}
                  className="w-full text-sm text-neutral-600 hover:text-neutral-900"
                >
                  Cancel
                </button>
              </form>
            </div>
          )}
        </div>

        {isEnabled && (
          <div className="mt-6 bg-white p-6 rounded-lg border border-neutral-200">
            <h2 className="text-lg font-medium mb-2">2FA is Active</h2>
            <p className="text-sm text-neutral-600 mb-4">
              Your account is protected with two-factor authentication.
            </p>
            <button
              onClick={handleDisable2FA}
              className="text-sm text-red-600 hover:text-red-700 font-medium"
            >
              Disable 2FA
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
