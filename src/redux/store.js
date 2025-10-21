import { configureStore, combineReducers } from "@reduxjs/toolkit";
// import adminDashboard from "./admin/dashboardSlice.js";
// import vendorProduct from "./vendor/productSlice.js";
// import customerCart from "./customer/cartSlice.js";
// import auth from "./shared/authSlice.js";

const rootReducer = combineReducers({
  // admin: { dashboard: adminDashboard },
  // vendor: { product: vendorProduct },
  // customer: { cart: customerCart },
  // shared: { auth }
});

const store = configureStore({ reducer: rootReducer });
export default store;
