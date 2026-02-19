const MIRRORED_PROPS = [
  "borderTopWidth",
  "borderRightWidth",
  "borderBottomWidth",
  "borderLeftWidth",
  "fontFamily",
  "fontSize",
  "fontWeight",
  "fontStyle",
  "letterSpacing",
  "lineHeight",
  "paddingTop",
  "paddingRight",
  "paddingBottom",
  "paddingLeft",
  "textTransform",
  "wordWrap",
  "whiteSpace",
  "tabSize",
] as const;

export function getCaretCoordinates(
  el: HTMLTextAreaElement,
  position: number
): { top: number; left: number } {
  const mirror = document.createElement("div");
  const computed = getComputedStyle(el);

  MIRRORED_PROPS.forEach((prop) => {
    mirror.style[prop] = computed[prop];
  });

  mirror.style.position = "absolute";
  mirror.style.visibility = "hidden";
  mirror.style.overflow = "hidden";
  mirror.style.width = `${el.offsetWidth}px`;
  mirror.style.height = "auto";
  mirror.style.whiteSpace = "pre-wrap";

  document.body.appendChild(mirror);

  const textBefore = document.createTextNode(el.value.substring(0, position));
  mirror.appendChild(textBefore);

  const marker = document.createElement("span");
  marker.textContent = el.value.substring(position) || "\u200b";
  mirror.appendChild(marker);

  const elRect = el.getBoundingClientRect();
  const markerRect = marker.getBoundingClientRect();
  const mirrorRect = mirror.getBoundingClientRect();

  const coords = {
    top:  elRect.top  + window.scrollY + (markerRect.top  - mirrorRect.top),
    left: elRect.left + window.scrollX + (markerRect.left - mirrorRect.left),
  };

  document.body.removeChild(mirror);
  return coords;
}