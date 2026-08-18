import "dotenv/config";
import { z } from "zod";

/**
 * App/Config.js
 *
 * Đọc và validate toàn bộ biến môi trường cần thiết cho MT ZALO.
 * Bot đăng nhập bằng QR (và tự lưu session để lần sau không cần quét lại) —
 * không yêu cầu người dùng tự điền cookie/imei/userAgent thủ công.
 */

function maskSecret(value, visible = 4) {
  if (!value) return "(trống)";
  const str = String(value);
  if (str.length <= visible) return "*".repeat(str.length);
  return `${str.slice(0, visible)}${"*".repeat(Math.max(str.length - visible, 3))}`;
}

const envSchema = z.object({
  BOT_NAME: z.string().min(1, "BOT_NAME không được để trống").default("MT ZALO"),
  BOT_PREFIX: z.string().min(1, "BOT_PREFIX không được để trống").default("!"),
  // OWNER_ZALO_ID có thể để trống lúc lần đầu chạy (chưa biết UID của mình).
  // Sau khi quét QR lần đầu, log sẽ in ra UID để bạn điền lại vào .env.
  OWNER_ZALO_ID: z.string().optional().default(""),

  SESSION_PATH: z.string().default("./App/Session.json"),
  QR_PATH: z.string().default("./qr.png"),

  DB_PATH: z.string().default("./Data/mt-zalo.db"),
  PORT: z.coerce.number().int().positive().default(3000),
  LOG_LEVEL: z.enum(["debug", "info", "warn", "error"]).default("info"),

  ANTI_LINK_ALLOWLIST: z.string().optional().default(""),
});

function loadConfig() {
  const parsedEnv = envSchema.safeParse(process.env);

  if (!parsedEnv.success) {
    const issues = parsedEnv.error.issues
      .map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`)
      .join("\n");
    throw new Error(
      `[Config] Cấu hình .env không hợp lệ:\n${issues}\n` +
        "Hãy kiểm tra lại file .env dựa trên .env.example.",
    );
  }

  const env = parsedEnv.data;

  return {
    botName: env.BOT_NAME,
    botPrefix: env.BOT_PREFIX,
    ownerZaloId: env.OWNER_ZALO_ID || null,

    sessionPath: env.SESSION_PATH,
    qrPath: env.QR_PATH,

    dbPath: env.DB_PATH,
    port: env.PORT,
    logLevel: env.LOG_LEVEL,

    antiLinkAllowlist: env.ANTI_LINK_ALLOWLIST.split(",")
      .map((d) => d.trim().toLowerCase())
      .filter(Boolean),
  };
}

// Bản tóm tắt an toàn để log khi khởi động — không lộ secret thật.
function describeConfigSafe(config) {
  return {
    botName: config.botName,
    botPrefix: config.botPrefix,
    ownerZaloId: config.ownerZaloId || "(chưa đặt — sẽ hiện UID sau khi đăng nhập)",
    sessionPath: config.sessionPath,
    dbPath: config.dbPath,
    port: config.port,
    logLevel: config.logLevel,
  };
}

export const config = loadConfig();
export { loadConfig, describeConfigSafe, maskSecret };
