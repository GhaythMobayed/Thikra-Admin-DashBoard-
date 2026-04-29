import { Header } from "antd/es/layout/layout";
import { Avatar, Button, Col, Row, Space } from "antd";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import "../MainLayout.scss";
import LanguageSwitcher from '../../../components/languageSwitcher/LanguageSwitcher'
import UserActions from "../../../actions/UserActions";
import { CiUser } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useUser } from "../../../redux/ApiStorage";
import useMessage from "antd/es/message/useMessage";

const NavBar = ({ collapsed, toggleCollapsed, isMobile }) => {
  const { t } = useTranslation();
  const navigate = useNavigate(); 
   const { showError } = useMessage();
  const [user] = useUser();
  const handleProfileClick = () => {
    navigate("/update-profile");
  };
  const handleLogoutClick = async () => {
    const result =await UserActions.logout();
    if(result?.success){
      navigate("/login");
    }
    else{
      showError(t("common.messages.error"))
      console.log("Logout failed:", result?.error)
    }
  };


  return (
    <Header style={{ display: "flex" }}>
      <Row align="middle" justify="space-between" style={{ width: "100%" }}>
        {/* Left: single button */}
        <Col>
          {isMobile ? (
            <Button onClick={() => toggleCollapsed()} className="drawer-button">
              {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            </Button>
          ) : (
            <div></div>
          )}
        </Col>

        {/* Right: two buttons together with small space */}
        <Col>
          <Space size="middle">
          <LanguageSwitcher />
            {/* Logout button */}
            <Button
              onClick={() => handleLogoutClick()}
              className="header-logout-button"
              icon={<LogoutOutlined />}
            />
            {/* Profile button */}
            <Avatar
              className="header-profile-button"
              size={40}
              src={user?.icon ? getImageUrl(user.icon) : undefined}
              icon={<CiUser size={20} />}
              onClick={handleProfileClick}
            />
          </Space>
        </Col>
      </Row>
    </Header>
  );
};

export default NavBar;
