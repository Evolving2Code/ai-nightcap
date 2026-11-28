/* The AI Advantage Kit — rendering, accordions, clipboard. No dependencies. */
(function () {
  "use strict";

  var data = window.AIK_CONTENT;
  var root = document.getElementById("collection");
  var nav = document.getElementById("cat-nav");
  var live = document.getElementById("live");
  if (!data || !root) return;

  var pad = function (n) { return n < 10 ? "0" + n : String(n); };

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "text") node.textContent = attrs[k];
        else if (k === "html") node.innerHTML = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  function placeholderPrompt(num, title) {
    return "[PLACEHOLDER — MASTER PROMPT " + num + "]\n" +
      title + "\n\n" +
      "The final master prompt for this workflow will be supplied separately.\n" +
      "Replace this text in assets/workflows.js.";
  }

  var count = 0;

  data.categories.forEach(function (cat, ci) {
    var catNum = pad(ci + 1);
    var sectionId = "cat-" + cat.id;

    // Category nav item
    nav.appendChild(el("li", null, [
      el("a", { href: "#" + sectionId, "data-cat": sectionId }, [
        el("span", { class: "cat-nav__num", text: catNum }),
        el("span", { text: cat.name })
      ])
    ]));

    var list = el("ol", { class: "wf-list", start: String(count + 1) });

    cat.workflows.forEach(function (wf) {
      count += 1;
      var num = pad(count);
      var id = "wf-" + num;
      var isPlaceholder = !wf.prompt;
      var promptText = isPlaceholder ? placeholderPrompt(num, wf.title) : wf.prompt;

      var toggle = el("button", {
        class: "wf__toggle",
        type: "button",
        "aria-expanded": "false",
        "aria-controls": id + "-panel",
        id: id + "-btn"
      }, [
        el("span", { class: "wf__num", text: num }),
        el("span", { class: "wf__heading" }, [
          el("span", { class: "wf__title", text: wf.title }),
          el("span", { class: "wf__benefit", text: wf.benefit })
        ]),
        el("span", { class: "wf__icon", "aria-hidden": "true" })
      ]);

      var platforms = el("ul", { class: "chips", "aria-label": "Compatible AI platforms" },
        wf.platforms.map(function (p) { return el("li", { class: "chip", text: p }); }));

      var steps = el("ol", { class: "how" },
        wf.steps.map(function (s) { return el("li", { text: s }); }));

      var copyBtn = el("button", { class: "copy", type: "button", "data-target": id + "-prompt" }, [
        el("span", { class: "copy__label", text: "Copy prompt" })
      ]);

      var promptHead = el("div", { class: "prompt__head" }, [
        el("p", { class: "prompt__label" }, [
          el("span", { text: "Master prompt" }),
          isPlaceholder ? el("span", { class: "tag", text: "Placeholder" }) : null
        ]),
        copyBtn
      ]);

      var pre = el("pre", { class: "prompt__body", id: id + "-prompt", tabindex: "0", "aria-label": "Master prompt for " + wf.title });
      pre.textContent = promptText;

      var panel = el("div", {
        class: "wf__panel",
        id: id + "-panel",
        role: "region",
        "aria-labelledby": id + "-btn",
        hidden: ""
      }, [
        el("div", { class: "wf__panel-inner" }, [
          el("div", { class: "wf__meta" }, [
            el("div", { class: "meta" }, [
              el("h4", { class: "meta__label", text: "Works with" }),
              platforms
            ]),
            el("div", { class: "meta" }, [
              el("h4", { class: "meta__label", text: "How to use" }),
              steps
            ])
          ]),
          el("div", { class: "prompt" + (isPlaceholder ? " prompt--placeholder" : "") }, [promptHead, pre])
        ])
      ]);

      list.appendChild(el("li", { class: "wf", id: id }, [
        el("h3", { class: "wf__h" }, [toggle]),
        panel
      ]));
    });

    root.appendChild(el("section", { class: "cat", id: sectionId, "aria-labelledby": sectionId + "-title" }, [
      el("header", { class: "cat__head" }, [
        el("p", { class: "cat__num", text: catNum }),
        el("h2", { class: "cat__title", id: sectionId + "-title", text: cat.name }),
        el("p", { class: "cat__intro", text: cat.intro }),
        el("p", { class: "cat__count", text: pad(cat.workflows.length) + " workflows" })
      ]),
      list
    ]));
  });

  /* ---------- Accordions ---------- */
  function setOpen(btn, open) {
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.closest(".wf").classList.toggle("is-open", open);
    if (open) panel.removeAttribute("hidden");
    else panel.setAttribute("hidden", "");
  }

  root.addEventListener("click", function (e) {
    var btn = e.target.closest(".wf__toggle");
    if (btn) {
      setOpen(btn, btn.getAttribute("aria-expanded") !== "true");
      return;
    }
    var copy = e.target.closest(".copy");
    if (copy) copyPrompt(copy);
  });

  // Open a workflow linked by hash, e.g. #wf-07
  function openFromHash() {
    var m = /^#wf-(\d{2})$/.exec(location.hash);
    if (!m) return;
    var btn = document.getElementById("wf-" + m[1] + "-btn");
    if (btn) { setOpen(btn, true); btn.focus({ preventScroll: true }); }
  }
  openFromHash();
  window.addEventListener("hashchange", openFromHash);

  /* ---------- Clipboard ---------- */
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok ? Promise.resolve() : Promise.reject(new Error("copy failed"));
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return fallbackCopy(text); });
    }
    return fallbackCopy(text);
  }

  function copyPrompt(btn) {
    var target = document.getElementById(btn.getAttribute("data-target"));
    var label = btn.querySelector(".copy__label");
    if (!target) return;
    copyText(target.textContent).then(function () {
      btn.classList.add("is-copied");
      label.textContent = "Copied";
      live.textContent = "Prompt copied to clipboard.";
    }, function () {
      btn.classList.add("is-error");
      label.textContent = "Press and hold to copy";
      live.textContent = "Copy failed. Select the prompt text to copy it manually.";
      var range = document.createRange();
      range.selectNodeContents(target);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    });
    clearTimeout(btn._t);
    btn._t = setTimeout(function () {
      btn.classList.remove("is-copied", "is-error");
      label.textContent = "Copy prompt";
      live.textContent = "";
    }, 2200);
  }

  /* ---------- Active category in nav ---------- */
  var links = nav.querySelectorAll("a");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.getAttribute("data-cat") === entry.target.id;
          a.classList.toggle("is-active", on);
          if (on) {
            a.setAttribute("aria-current", "true");
            var list = a.closest(".cat-nav__list");
            if (list.scrollWidth > list.clientWidth) {
              var pad = parseFloat(getComputedStyle(list).paddingLeft) || 0;
              var left = list.scrollLeft + a.getBoundingClientRect().left - list.getBoundingClientRect().left - pad;
              list.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
            }
          } else {
            a.removeAttribute("aria-current");
          }
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    root.querySelectorAll(".cat").forEach(function (s) { io.observe(s); });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
