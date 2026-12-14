
import { getCloudflareContext } from "@opennextjs/cloudflare";

const encoder = new TextEncoder();
const decoder = new TextDecoder();

export type AdminSession = {
  username: string;
  exp: number;
};

type AdminEnv = {
  ADMIN_USERNAME?: string;
  ADMIN_PASSWORD?: string;
  ADMIN_SESSION_SECRET?: string;
};

export type AdminConfig = {
  username: string;
  password: string;
  sessionSecret: string;
  missing: string[];
};

export function getAdminConfig(): AdminConfig {
  let workerEnv: AdminEnv = {};

  try {
    const context = getCloudflareContext();
    workerEnv = context.env as unknown as AdminEnv;
  } catch (error) {
    console.error("Cloudflare context error:", error);
  }

  const readValue = (key: keyof AdminEnv): string => {
    const workerValue = workerEnv[key];

    if (typeof workerValue === "string" && workerValue.length > 0) {
      return workerValue;
    }

    const processValue = process.env[key];

    if (typeof processValue === "string" && processValue.length > 0) {
      return processValue;
    }

    return "";
  };

  const username = readValue("ADMIN_USERNAME");
  const password = readValue("ADMIN_PASSWORD");
  const sessionSecret = readValue("ADMIN_SESSION_SECRET");

  const missing: string[] = [];

  if (!username) missing.push("ADMIN_USERNAME");
  if (!password) missing.push("ADMIN_PASSWORD");
  if (!sessionSecret) missing.push("ADMIN_SESSION_SECRET");

  return {
    username,
    password,
    sessionSecret,
    missing,
  };
}

function encodeBase64Url(data: Uint8Array | ArrayBuffer): string {
  const bytes =
    data instanceof ArrayBuffer
      ? new Uint8Array(data)
      : data;

  let binary = "";

  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }

  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function decodeBase64Url(value: string): ArrayBuffer {
  const base64 = value
    .replace(/-/g, "+")
    .replace(/_/g, "/");

  const padded = base64.padEnd(
    Math.ceil(base64.length / 4) * 4,
    "="
  );

  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  return bytes.buffer;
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
    throw new Error("Session secret must be at least 32 characters.");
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
    {
      name: "HMAC",
      hash: "SHA-256",
    },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(payloadPart)
  );

  return `${payloadPart}.${encodeBase64Url(signature)}`;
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
      {
        name: "HMAC",
        hash: "SHA-256",
      },
      false,
      ["verify"]
    );

    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      decodeBase64Url(signaturePart),
      encoder.encode(payloadPart)
    );

    if (!valid) {
      return null;
    }

    const payload: unknown = JSON.parse(
      decoder.decode(decodeBase64Url(payloadPart))
    );

    if (
      typeof payload !== "object" ||
      payload === null ||
      !("username" in payload) ||
      !("exp" in payload)
    ) {
      return null;
    }

    const session = payload as AdminSession;

    if (
      typeof session.username !== "string" ||
      typeof session.exp !== "number" ||
      !Number.isFinite(session.exp) ||
      session.exp <= Date.now()
    ) {
      return null;
    }

    return session;
  } catch {
    return null;
  }
}
