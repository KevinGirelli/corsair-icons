"use client";
// Generated from icons/motion/list-todo.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListTodo as ListTodoStatic } from "@/registry/default/components/icons/list-todo";

export const ListTodo = /* @__PURE__ */ createAnimatedIcon(ListTodoStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [6, 10],
      run: [
        [0],
        [0.1, 0, 0, 0, 1.08, 0.9],
        [0.24, 0, -2, -10],
        [0.38, 0, 0, 6],
        [0.52, 0, -1.4, 8],
        [0.66, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.16],
        [0.28, 1.4],
        [0.4, 0.3],
        [0.56, 1.2],
        [0.68, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.7],
    },
    {
      parts: [3],
      origin: [5, 19],
      run: [
        [0],
        [0.36],
        [0.5, 0, 0, -9],
        [0.64, 0, 0, 7],
        [0.78, 0, 0, -4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
  ],
});
export { ListTodo as ListTodoIcon };
