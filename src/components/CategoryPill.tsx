import { Pressable, StyleSheet, Text } from "react-native";
import { Category } from "@/types";

type Props = {
  category: Category;
  selected?: boolean;
  onPress?: () => void;
};

export function CategoryPill({ category, selected = false, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [
        styles.pill,
        selected && { backgroundColor: category.color, borderColor: category.color },
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.text, selected && styles.selectedText]}>{category.emoji} {category.label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    minHeight: 42,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#DDE3DD",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.75,
  },
  text: {
    color: "#1C211D",
    fontSize: 14,
    fontWeight: "800",
  },
  selectedText: {
    color: "#FFFFFF",
  },
});

