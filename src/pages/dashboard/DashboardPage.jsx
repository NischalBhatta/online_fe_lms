import { useSelector } from "react-redux";
import AdminDashboard from "@components/dashboard/AdminDashboard";
import MemberDashboard from "@components/dashboard/MemberDashboard";

///user: admins get the library overview, members get their own summary.
//(The admin pages' data is also protected by the backend: members get 403.)
const DashboardPage = () => {
  const { user } = useSelector((state) => state.userInfo);

  return user?.role === "admin" ? <AdminDashboard /> : <MemberDashboard />;
};

export default DashboardPage;
