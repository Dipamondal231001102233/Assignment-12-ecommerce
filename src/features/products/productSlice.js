import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter,
  createSelector,
} from "@reduxjs/toolkit";

const productsAdapter = createEntityAdapter();

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://fakestoreapi.com/products"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: productsAdapter.getInitialState({
    status: "idle",
    error: null,
    search: "",
    category: "All",
    sort: "default",
  }),

  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },

    setCategory: (state, action) => {
      state.category = action.payload;
    },

    setSort: (state, action) => {
      state.sort = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        productsAdapter.setAll(state, action.payload);
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Something went wrong";
      });
  },
});

export const {
  setSearch,
  setCategory,
  setSort,
} = productSlice.actions;

export default productSlice.reducer;

const productSelectors = productsAdapter.getSelectors(
  (state) => state.products
);

export const selectAllProducts = productSelectors.selectAll;

export const selectProductById = productSelectors.selectById;

export const selectProductStatus = (state) =>
  state.products.status;

export const selectProductError = (state) =>
  state.products.error;

export const selectFilteredProducts = createSelector(
  [
    selectAllProducts,
    (state) => state.products.search,
    (state) => state.products.category,
    (state) => state.products.sort,
  ],
  (products, search, category, sort) => {
    let result = products.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );

    if (category !== "All") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    if (sort === "low") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result = [...result].sort(
        (a, b) => b.rating.rate - a.rating.rate
      );
    }

    return result;
  }
);