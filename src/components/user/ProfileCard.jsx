import { Badge, Card } from "react-bootstrap";
import { formatDate } from "@services/utils/date";

//Presentational: the logged-in user's details (user comes from GET /users/profile,
//which already strips the password and refresh token)
const ProfileCard = ({ user = {} }) => {
  const fullName = `${user.fName ?? ""} ${user.lName ?? ""}`.trim();
  const initials = `${user.fName?.[0] ?? ""}${user.lName?.[0] ?? ""}`.toUpperCase();
  const isAdmin = user.role === "admin";

  return (
    <Card className="mb-4">
      <Card.Body className="d-flex flex-wrap align-items-center gap-3">
        <div
          className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold fs-4 flex-shrink-0"
          style={{ width: 64, height: 64 }}
          aria-hidden="true"
        >
          {initials || "?"}
        </div>

        <div className="flex-grow-1">
          <div className="d-flex align-items-center gap-2">
            <h4 className="m-0">{fullName}</h4>
            <Badge bg={isAdmin ? "dark" : "info"}>
              {isAdmin ? "Admin" : "Member"}
            </Badge>
          </div>
          <div className="text-muted small mt-1 d-flex flex-wrap column-gap-3">
            <span>{user.email}</span>
            {user.phone && <span>{user.phone}</span>}
            {user.createdAt && (
              <span>Member since {formatDate(user.createdAt)}</span>
            )}
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProfileCard;
