export default {
  name: "id",
  description: "Hiển thị sender ID và thread ID hiện tại",
  version: "1.0.0",
  author: "MT ZALO",
  group: "system",
  role: 0,
  cooldown: 2,
  aliases: [],
  noPrefix: false,

  async run({ adapter, message }) {
    const senderId = message.data.uidFrom;
    const threadId = message.threadId;
    const threadTypeLabel = message.type === 1 ? "Nhóm" : "Cá nhân";

    await adapter.sendText({
      threadId,
      threadType: message.type === 1 ? "group" : "user",
      text: `🆔 Sender ID: ${senderId}\n🧵 Thread ID: ${threadId}\n📌 Loại: ${threadTypeLabel}`,
    });
  },
};
