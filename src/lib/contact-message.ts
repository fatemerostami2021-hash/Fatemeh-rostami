import { PHONE } from "./services";

export type ContactMessage = { name: string; email: string; message: string };

export function formatContactMessage(data: ContactMessage, locale: "fa" | "en") {
  return locale === "fa"
    ? "درخواست جدید از سایت فاطمه رستمی\nنام: " + data.name + "\nایمیل: " + data.email + "\nپیام:\n" + data.message
    : "New inquiry from Fatemeh Rostami's website\nName: " + data.name + "\nEmail: " + data.email + "\nMessage:\n" + data.message;
}

export function whatsappContactUrl(data: ContactMessage, locale: "fa" | "en") {
  return "https://wa.me/" + PHONE.replace(/\D/g, "") + "?text=" + encodeURIComponent(formatContactMessage(data, locale));
}

export function gmailContactUrl(data: ContactMessage, locale: "fa" | "en") {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: "fatimarostami963369@gmail.com",
    su: locale === "fa" ? "درخواست همکاری از وب‌سایت" : "Project inquiry from your website",
    body: formatContactMessage(data, locale),
  });
  return "https://mail.google.com/mail/?" + params.toString();
}