"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { goldButtonClass } from "@/components/ui";

const initial: ContactState = { status: "idle", message: "" };

const fieldClass =
  "w-full rounded-xl border border-gold/25 bg-black/40 px-3.5 py-3 text-sm text-foreground outline-none transition placeholder:text-white/30 focus:border-gold";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContact, initial);
  const errors = state.fieldErrors ?? {};

  if (state.status === "success") {
    return (
      <div className="rounded-[1.5rem] border border-gold/25 bg-[#120f0c]/80 p-6 sm:p-8" role="status">
        <p className="font-display text-3xl text-gold">Mensagem enviada.</p>
        <p className="mt-3 text-sm leading-7 text-muted">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="relative rounded-[1.5rem] border border-gold/20 bg-[#120f0c]/75 p-5 sm:p-7" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nome" name="nome" error={errors.nome} autoComplete="name" />
        <Field label="E-mail" name="email" type="email" error={errors.email} autoComplete="email" />
        <Field label="Telefone" name="telefone" type="tel" error={errors.telefone} autoComplete="tel" optional />
        <label className="block text-sm">
          <span className="mb-1.5 block text-foreground/90">Assunto</span>
          <select name="assunto" className={fieldClass} defaultValue="Sistema sob medida">
            <option>Sistema sob medida</option>
            <option>Site ou plataforma</option>
            <option>Aplicativo</option>
            <option>Suporte</option>
            <option>Outro</option>
          </select>
        </label>
      </div>

      <label className="mt-4 block text-sm">
        <span className="mb-1.5 block text-foreground/90">Mensagem</span>
        <textarea
          name="mensagem"
          rows={5}
          required
          className={fieldClass}
          placeholder="Conte o que você precisa construir."
          aria-invalid={errors.mensagem ? true : undefined}
          aria-describedby={errors.mensagem ? "erro-mensagem" : undefined}
        />
        {errors.mensagem ? (
          <span id="erro-mensagem" className="mt-1 block text-xs text-[#f0b4a8]">
            {errors.mensagem}
          </span>
        ) : null}
      </label>

      <label className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        Site
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>

      {state.status === "error" ? (
        <p className="mt-4 text-sm text-[#f0b4a8]" role="alert">
          {state.message}
        </p>
      ) : null}

      <button type="submit" className={`${goldButtonClass} mt-5 w-full px-5 py-3 text-sm sm:w-auto`} disabled={pending}>
        {pending ? "Enviando..." : "Enviar mensagem"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
  autoComplete,
  optional = false,
}: {
  label: string;
  name: "nome" | "email" | "telefone";
  type?: string;
  error?: string;
  autoComplete: string;
  optional?: boolean;
}) {
  const errorId = `erro-${name}`;

  return (
    <label className="block text-sm">
      <span className="mb-1.5 block text-foreground/90">
        {label}
        {optional ? <span className="text-muted"> · opcional</span> : null}
      </span>
      <input
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={!optional}
        className={fieldClass}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
      />
      {error ? (
        <span id={errorId} className="mt-1 block text-xs text-[#f0b4a8]">
          {error}
        </span>
      ) : null}
    </label>
  );
}
