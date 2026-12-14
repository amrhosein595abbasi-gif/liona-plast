
export type AdminSession = {
  username: string;
  exp: number;
};

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function encodeBase64Url(data: Uint8Array): string {
  let binary = "";

  for (const byte of data) {
    binary += String.fromCharCode(byte);
  }

  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

// اصلاح اصلی: خروجی ArrayBuffer است، نه Uint8Array مبهم
function decodeBase64Url(value: string): ArrayBuffer {
  const base64 = value
    .replace(/-/g, "+")
    .replace(/_/g, "/");

  const padded = base64.padEnd(
    Math.ceil(base64.length / 4) * 4,
    "="
  );

  const binary = atob(padded);

  const buffer = new ArrayBuffer(binary.length);
  const bytes = new Uint8Array(buffer);

  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  return buffer;
}

export function safeEqual(a: string, b: string): boolean {
  const first = encoder.encode(a);
  const second = encoder.encode(b);

  let difference = first.length ^ second.length;
  const length = Math.max(first.length, second.length);

  for (let i = 0; i < length; i++) {
    difference |= (first[i] ?? 0) ^ (second[i] ?? 0);
  }

  return difference === 0;
}

export async function createAdminSession(
  username: string,
  secret: string
): Promise<string> {
  if (secret.length < 32) {
    throw new Error(
      "ADMIN_SESSION_SECRET must be at least 32 characters."
    );
  }

  const payload: AdminSession = {
    username,
    exp: Date.now() + 8 * 60 * 60 * 1000,
  };

  const payloadPart = encodeBase64Url(
    encoder.encode(JSON.stringify(payload))
  );

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(payloadPart)
  );

  return `${payloadPart}.${encodeBase64Url(
    new Uint8Array(signature)
  )}`;
}

export async function verifyAdminSession(
  token: string | null,
  secret: string
): Promise<AdminSession | null> {
  try {
    if (!token || secret.length < 32) {
      return null;
    }

    const parts = token.split(".");

    if (parts.length !== 2) {
      return null;
    }

    const [payloadPart, signaturePart] = parts;

    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );

    const signatureBuffer = decodeBase64Url(signaturePart);

    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      signatureBuffer,
      encoder.encode(payloadPart)
    );

    if (!valid) {
      return null;
    }

    const payload = JSON.parse(
      decoder.decode(decodeBase64Url(payloadPart))
    ) as AdminSession;

    if (
      typeof payload.username !== "string" ||
      typeof payload.exp !== "number" ||
      payload.exp <= Date.now()
    ) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

export function getAdminToken(
  cookieHeader: string | null
): string | null {
  if (!cookieHeader) {
    return null;
  }

  const cookie = cookieHeader
    .split(";")
    .map((item) => item.trim())
    .find((item) =>
      item.startsWith("liona_admin_session=")
    );

  return cookie
    ? cookie.substring("liona_admin_session=".length)
    : null;
}
