import Stack from "react-bootstrap/Stack";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

//Hiding links is for user experience only: admin routes are also guarded by
//AdminRoute (frontend) and adminAuthMiddleware (backend, 403).
const adminLinks = [
  { to: "/user", label: "Dashboard", end: true },
  { to: "/user/books", label: "Books" },
  { to: "/user/review", label: "Reviews" },
];

const accountLinks = [
  { to: "/user/borrow-history", label: "Borrow History" },
  { to: "/user/user-profile", label: "User Profile" },
];

//NavLink adds "active" to the current page's link; `end` stops /user matching every /user/* page
const LinkGroup = ({ title, links }) => (
  <div className="mb-3">
    <div className="text-uppercase small text-secondary mb-1">{title}</div>
    {links.map(({ to, label, end }) => (
      <NavLink key={to} to={to} end={end} className="nav-link">
        {label}
      </NavLink>
    ))}
  </div>
);

export const SideBar = () => {
  const { user } = useSelector((state) => state.userInfo);
  const isAdmin = user?.role === "admin";

  return (
    <Stack gap={3}>
      <nav className="p-2 sidebar" aria-label="Account navigation">
        {isAdmin && <LinkGroup title="Admin" links={adminLinks} />}
        <LinkGroup
          title="My account"
          links={
            isAdmin
              ? accountLinks
              : [{ to: "/user", label: "Dashboard", end: true }, ...accountLinks]
          }
        />
      </nav>
    </Stack>
  );
};
