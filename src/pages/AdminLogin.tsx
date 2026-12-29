import { useState, type FormEvent } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { Logo } from "../components/Logo";
import { auth, firebaseConfigured, requireFirebase } from "../lib/firebase";

export function AdminLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const destination =
    (location.state as { from?: string } | null)?.from ?? "/admin";
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signInWithEmailAndPassword(
        requireFirebase(auth, "Authentication"),
        email,
        password,
      );
      navigate(destination, { replace: true });
    } catch (caught) {
      setError(
        caught instanceof Error
          ? "The email or password is incorrect."
          : "Unable to sign in. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <main className="grid min-h-screen place-items-center bg-[#f7f0df] px-5 py-12">
      <div className="w-full max-w-md">
        <div className="mb-10 flex justify-center">
          <Logo />
        </div>
        <div className="rounded-[2rem] bg-ivory p-7 shadow-soft sm:p-10">
          <div className="mb-8">
            <div className="mb-5 grid size-12 place-items-center rounded-full bg-gold text-charcoal">
              <LockKeyhole size={20} />
            </div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[.25em] text-[#b08b00]">
              Clinic workspace
            </p>
            <h1 className="font-display text-4xl">Admin sign in</h1>
            <p className="mt-3 text-sm leading-6 text-ink">
              Sign in with the clinic account created in Firebase
              Authentication.
            </p>
          </div>
          {!firebaseConfigured && (
            <p className="mb-5 rounded-xl bg-soft-gold p-4 text-sm text-charcoal">
              Firebase is not configured yet. Add the values from{" "}
              <code>.env.example</code> to a local <code>.env</code> file.
            </p>
          )}
          {error && (
            <p
              role="alert"
              className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </p>
          )}
          <form onSubmit={submit} className="grid gap-4">
            <label className="grid gap-2 text-sm font-semibold">
              Email
              <input
                required
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="admin@example.com"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Password
              <input
                required
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Your password"
              />
            </label>
            <button
              disabled={loading || !firebaseConfigured}
              className="mt-2 rounded-full bg-charcoal px-6 py-3.5 text-sm font-bold text-white hover:bg-gold hover:text-charcoal disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Signing in…" : "Sign in securely"}
            </button>
          </form>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-charcoal"
          >
            <ArrowLeft size={16} /> Back to public website
          </Link>
        </div>
      </div>
    </main>
  );
}
