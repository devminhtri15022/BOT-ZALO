function listLength(value) {
  return Array.isArray(value) ? value.length : 0;
}

export default {
  name: "groupinfo",
  description: "Xem thông tin nhóm hiện tại",
  version: "1.0.0",
  author: "MT ZALO",
  group: "utility",
  role: 0,
  cooldown: 5,
  aliases: ["boxinfo", "infobox"],
  noPrefix: false,

  async run({ adapter, message }) {
    const threadId = message.threadId;
    if (message.type !== 1) {
      await adapter.sendText({ threadId, threadType: "user", text: "Lệnh này chỉ dùng trong nhóm." });
      return;
    }

    const info = await adapter.getGroupInfo(threadId);
    if (!info) {
      await adapter.sendText({ threadId, threadType: "group", text: "Không lấy được thông tin nhóm lúc này." });
      return;
    }

    const members = info.memberIds ?? info.members ?? info.memVerList;
    const admins = info.adminIds ?? [];
    const name = info.name ?? info.groupName ?? "(không rõ)";
    const memberCount = Number(info.totalMember ?? info.memberCount) || listLength(members);
    const createdAt = Number(info.createdTime ?? info.createdAt ?? 0);
    const createdText = createdAt
      ? new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Ho_Chi_Minh" })
          .format(new Date(createdAt < 10_000_000_000 ? createdAt * 1000 : createdAt))
      : "Không rõ";

    await adapter.sendText({
      threadId,
      threadType: "group",
      text:
        `📊 THÔNG TIN NHÓM\n` +
        `• Tên: ${name}\n` +
        `• ID: ${threadId}\n` +
        `• Thành viên: ${memberCount || "Không rõ"}\n` +
        `• Quản trị viên: ${listLength(admins)}\n` +
        `• Chủ nhóm: ${info.creatorId ?? "Không rõ"}\n` +
        `• Ngày tạo: ${createdText}`,
    });
  },
};
