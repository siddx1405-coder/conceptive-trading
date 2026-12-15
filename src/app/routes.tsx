import { createBrowserRouter } from "react-router";
import { ConstructionPage } from "../App";
import { FoodstuffPage } from "../pages/FoodstuffPage";
import { ManpowerPage } from "../pages/ManpowerPage";

export const router = createBrowserRouter([
  { path: "/", Component: ConstructionPage },
  { path: "/foodstuff", Component: FoodstuffPage },
  { path: "/manpower", Component: ManpowerPage },
  { path: "*", Component: ConstructionPage },
]);
