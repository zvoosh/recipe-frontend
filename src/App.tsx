import { Route, Routes } from "react-router-dom";
import { Layout } from "./components";
import { lazy } from "react";
import ScrollToTop from "./components/ScrollToTop";
import ProtectedRoute from "./components/ProtectedRoute";

const LoginPage = lazy(() => import("./pages/auth/LoginPage"));
const RegisterPage = lazy(() => import("./pages/auth/RegisterPage"));
const MyRecipePage = lazy(() => import("./pages/myRecipes/MyRecipePage"));
const RecipePage = lazy(() => import("./pages/myRecipes/RecipePage"));
const CreateNewRecipePage = lazy(
  () => import("./pages/createNewRecipe/CreateNewRecipePage"),
);
const SharedRecipePage = lazy(
  () => import("./pages/sharedRecipes/SharedRecipePage"),
);

function App() {
  return (
    <div className="w-screen h-screen">
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/my-recipe" element={<MyRecipePage />} />
          <Route path="/my-recipe/:id" element={<RecipePage />} />
          <Route path="/create-new-recipe" element={<CreateNewRecipePage />} />
          <Route path="/explore-recipes" element={<SharedRecipePage />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
