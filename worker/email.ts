/**
 * Builds a raw MIME message (text + .ics attachment) for Cloudflare's
 * `send_email` binding. Kept dependency-free on purpose.
 */

function b64(s: string): string {
  const bytes = new TextEncoder().encode(s);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/.{76}/g, "$&\r\n");
}

/** RFC 2047 encoded-word for non-ASCII headers. */
function encodeHeader(s: string): string {
  // eslint-disable-next-line no-control-regex
  return /^[\x20-\x7e]*$/.test(s) ? s : `=?UTF-8?B?${b64(s).replace(/\r\n/g, "")}?=`;
}

export interface MimeInput {
  from: { name: string; email: string };
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  ics?: { filename: string; content: string };
  messageIdDomain: string;
  now?: Date;
}

export function buildMime(m: MimeInput): string {
  const boundary = `ncd-${crypto.randomUUID()}`;
  const headers = [
    `From: ${encodeHeader(m.from.name)} <${m.from.email}>`,
    `To: <${m.to}>`,
    m.replyTo ? `Reply-To: <${m.replyTo}>` : "",
    `Subject: ${encodeHeader(m.subject)}`,
    `Date: ${(m.now ?? new Date()).toUTCString()}`,
    `Message-ID: <${crypto.randomUUID()}@${m.messageIdDomain}>`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/mixed; boundary="${boundary}"`,
  ].filter(Boolean);

  const parts = [
    `--${boundary}`,
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    b64(m.text),
  ];
  if (m.ics) {
    parts.push(
      `--${boundary}`,
      `Content-Type: text/calendar; charset=UTF-8; method=PUBLISH; name="${m.ics.filename}"`,
      `Content-Disposition: attachment; filename="${m.ics.filename}"`,
      "Content-Transfer-Encoding: base64",
      "",
      b64(m.ics.content),
    );
  }
  parts.push(`--${boundary}--`, "");
  return headers.join("\r\n") + "\r\n\r\n" + parts.join("\r\n");
}
