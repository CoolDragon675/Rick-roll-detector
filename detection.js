const ids = new Set([
  "message.style/e/lSt7bpdw",
  "youtube.com/watch?v=dQw4w9WgXcQ",
]);

const input = $("#inputBox");
const status = $("<p>");
input.after(status);
$(function () {
  input.on("input", function () {
    let link;
    const raw = input.val();
    try {
      const candidate = raw.startsWith("https://") ? raw : raw.startsWith("http://") ? raw : `https://${raw}`;
      const u = new URL(candidate);
      const host = u.hostname.replace(/^www\./i, "").toLowerCase();
      link = host + u.pathname + u.search;
    } catch {};
    const empty = raw == "";
    const malformed = link == null;
    const exists = ids.has(link);
    status.text(empty
                ? ""
                : malformed
                  ? "Malformed URL"
                  : exists 
                    ? "It's a rickroll" 
                    : "May or may not be a rickroll");
    };
  });
});
