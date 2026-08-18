export default {
  name: "help",
  description: "Hiển thị danh sách lệnh theo nhóm, hoặc chi tiết một lệnh",
  version: "1.0.0",
  author: "MT ZALO",
  group: "system",
  role: 0,
  cooldown: 3,
  aliases: ["h", "menu"],
  noPrefix: false,

  async run({ adapter, message, args, commands, config }) {
    const threadId = message.threadId;
    const threadType = message.type === 1 ? "group" : "user";
    const prefix = config.botPrefix;

    if (args[0]) {
      const query = args[0].toLowerCase();
      const cmd =
        commands.get(query) ||
        [...commands.values()].find((c) => c.aliases?.includes(query));

      if (!cmd) {
        await adapter.sendText({
          threadId,
          threadType,
          text: `Không tìm thấy lệnh "${args[0]}".`,
        });
        return;
      }

      const aliasText = cmd.aliases.length ? `\nAlias: ${cmd.aliases.join(", ")}` : "";
      await adapter.sendText({
        threadId,
        threadType,
        text:
          `📖 ${prefix}${cmd.name}\n` +
          `${cmd.description || "(không có mô tả)"}${aliasText}\n` +
          `Role yêu cầu: ${cmd.role}\nCooldown: ${cmd.cooldown}s`,
      });
      return;
    }

    const grouped = new Map();
    for (const cmd of commands.values()) {
      const groupName = cmd.group || "general";
      if (!grouped.has(groupName)) grouped.set(groupName, []);
      grouped.get(groupName).push(cmd.name);
    }

    const lines = [`📋 Danh sách lệnh của ${config.botName} (prefix: ${prefix})`];
    for (const [groupName, names] of [...grouped.entries()].sort()) {
      lines.push(`\n• ${groupName}: ${names.sort().join(", ")}`);
    }
    lines.push(`\nDùng ${prefix}help <tên-lệnh> để xem chi tiết.`);

    await adapter.sendText({ threadId, threadType, text: lines.join("") });
  },
};
