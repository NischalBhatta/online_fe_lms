import { useSelector } from "react-redux";
import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { SideBar } from "./SideBar";
import { AuthRoute } from "../auth/AuthRoute";

export const UserLayout = () => {
  //logged-in user from Redux (loaded by autoLogin); "" while it is still loading
  const { user } = useSelector((state) => state.userInfo);
  const fullName = `${user?.fName ?? ""} ${user?.lName ?? ""}`.trim();

  return (
    <AuthRoute>
      {/* navbar */}
      <Header />
      {/* Body */}
      <Container fluid>
        <Row>
          <Col md={3} xl={2} className="bg-dark text-white">
            <div className="p-3">
              <div>Welcome Back</div>

              <h4>{fullName}</h4>
              <hr />
              <SideBar />
            </div>
          </Col>
          <Col md={9} xl={10}>
            {" "}
            <main className="main">
              <Outlet />
            </main>
          </Col>
        </Row>
      </Container>

      {/* Footer */}
      <Footer />
    </AuthRoute>
  );
};
