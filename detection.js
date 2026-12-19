const ids = new Set([
  "message.style/e/lSt7bpdw",
  "youtube.com/watch?v=dQw4w9WgXcQ",
]);
const prefixRe = /^(?:https?:\/\/|\/\/)?(?:www\.)?(.+)$/i;

const input = $("#inputBox");
const status = $("<p>");
input.after(status);
$(function () {
  input.on("input", function () {
    const raw = input.val();
    try {
      const candidate = raw.startsWith("https://") ? raw : `https://${raw}`;
      const u = new URL(candidate);
      const host = u.hostname.replace(/(?:www\.)?/i, "").toLowerCase();
      var link = host + u.pathname + u.search;
    } catch {}
    const exists = ids.has(link);
    status.text(exists 
                ? "It's a rickroll" 
                : "May or may not be a rickroll");
    };
  });
});
