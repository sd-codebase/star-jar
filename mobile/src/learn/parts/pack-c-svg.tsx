/**
 * Shows a web drawing (JSX with <svg>, <path> and friends) with react-native-svg, so drawings that
 * live in a web .tsx file are used as they are. Only plain function parts (no hooks) are followed.
 */
import { createElement, Fragment, isValidElement, type ReactNode } from "react";
import Svg, { Circle, Ellipse, G, Line, Path, Polygon, Rect } from "react-native-svg";

const TAGS: Record<string, unknown> = { svg: Svg, g: G, path: Path, rect: Rect, circle: Circle, ellipse: Ellipse, line: Line, polygon: Polygon };

export function toNative(node: unknown, key?: string): ReactNode {
  if (Array.isArray(node)) return node.map((n, i) => toNative(n, String(i)));
  if (!isValidElement(node)) return null;
  const { children, ...props } = node.props as Record<string, unknown>;
  const k = node.key ?? key;
  const type = node.type as unknown;
  if (typeof type === "function") return createElement(Fragment, { key: k }, toNative((type as (p: unknown) => unknown)(node.props)));
  if (typeof type === "string") {
    const tag = TAGS[type];
    if (!tag) return null;
    delete props["aria-hidden"];
    return createElement(tag as typeof G, { ...props, key: k }, toNative(children));
  }
  return createElement(Fragment, { key: k }, toNative(children));
}
