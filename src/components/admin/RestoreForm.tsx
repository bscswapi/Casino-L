"use client";

import { useActionState } from "react";
import { restoreBackup } from "@/app/admin/actions";
import { Notice, SubmitButton } from "./inputs";

export function RestoreForm() {
  const [state, action, pending] = useActionState(restoreBackup, undefined);
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm("Заменить ВСЕ текущие данные содержимым файла?")) e.preventDefault();
      }}
      className="mt-5 space-y-4"
    >
      <Notice state={state} />
      <div className="flex flex-wrap items-center gap-3">
        <input type="file" name="file" accept="application/json,.json" required className="field max-w-sm py-2 text-[0.85rem]" />
        <SubmitButton pending={pending}>Восстановить из файла</SubmitButton>
      </div>
    </form>
  );
}
