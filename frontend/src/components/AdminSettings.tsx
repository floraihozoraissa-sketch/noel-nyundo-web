
import { useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  KeyRound,
  ShieldCheck,
  UserRound,
  Clock3,
  LogOut,
} from 'lucide-react';
import { supabase } from '../services/supabaseClient';
import type { StaffProfile } from '../services/staffApi';

interface AdminSettingsProps {
  profile: StaffProfile;
  session: Session;
  onSignOut: () => Promise<void>;
  isSigningOut: boolean;
}

export default function AdminSettings({
  profile,
  session,
  onSignOut,
  isSigningOut,
}: AdminSettingsProps) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  async function handlePasswordUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSuccessMessage('');
    setErrorMessage('');

    if (!currentPassword || !newPassword || !confirmPassword) {
      setErrorMessage('Please complete all password fields.');
      return;
    }

    if (newPassword.length < 8) {
      setErrorMessage('Your new password must contain at least 8 characters.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage('The new passwords do not match.');
      return;
    }

    if (newPassword === currentPassword) {
      setErrorMessage('Your new password must be different from your current password.');
      return;
    }

    setIsUpdating(true);

    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
        current_password: currentPassword,
      });

      if (error) {
        const message = error.message.toLowerCase();

        if (
          message.includes('current password') ||
          message.includes('invalid credentials')
        ) {
          throw new Error('Your current password is incorrect. Please check it and try again.');
        }

        throw new Error(error.message);
      }

      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setSuccessMessage('Your password has been updated successfully.');
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Unable to update your password. Please try again.'
      );
    } finally {
      setIsUpdating(false);
    }
  }

  const expiresAt = session.expires_at
    ? new Date(session.expires_at * 1000).toLocaleString()
    : 'Not available';

  return (
    <div className="mt-8 space-y-6">
      {/* Administrator profile */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
            <UserRound size={22} />
          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              Administrator profile
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Your account information. These details are read-only.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Full name
            </p>
            <p className="mt-2 font-medium text-slate-800">
              {profile.fullName}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Email address
            </p>
            <p className="mt-2 break-all font-medium text-slate-800">
              {session.user.email || 'Not available'}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Account role
            </p>
            <p className="mt-2 font-medium capitalize text-slate-800">
              {profile.role.replaceAll('_', ' ')}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Account ID
            </p>
            <p className="mt-2 break-all font-mono text-sm text-slate-700">
              {session.user.id}
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-lg bg-slate-50 p-4">
          <p className="text-sm text-slate-600">
            Profile details cannot be edited from this dashboard. Contact the
            school's authorized system administrator if these details need to
            be corrected.
          </p>
        </div>
      </section>

      {/* Password security */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
            <ShieldCheck size={22} />
          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              Password and security
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Change your administrator account password.
            </p>
          </div>
        </div>

        <form onSubmit={handlePasswordUpdate} className="mt-6 max-w-xl space-y-5">
          <div>
            <label
              htmlFor="current-password"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Current password
            </label>
            <input
              id="current-password"
              type="password"
              autoComplete="current-password"
              value={currentPassword}
              onChange={(event) => setCurrentPassword(event.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              placeholder="Enter your current password"
            />
          </div>

          <div>
            <label
              htmlFor="new-password"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              New password
            </label>
            <input
              id="new-password"
              type="password"
              autoComplete="new-password"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              minLength={8}
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              placeholder="Enter a new password"
            />
            <p className="mt-2 text-xs text-slate-500">
              Use at least 8 characters. Avoid reusing a password from another account.
            </p>
          </div>

          <div>
            <label
              htmlFor="confirm-password"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Confirm new password
            </label>
            <input
              id="confirm-password"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              minLength={8}
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              placeholder="Enter the new password again"
            />
          </div>

          {errorMessage && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {errorMessage}
            </p>
          )}

          {successMessage && (
            <p role="status" className="rounded-lg bg-teal-50 p-3 text-sm text-teal-800">
              {successMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={isUpdating}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <KeyRound size={17} />
            {isUpdating ? 'Updating password...' : 'Update password'}
          </button>
        </form>
      </section>

      {/* Current session */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
            <Clock3 size={22} />
          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              Current session
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Information about your active administrator session.
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Session status
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm font-medium text-teal-700">
              <span className="h-2 w-2 rounded-full bg-teal-600" />
              Signed in
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Access token expires
            </p>
            <p className="mt-2 text-sm text-slate-700">
              {expiresAt}
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-5">
          <button
            type="button"
            onClick={() => void onSignOut()}
            disabled={isSigningOut}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LogOut size={17} />
            {isSigningOut ? 'Signing out...' : 'Sign out of this account'}
          </button>
        </div>
      </section>
    </div>
  );
}
