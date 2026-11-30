"use client";

import { useActionState } from "react";
import { login } from "../actions";
import { Notice, SubmitButton } from "@/components/admin/inputs";

export function LoginForm() {
  const [state, action] = useActionState(login, undefined);
  return (
    <form action={action} className="mt-8 space-y-4">
      <label className="block">
        <span className="mb-2 block text-[0.68rem] tracking-[0.18em] text-ash uppercase">Пароль</span>
        <input type="password" name="password" required autoFocus autoComplete="current-password" className="field" />
      </label>
      <Notice state={state} />
      <SubmitButton className="w-full">Войти</SubmitButton>
    </form>
  );
}
