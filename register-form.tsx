"use client";

import { useActionState } from "react";
import Link from "next/link";
import { registerAction, type AuthState } from "@/lib/supabase/actions";
import { Input, Label } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const initialState: AuthState = {};

export function RegisterForm() {
  const [state, formAction, pending] = useActionState(registerAction, initialState);

  return (
    <div className="surface-card rounded-2xl p-8">
      <h1 className="font-display text-2xl text-paper">Créer un compte</h1>
      <p className="mt-1.5 text-sm text-steel">
        Rejoins TraumaMaster et commence ton entraînement clinique.
      </p>

      <form action={formAction} className="mt-7 space-y-5">
        <div>
          <Label htmlFor="full_name">Nom complet</Label>
          <Input
            id="full_name"
            name="full_name"
            type="text"
            placeholder="Prénom Nom"
            required
            autoComplete="name"
          />
        </div>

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
            placeholder="8 caractères minimum"
            required
            minLength={8}
            autoComplete="new-password"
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
          {pending ? "Création..." : "Créer mon compte"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-steel">
        Déjà un compte ?{" "}
        <Link href="/login" className="text-clinical-blue hover:underline">
          Se connecter
        </Link>
      </p>
    </div>
  );
}
