import { Card, Col } from "react-bootstrap";

//One number in a stats row (used by BorrowStats and the admin dashboard).
//tone: bootstrap colour ("warning", "danger"...) to draw attention; action: optional link
const StatCard = ({ label, value, hint, tone, action }) => (
  <Col>
    <Card className={`h-100 text-center ${tone ? `border-${tone}` : ""}`}>
      <Card.Body>
        <div className="text-muted small text-uppercase">{label}</div>
        <div className={`display-6 fw-semibold ${tone ? `text-${tone}` : ""}`}>
          {value}
        </div>
        {hint && (
          <div className={`small ${tone ? `text-${tone}` : "text-muted"}`}>
            {hint}
          </div>
        )}
        {action && <div className="small mt-1">{action}</div>}
      </Card.Body>
    </Card>
  </Col>
);

export default StatCard;
