import { Extension } from "@tiptap/core";
import { Plugin, PluginKey } from "@tiptap/pm/state";
import { Decoration, DecorationSet } from "@tiptap/pm/view";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { Clock } from "lucide-react";

const TIME_REGEX = /\b([01]?[0-9]|2[0-3])[:.]([0-5][0-9])\b/g;
const timeHighlightKey = new PluginKey("task-time-highlight");

function createClockDecoration(position: number): Decoration {
  let unmountClock: (() => void) | undefined;

  return Decoration.widget(
    position,
    () => {
      const element = document.createElement("span");
      element.className =
        "inline-flex size-3 shrink-0 items-center justify-center align-middle text-info";
      element.setAttribute("aria-hidden", "true");

      const root = createRoot(element);
      root.render(
        createElement(Clock, {
          "aria-hidden": true,
          className: "size-3",
          strokeWidth: 2,
        }),
      );
      unmountClock = () => root.unmount();
      return element;
    },
    {
      side: -1,
      key: `task-time-clock-${position}`,
      destroy: () => {
        unmountClock?.();
        unmountClock = undefined;
      },
    },
  );
}

export const TaskTimeHighlight = Extension.create({
  name: "taskTimeHighlight",

  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: timeHighlightKey,
        props: {
          decorations(state) {
            const decorations: Decoration[] = [];

            state.doc.descendants((node, position) => {
              if (!node.isText || !node.text) {
                return;
              }

              for (const match of node.text.matchAll(TIME_REGEX)) {
                const start = position + (match.index ?? 0);
                const end = start + match[0].length;
                decorations.push(
                  Decoration.inline(start, end, {
                    class: "rounded-sm bg-info/15 text-info",
                  }),
                  createClockDecoration(start),
                );
              }
            });

            return DecorationSet.create(state.doc, decorations);
          },
        },
      }),
    ];
  },
});
