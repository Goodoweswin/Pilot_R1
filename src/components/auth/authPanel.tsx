interface AuthPanelProps {
  loading: boolean;
  error: string | null;
  onSignIn: () => Promise<void>;
}

export function AuthPanel({ loading, error, onSignIn }: AuthPanelProps) {
  return (
    <section className="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold">Sign in required</h2>
      <p className="mt-2 text-sm text-slate-600">
        Use anonymous sign-in to start capturing daily research logs.
      </p>
      {error ? (
        <p className="mt-3 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}
      <button
        type="button"
        disabled={loading}
        onClick={() => {
          void onSignIn();
        }}
        className="mt-4 w-full rounded-md bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        {loading ? "Loading..." : "Continue"}
      </button>
    </section>
  );
}
