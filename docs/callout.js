const CALLOUT_TYPES = [
  {
    type: "info",
    pattern: /^\s*(?:\u2139\uFE0F?|\[!(?:INFO|NOTE)\])[ \t]*/i,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`,
  },
  {
    type: "warning",
    pattern: /^\s*(?:\u26A0\uFE0F?|\[!WARNING\])[ \t]*/i,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  },
  {
    type: "tip",
    pattern: /^\s*(?:\u{1F4A1}|\[!TIP\])[ \t]*/iu,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>`,
  },
  {
    type: "danger",
    pattern: /^\s*(?:\u{1F6A8}|\u2757\uFE0F?|\[!(?:CAUTION|DANGER|IMPORTANT)\])[ \t]*/iu,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  },
  {
    type: "todo",
    pattern: /^\s*\u{1F4F7}[ \t]*/u,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
  },
];

function findFirstTextNode(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.nodeValue && node.nodeValue.trim().length > 0) {
      return node;
    }
  }
  return null;
}

function cleanupLeadingEmptyNodes(container) {
  while (container.firstChild) {
    const first = container.firstChild;
    if (first.nodeType === Node.TEXT_NODE && first.nodeValue.trim() === "") {
      first.remove();
      continue;
    }
    if (first.nodeType === Node.ELEMENT_NODE) {
      if (first.tagName === "BR") {
        first.remove();
        continue;
      }
      if (first.tagName === "P") {
        while (first.firstChild) {
          const child = first.firstChild;
          if (child.nodeType === Node.TEXT_NODE && child.nodeValue.trim() === "") {
            child.remove();
            continue;
          }
          if (child.nodeType === Node.ELEMENT_NODE && child.tagName === "BR") {
            child.remove();
            continue;
          }
          break;
        }
        if (first.childNodes.length === 0) {
          first.remove();
          continue;
        }
      }
    }
    break;
  }
}

function transformBlockquote(bq) {
  if (bq.dataset.calloutReady === "1") return;
  bq.dataset.calloutReady = "1";

  const firstText = findFirstTextNode(bq);
  if (!firstText) return;

  for (const def of CALLOUT_TYPES) {
    const match = firstText.nodeValue.match(def.pattern);
    if (!match) continue;

    firstText.nodeValue = firstText.nodeValue.slice(match[0].length);
    cleanupLeadingEmptyNodes(bq);

    const body = document.createElement("div");
    body.className = "callout-body";
    while (bq.firstChild) {
      body.appendChild(bq.firstChild);
    }

    const icon = document.createElement("div");
    icon.className = "callout-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = def.icon;

    bq.classList.add("callout", `callout--${def.type}`);
    bq.appendChild(icon);
    bq.appendChild(body);
    return;
  }
}

export function initCallouts() {
  const root = document.body;
  if (!root) return;

  let isScanning = false;
  const scan = () => {
    if (isScanning) return;
    isScanning = true;
    try {
      root
        .querySelectorAll("blockquote:not([data-callout-ready]), .lbs-blockquote:not([data-callout-ready])")
        .forEach(transformBlockquote);
    } finally {
      isScanning = false;
    }
  };

  const observer = new MutationObserver(() => {
    scan();
  });

  observer.observe(root, { childList: true, subtree: true });
  scan();
}
