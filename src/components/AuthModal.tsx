import React, { useState } from "react";
import { ArrowLeft, CheckCircle2, KeyRound, Mail, X } from "lucide-react";
import type { UserPublic } from "../types/music";

export type AuthTab = "login" | "signup" | "forgot" | "reset";

interface EmailPreviewPayload {
  to: string;
  from: string;
  subject: string;
  expiresIn: string;
  resetLink: string;
}

interface AuthModalProps {
  isOpen: boolean;
  initialTab?: AuthTab;
  initialResetEmail?: string;
  initialResetToken?: string;
  onClose: () => void;
  onAuthenticated: (user: UserPublic, token: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialTab = "login",
  initialResetEmail = "",
  initialResetToken = "",
  onClose,
  onAuthenticated,
}) => {
  const [tab, setTab] = useState<AuthTab>(initialTab);
  const [name, setName] = useState("");
  const [email, setEmail] = useState(initialResetEmail);
  const [password, setPassword] = useState("");
  const [resetToken, setResetToken] = useState(initialResetToken);
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [infoMessage, setInfoMessage] = useState("");
  const [emailPreview, setEmailPreview] = useState<EmailPreviewPayload | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
      if (initialResetEmail) setEmail(initialResetEmail);
      if (initialResetToken) setResetToken(initialResetToken);
      setError("");
      setInfoMessage("");
      setEmailPreview(null);
    }
  }, [isOpen, initialTab, initialResetEmail, initialResetToken]);

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setInfoMessage("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Sign in failed.");
      onAuthenticated(data.user, data.token);
      setPassword("");
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign in.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setInfoMessage("");
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Sign up failed.");
      setPassword("");
      setTab("login");
      setInfoMessage("Account created! Now please sign in with your email and password.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create account.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setInfoMessage("");
    setEmailPreview(null);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not send reset link.");
      setInfoMessage(data.message);
      if (data.emailPreview) {
        setEmailPreview(data.emailPreview);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to request password reset.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setInfoMessage("");
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, token: resetToken, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not reset password.");
      setInfoMessage(data.message);
      setPassword("");
      setNewPassword("");
      setTab("login");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Reset password failed.");
    } finally {
      setLoading(false);
    }
  };

  const openPreviewResetLink = () => {
    if (!emailPreview) return;
    try {
      const url = new URL(emailPreview.resetLink);
      const tokenParam = url.searchParams.get("resetToken") || "";
      const emailParam = url.searchParams.get("email") || email;
      setResetToken(tokenParam);
      setEmail(emailParam);
      setEmailPreview(null);
      setInfoMessage("");
      setTab("reset");
    } catch {
      setError("Invalid reset URL format.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div
        className="relative w-full max-w-md rounded-2xl border p-6 shadow-2xl"
        style={{
          backgroundColor: "var(--harmony-card)",
          borderColor: "var(--harmony-border)",
          color: "var(--harmony-text)",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close authentication modal"
          className="absolute top-4 right-4 rounded-lg p-2 opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-2"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-5">
          <div className="font-display text-2xl font-semibold" style={{ color: "var(--harmony-accent)" }}>
            sonora
          </div>
          <h2 id="auth-modal-title" className="mt-1 text-lg font-semibold">
            {tab === "login" && "Sign in to Sonora"}
            {tab === "signup" && "Create your Sonora account"}
            {tab === "forgot" && "Reset your password"}
            {tab === "reset" && "Set a new password"}
          </h2>
          <p className="mt-1 text-sm" style={{ color: "var(--harmony-muted)" }}>
            {tab === "login" && "Enter your email and password to sign in."}
            {tab === "signup" && "First create an account, then sign in anytime."}
            {tab === "forgot" && "Enter your registered email to receive a password reset link."}
            {tab === "reset" && "Enter your new password below."}
          </p>
        </div>

        {(tab === "login" || tab === "signup") && (
          <div
            className="mb-5 grid grid-cols-2 gap-1 rounded-xl p-1"
            style={{ backgroundColor: "var(--harmony-sidebar)" }}
          >
            <button
              type="button"
              onClick={() => {
                setTab("login");
                setError("");
                setInfoMessage("");
              }}
              className="rounded-lg py-2 text-sm font-medium transition-colors"
              style={
                tab === "login"
                  ? { backgroundColor: "var(--harmony-card)", color: "var(--harmony-text)" }
                  : { color: "var(--harmony-muted)" }
              }
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("signup");
                setError("");
                setInfoMessage("");
              }}
              className="rounded-lg py-2 text-sm font-medium transition-colors"
              style={
                tab === "signup"
                  ? { backgroundColor: "var(--harmony-card)", color: "var(--harmony-text)" }
                  : { color: "var(--harmony-muted)" }
              }
            >
              Sign Up
            </button>
          </div>
        )}

        {error && (
          <div className="mb-4 rounded-xl border border-red-400/40 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-700 dark:text-red-300">
            {error}
          </div>
        )}

        {infoMessage && (
          <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-sm text-emerald-800 dark:text-emerald-200">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{infoMessage}</span>
          </div>
        )}

        {tab === "login" && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium" style={{ color: "var(--harmony-muted)" }}>
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus-visible:ring-2"
                style={{
                  backgroundColor: "var(--harmony-canvas)",
                  borderColor: "var(--harmony-border)",
                }}
              />
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-medium" style={{ color: "var(--harmony-muted)" }}>
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setTab("forgot");
                    setError("");
                    setInfoMessage("");
                  }}
                  className="text-xs font-medium hover:underline"
                  style={{ color: "var(--harmony-accent)" }}
                >
                  Forgot password?
                </button>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus-visible:ring-2"
                style={{
                  backgroundColor: "var(--harmony-canvas)",
                  borderColor: "var(--harmony-border)",
                }}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl py-2.5 text-sm font-semibold text-white transition-opacity disabled:opacity-60"
              style={{ backgroundColor: "var(--harmony-accent)" }}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
            <p className="text-center text-xs" style={{ color: "var(--harmony-muted)" }}>
              New here?{" "}
              <button
                type="button"
                onClick={() => {
                  setTab("signup");
                  setError("");
                  setInfoMessage("");
                }}
                className="font-semibold hover:underline"
                style={{ color: "var(--harmony-accent)" }}
              >
                Create an account first
              </button>
            </p>
          </form>
        )}

        {tab === "signup" && (
          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium" style={{ color: "var(--harmony-muted)" }}>
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus-visible:ring-2"
                style={{
                  backgroundColor: "var(--harmony-canvas)",
                  borderColor: "var(--harmony-border)",
                }}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium" style={{ color: "var(--harmony-muted)" }}>
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus-visible:ring-2"
                style={{
                  backgroundColor: "var(--harmony-canvas)",
                  borderColor: "var(--harmony-border)",
                }}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium" style={{ color: "var(--harmony-muted)" }}>
                Password (minimum 6 characters)
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus-visible:ring-2"
                style={{
                  backgroundColor: "var(--harmony-canvas)",
                  borderColor: "var(--harmony-border)",
                }}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl py-2.5 text-sm font-semibold text-white transition-opacity disabled:opacity-60"
              style={{ backgroundColor: "var(--harmony-accent)" }}
            >
              {loading ? "Creating account..." : "Sign Up"}
            </button>
          </form>
        )}

        {tab === "forgot" && (
          <div className="space-y-4">
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium" style={{ color: "var(--harmony-muted)" }}>
                  Account Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 opacity-50" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your registered email"
                    className="w-full rounded-xl border py-2.5 pr-3.5 pl-10 text-sm outline-none focus-visible:ring-2"
                    style={{
                      backgroundColor: "var(--harmony-canvas)",
                      borderColor: "var(--harmony-border)",
                    }}
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl py-2.5 text-sm font-semibold text-white transition-opacity disabled:opacity-60"
                style={{ backgroundColor: "var(--harmony-accent)" }}
              >
                {loading ? "Sending Link..." : "Send Reset Link"}
              </button>
            </form>

            {emailPreview && (
              <div
                className="rounded-xl border p-4 text-sm"
                style={{
                  backgroundColor: "var(--harmony-canvas)",
                  borderColor: "var(--harmony-border)",
                }}
              >
                <div className="text-xs font-semibold" style={{ color: "var(--harmony-accent)" }}>
                  Reset Link Ready
                </div>
                <div className="mt-1.5 space-y-0.5 text-xs" style={{ color: "var(--harmony-muted)" }}>
                  <div>To: {emailPreview.to}</div>
                  <div>Expires in: {emailPreview.expiresIn}</div>
                </div>
                <button
                  type="button"
                  onClick={openPreviewResetLink}
                  className="mt-3 w-full rounded-lg py-2 text-xs font-semibold text-white"
                  style={{ backgroundColor: "var(--harmony-accent)" }}
                >
                  Open Reset Password Link
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setTab("login");
                setError("");
                setInfoMessage("");
              }}
              className="flex items-center gap-1.5 text-xs font-medium hover:underline"
              style={{ color: "var(--harmony-muted)" }}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Sign In
            </button>
          </div>
        )}

        {tab === "reset" && (
          <form onSubmit={handleResetPassword} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium" style={{ color: "var(--harmony-muted)" }}>
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                style={{
                  backgroundColor: "var(--harmony-canvas)",
                  borderColor: "var(--harmony-border)",
                }}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium" style={{ color: "var(--harmony-muted)" }}>
                Reset Token
              </label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 opacity-50" />
                <input
                  type="text"
                  required
                  value={resetToken}
                  onChange={(e) => setResetToken(e.target.value)}
                  className="font-mono-nums w-full rounded-xl border py-2.5 pr-3.5 pl-10 text-xs outline-none"
                  style={{
                    backgroundColor: "var(--harmony-canvas)",
                    borderColor: "var(--harmony-border)",
                  }}
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium" style={{ color: "var(--harmony-muted)" }}>
                New Password (6+ characters)
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                style={{
                  backgroundColor: "var(--harmony-canvas)",
                  borderColor: "var(--harmony-border)",
                }}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl py-2.5 text-sm font-semibold text-white transition-opacity disabled:opacity-60"
              style={{ backgroundColor: "var(--harmony-accent)" }}
            >
              {loading ? "Saving..." : "Save New Password"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
