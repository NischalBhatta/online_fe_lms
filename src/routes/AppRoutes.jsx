import {
  HomePage,
  DashboardPage,
  ForgetPassword,
  SignInPage,
  SignUpPage,
  BookDetailsPage,
  Books,
  ReviewPage,
  UserPage,
  UserProfile,
  EditBookPage,
  NewBookPage,
  BorrowPage,
  VerifyUser,
} from "../pages";

import { Routes, Route } from "react-router-dom";
import { DefaultLayout } from "@components/layout/DefaultLayout";
import { UserLayout } from "@components/layout/UserLayout";
import { AdminRoute } from "@components/auth/AdminRoute";

const AppRoutes = () => {
  return (
    <>
      <Routes>
        {/* public pages */}
        <Route path="/" element={<DefaultLayout />}>
          <Route index element={<HomePage />} />
          <Route path="signup" element={<SignUpPage />} />
          <Route path="activate-user" element={<VerifyUser />} />
          <Route path="login" element={<SignInPage />} />
          <Route path="forget-password" element={<ForgetPassword />} />
          {/* :_id is read by BookDetailsPage with useParams() */}
          <Route path="book/:_id" element={<BookDetailsPage />} />
        </Route>

        {/* private pages */}
        <Route path="/user" element={<UserLayout />}>
          <Route index element={<DashboardPage />} />
          {/* admin only */}
          <Route
            path="books"
            element={
              <AdminRoute>
                <Books />
              </AdminRoute>
            }
          />
          <Route
            path="new-book"
            element={
              <AdminRoute>
                <NewBookPage />
              </AdminRoute>
            }
          />
          <Route
            path="edit-book/:_id"
            element={
              <AdminRoute>
                <EditBookPage />
              </AdminRoute>
            }
          />
          <Route
            path="review"
            element={
              <AdminRoute>
                <ReviewPage />
              </AdminRoute>
            }
          />
          <Route path="all" element={<UserPage />} />
          <Route path="user-profile" element={<UserProfile />} />
          <Route path="borrow-history" element={<BorrowPage />} />
        </Route>
      </Routes>
    </>
  );
};

export default AppRoutes;
