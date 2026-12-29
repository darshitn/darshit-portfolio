import { site } from "../data/site";

export function gmailCompose(subject = "", body = "") {
  const params = new URLSearchParams({ view: "cm", fs: "1", to: site.email });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return "https://mail.google.com/mail/?" + params.toString();
}
