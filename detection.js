const ids = new Set([
  "//message.style/e/lSt7bpdw",
  "//youtube.com/watch?v=dQw4w9WgXcQ",
]);

const input = $("#inputBox");
const status = $("<p>");
status.append(input);
$(function () {
  input.on("input", function () {
    const raw = input.val();
    const empty = (raw === "");
    if (empty) {
      status.text("");
    } else {
      const value = raw.trim().replace(/^(?:https?:)?\/\/(?:www\.)?/i, "//");
      const exists = ids.has(value);
      status.text(exists 
                  ? "This link is a rickroll." 
                  : "This link is not stored in the database.");
    };
  });
});
