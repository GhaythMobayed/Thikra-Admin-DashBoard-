import { Menu, Col } from "antd";
import Sider from "antd/es/layout/Sider";
import { useNavigate, useLocation } from "react-router-dom";
import { MdDashboard } from "react-icons/md";
import { FaQuestionCircle, FaUser, FaUserShield } from "react-icons/fa";
import { BsCalendar2EventFill } from "react-icons/bs";
import { IoLanguage, IoNotifications } from "react-icons/io5";
import { AiFillDashboard } from "react-icons/ai";
import { FiPrinter } from "react-icons/fi";
import { FaTicket, FaUsersGear } from "react-icons/fa6";
import { FaMoneyCheckDollar } from "react-icons/fa6";
import "../MainLayout.scss";
import RoleActions from "../../../actions/RoleActions"; // ✅ added
import { useTranslation } from "react-i18next";

const SideBar = ({ collapsed }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const pathKeyMap = {
    "/dashboard": "Dashboard",
    "/user-analytics": "User Analytics",
    "/events": "Events",
    "/event-media-print-requests": "Event Media Print Requests",
    "/notification": "Notification",
    "/faq": "FAQ",
    "/tickets": "Tickets",
    "/interests": "Interests",
    "/price-package": "PricePackage",
    "/withdraw-requests": "Withdraw Requests",
    "/payments": "Payments",
    "/admins": "Admins",
    "/roles": "Roles",
  };

  const selectedKey = pathKeyMap[location.pathname] ?? "Dashboard";

  const items = [
    {
      key: "Dashboard",
      label: t("sidebar.dashboard"),
      icon: <AiFillDashboard />,
      onClick: () => navigate("/dashboard"),
    },
    // {
    //   key: "User Analytics",
    //   label: t("sidebar.dashboard"),
    //   icon: <FaUser />,
    //   onClick: () => navigate("/user-analytics"),
    // },
    {
      key: "Events",
      label: t("sidebar.events"),
      icon: <BsCalendar2EventFill />,
      onClick: () => navigate("/events"),
      hidden: !RoleActions.getIfUserHavePermission(
        RoleActions.PERMISSIONS.EVENT.LIST,
      ),
    },
    {
      key: "Event Media Print Requests",
      label: t("sidebar.event-media-print-requests"),
      icon: <FiPrinter />,
      onClick: () => navigate("/event-media-print-requests"),
      hidden: !RoleActions.getIfUserHavePermission(
        RoleActions.PERMISSIONS.EVENT_MEDIA_PRINT_REQUEST.LIST,
      ),
    },
    {
      key: "Notification",
      label: t("sidebar.notification"),
      icon: <IoNotifications />,
      onClick: () => navigate("/notification"),
      hidden: !RoleActions.getIfUserHavePermission(
        RoleActions.PERMISSIONS.NOTIFICATION_CAMPAIGN.LIST,
      ),
    },
    {
      key: "FAQ",
      label: t("sidebar.faq"),
      icon: <FaQuestionCircle />,
      onClick: () => navigate("/faq"),
      hidden: !RoleActions.getIfUserHavePermission(
        RoleActions.PERMISSIONS.FAQ.LIST,
      ),
    },
    {
      key: "Tickets",
      label: t("sidebar.tickets"),
      icon: <FaTicket />,
      onClick: () => navigate("/tickets"),
      hidden: !RoleActions.getIfUserHavePermission(
        RoleActions.PERMISSIONS.TICKET.LIST,
      ),
    },
    {
      key: "Interests",
      label: t("sidebar.interests"),
      icon: <MdDashboard />,
      onClick: () => navigate("/interests"),
      hidden: !RoleActions.getIfUserHavePermission(
        RoleActions.PERMISSIONS.INTEREST.LIST,
      ),
    },
    {
      key: "PricePackage",
      label: t("sidebar.price-package"),
      icon: <MdDashboard />,
      onClick: () => navigate("/price-package"),
      hidden: !RoleActions.getIfUserHavePermission(
        RoleActions.PERMISSIONS.PRICE_PACKAGE.LIST,
      ),
    },
    {
      key: "Withdraw Requests",
      label: t("sidebar.withdraw-requests"),
      icon: <MdDashboard />,
      onClick: () => navigate("/withdraw-requests"),
      hidden: !RoleActions.getIfUserHavePermission(
        RoleActions.PERMISSIONS.WITHDRAW_REQUEST.LIST,
      ),
    },
    {
      key: "Payments",
      label: t("sidebar.payments"),
      icon: <FaMoneyCheckDollar />,
      onClick: () => navigate("/payments"),
      hidden: !RoleActions.getIfUserHavePermission(
        RoleActions.PERMISSIONS.PAYMENT.LIST,
      ),
    },
    {
      key: "Admins",
      label: t("sidebar.admins"),
      icon: <FaUsersGear />,
      onClick: () => navigate("/admins"),
      hidden: !RoleActions.getIfUserHavePermission(
        RoleActions.PERMISSIONS.ADMIN.LIST,
      ),
    },
    {
      key: "Roles",
      label: t("sidebar.roles"),
      icon: <FaUserShield />,
      onClick: () => navigate("/roles"),
      hidden: !RoleActions.getIfUserHavePermission(
        RoleActions.PERMISSIONS.ROLE.LIST,
      ),
    },
    {
      key: "languages",
      label: t("sidebar.languages"),
      onClick: () => {
        navigate("/languages");
      },
      icon: <IoLanguage size={20} />,
      // disabled: !RoleActions.getIfUserHavePermission(
      //   RoleActions.PERMISSIONS.LANGUAGE.LIST,
      // ),
    },
  ];

  return (
    <Sider
      collapsed={collapsed}
      width={240}
      collapsedWidth={80}
      className="main-sidebar"
    >
      <Col className="sidebar-content">
        <div className="logo-container">
          <div
            className="logo"
            style={{ fontSize: collapsed ? "1.5rem" : "2.5rem" }}
          >
            {t("title")}
          </div>
        </div>

        <div className="menu-wrapper">
          <Menu mode="inline" items={items} selectedKeys={[selectedKey]} />
        </div>
      </Col>
    </Sider>
  );
};

export default SideBar;
