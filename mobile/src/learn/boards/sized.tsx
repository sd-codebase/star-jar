import { cloneElement, type ReactElement, type ReactNode } from "react";
import { View } from "react-native";
import { T } from "@/components/ui";
import { C } from "../ui";

/**
 * A custom piece from an activity's settings, at the size the board wants.
 * The settings make web <span> elements for text tiles and colour blobs; those are drawn here.
 */
export function sized(node: ReactElement, size: number): ReactNode {
  const props = node.props as { className?: string; style?: { background?: string }; children?: ReactNode };
  if (node.type !== "span") return cloneElement(node as ReactElement<{ size: number }>, { size });
  if (props.className === "ch-blob")
    return <View style={{ width: 64, height: 64, borderRadius: 32, borderWidth: 4, borderColor: "#3b2f4a33", backgroundColor: props.style?.background }} />;
  return <T w={700} style={{ fontSize: size * 0.6, lineHeight: size * 0.8, color: C.ink }}>{props.children}</T>;
}
