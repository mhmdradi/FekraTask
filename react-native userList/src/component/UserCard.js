import React from "react";
import { View, Text, StyleSheet } from "react-native";

const UserCardComponent = ({ user }) => (
  <View style={styles.card}>
    <Text style={styles.name}>{user.name}</Text>
    <Text style={styles.email}>{user.email}</Text>
    <Text style={styles.address}>{user.fullAddress}</Text>
  </View>
);

export const UserCard = React.memo(UserCardComponent);
UserCard.displayName = "UserCard";

const styles = StyleSheet.create({
  card: {
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 12,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
  },
  name: { fontSize: 18, fontWeight: "bold", color: "#333" },
  email: { color: "#007AFF", marginVertical: 5 },
  address: { color: "#666", fontSize: 13 },
});
