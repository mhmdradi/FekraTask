import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  FlatList,
  TextInput,
  SafeAreaView,
  ActivityIndicator,
  Button,
  Text,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, setSearch } from "../src/redux/userSlice";
import { UserCard } from "../src/component/UserCard";

export default function Page() {
  const dispatch = useDispatch();
  const { items, status, search } = useSelector((state) => state.users);
  const [limit, setLimit] = useState(5);

  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  const filteredData = items.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>User Directory</Text>
        <TextInput
          style={styles.searchBar}
          placeholder="Search by name..."
          onChangeText={(text) => dispatch(setSearch(text))}
          value={search}
        />

        {status === "loading" && items.length === 0 ? (
          <ActivityIndicator size="large" color="#007AFF" />
        ) : (
          <FlatList
            data={filteredData.slice(0, limit)}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => <UserCard user={item} />}
            initialNumToRender={5}
            maxToRenderPerBatch={5}
            windowSize={5}
            removeClippedSubviews={true}
            ListEmptyComponent={() => (
              <Text style={{ textAlign: "center", marginTop: 20 }}>
                No users found.
              </Text>
            )}
            ListFooterComponent={() =>
              limit < filteredData.length && (
                <View style={{ marginVertical: 20 }}>
                  <Button
                    title="Load More"
                    onPress={() => setLimit(limit + 5)}
                  />
                </View>
              )
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f5f5f5" },
  container: { flex: 1, padding: 15 },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#333",
  },
  searchBar: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },
});
