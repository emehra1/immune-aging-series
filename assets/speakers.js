(function () {
  "use strict";
  var hover = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 760px)");
  var cards = Array.from(document.querySelectorAll(".speaker-disclosure"));
  var states = new Map();

  function close(card, restoreFocus) {
    var state = states.get(card);
    state.pinned = false;
    state.dismissed = true;
    card.open = false;
    if (restoreFocus) card.querySelector("summary").focus({ preventScroll: true });
  }

  function open(card, pin) {
    cards.forEach(function (other) {
      if (other !== card) {
        other.open = false;
        states.get(other).pinned = false;
      }
    });
    var state = states.get(card);
    if (!card.open) card.querySelector(".speaker-bio").scrollTop = 0;
    state.dismissed = false;
    state.pinned = pin;
    card.open = true;
  }

  cards.forEach(function (card) {
    var summary = card.querySelector("summary");
    var state = { pinned: false, dismissed: false };
    states.set(card, state);

    card.addEventListener("pointerenter", function (event) {
      if (hover.matches && event.pointerType !== "touch" && !state.dismissed) open(card, state.pinned);
    });
    card.addEventListener("pointerleave", function () {
      state.dismissed = false;
      if (hover.matches && !state.pinned && !card.contains(document.activeElement)) card.open = false;
    });
    summary.addEventListener("focus", function () {
      if (hover.matches && !state.dismissed) open(card, state.pinned);
    });
    card.addEventListener("focusout", function () {
      window.setTimeout(function () {
        if (!card.contains(document.activeElement)) {
          state.dismissed = false;
          if (hover.matches && !state.pinned && !card.matches(":hover")) card.open = false;
        }
      }, 0);
    });
    summary.addEventListener("click", function (event) {
      event.preventDefault();
      if (state.pinned) close(card, false);
      else open(card, true);
    });
    card.querySelector(".speaker-bio").addEventListener("click", function (event) {
      if (!event.target.closest("a, button")) state.pinned = true;
    });
    card.querySelector(".close-bio").addEventListener("click", function () { close(card, true); });
    card.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && card.open) {
        event.preventDefault();
        close(card, true);
      }
    });
  });

  document.addEventListener("pointerdown", function (event) {
    cards.forEach(function (card) {
      if (card.open && !card.contains(event.target)) close(card, false);
    });
  });
  // Escape also dismisses a panel opened by pointer hover without keyboard focus.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") cards.forEach(function (card) { if (card.open) close(card, false); });
  });
  document.documentElement.classList.add("speakers-enhanced");
})();
