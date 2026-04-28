import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  try {
    const response = await axios.get("https://jsonplaceholder.typicode.com/users");

    const data = response.data.map((user) => ({
      ...user,
      fullAddress: `${user.address.street}, ${user.address.city}, ${user.address.zipcode}`,
    }));

    await AsyncStorage.setItem("@users_cache", JSON.stringify(data));
    return data;
  } catch (error) {
    const cached = await AsyncStorage.getItem("@users_cache");
    return cached ? JSON.parse(cached) : [];
  }
});

const userSlice = createSlice({
  name: "users",
  initialState: { items: [], status: "idle", search: "" },
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      });
  },
});

export const { setSearch } = userSlice.actions;
export default userSlice.reducer;
