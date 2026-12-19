const ids = new Set([
  "//message.style/e/lSt7bpdw",
  "//youtube.com/watch?v=dQw4w9WgXcQ",
]);

$(function () {
  $("#inputBox").on("input", function () {
    const value = $(this).val().trim().replace(/^(?:https?:)?\/\/(?:www\.)?/i, "//");
    const exists = ids.has(value);
    
  });
});
