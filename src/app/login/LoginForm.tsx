"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import { type LoginState, login } from "./actions";

const fieldClass =
  "w-full border border-rule bg-sheet-sunk px-4 py-3 font-mono text-sm text-ink outline-none transition-colors focus:border-pine";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="subhead w-full border-2 border-ink bg-ink px-6 py-3.5 text-sm text-sheet transition-colors hover:border-pine hover:bg-pine disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Verificando…" : "Entrar"}
    </button>
  );
}

export default function LoginForm() {
  const [state, formAction] = useActionState<LoginState, FormData>(login, {});

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <div>
        <label htmlFor="username" className="field-label mb-2 block">
          Usuario
        </label>
        <input
          id="username"
          name="username"
          type="text"
          required
          autoComplete="username"
          autoFocus
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="password" className="field-label mb-2 block">
          Contraseña
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className={fieldClass}
        />
      </div>

      {state.error ? (
        <p
          role="alert"
          className="border-l-2 border-pine bg-pine-wash px-4 py-3 text-sm text-ink"
        >
          {state.error}
        </p>
      ) : null}

      <SubmitButton />
    </form>
  );
}
