"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginAction, type AuthState } from "@/lib/supabase/actions";
import { Input, Label } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const initialState: AuthState = {};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <div className="surface-card rounded-2xl p-8">
      <h1 className="font-display text-2xl text-paper">Connexion</h1>
      <p className="mt-1.5 text-sm text-steel">
        Reprends ton entraînement clinique là où tu l&apos;as laissé.
      </p>

      <form action={formAction} className="mt-7 space-y-5">
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="toi@exemple.com"
            required
            autoComplete="email"
          />
        </div>

        <div>
          <Label htmlFor="password">Mot de passe</Label>
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="••••••••"
            required
            autoComplete="current-password"
          />
        </div>

        {state.error && (
          <p className="rounded-lg bg-critical/10 px-3 py-2 text-sm text-critical">
            {state.error}
          </p>
        )}

        <Button
          type="submit"
          variant="primary"
          className="w-full"
          disabled={pending}
          icon={<ArrowRight className="size-4" />}
        >
          {pending ? "Connexion..." : "Se connecter"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-steel">
        Pas encore de compte ?{" "}
        <Link href="/register" className="text-clinical-blue hover:underline">
          Créer un compte
        </Link>
      </p>
    </div>
  );
}
