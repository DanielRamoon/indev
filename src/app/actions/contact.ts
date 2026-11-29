"use server";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<"nome" | "email" | "telefone" | "mensagem", string>>;
};

const empty: ContactState = { status: "idle", message: "" };
const CONTACT_INBOX = "contato@indev.dev.br";

export async function sendContact(
  _previous: ContactState = empty,
  formData: FormData,
): Promise<ContactState> {
  const website = String(formData.get("website") ?? "").trim();
  if (website) {
    return { status: "success", message: "Mensagem enviada. Vamos retornar em breve." };
  }

  const nome = String(formData.get("nome") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const telefone = String(formData.get("telefone") ?? "").trim();
  const assunto = String(formData.get("assunto") ?? "").trim();
  const mensagem = String(formData.get("mensagem") ?? "").trim();
  const fieldErrors: NonNullable<ContactState["fieldErrors"]> = {};

  if (nome.length < 2 || nome.length > 80) fieldErrors.nome = "Informe seu nome.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
    fieldErrors.email = "Informe um e-mail válido.";
  }
  if (telefone && telefone.replace(/\D/g, "").length < 10) {
    fieldErrors.telefone = "Telefone incompleto.";
  }
  if (mensagem.length < 10 || mensagem.length > 2000) {
    fieldErrors.mensagem = "Conte um pouco mais sobre o projeto.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Revise os campos destacados.", fieldErrors };
  }

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_INBOX}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: nome,
        email,
        telefone: telefone || "Não informado",
        assunto: assunto || "Contato pelo site",
        message: mensagem,
        _replyto: email,
        _subject: `Contato inDev · ${assunto || "Site"}`,
        _template: "table",
        _captcha: "false",
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      return {
        status: "error",
        message: "Não foi possível enviar agora. Tente de novo em instantes.",
      };
    }
  } catch {
    return {
      status: "error",
      message: "Não foi possível enviar agora. Tente de novo em instantes.",
    };
  }

  return { status: "success", message: "Mensagem enviada. Vamos retornar em breve." };
}
