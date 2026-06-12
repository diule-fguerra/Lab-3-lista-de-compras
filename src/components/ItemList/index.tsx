import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Trash2 } from "lucide-react-native";
import { StatusIcon } from "../StatusIcon";
import { FilterStatus } from "@/types/FilterStatus";

type Props = {
  name: string;
  status: FilterStatus;
  onToggle: () => void;
  onDelete: () => void;
};

export function ItemList({ name, status, onToggle, onDelete }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onToggle} style={styles.left}>
        <StatusIcon status={status} />
        <Text style={styles.name}>{name}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onDelete}>
        <Trash2 size={20} color="#999" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  name: {
  fontSize: 16,
  color: "#333",
  fontWeight: "bold",
},
});