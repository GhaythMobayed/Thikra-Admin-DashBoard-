import {
  Button,
  Card,
  Col,
  Pagination,
  Popconfirm,
  Row,
  Spin,
  Tooltip,
  Typography,
} from "antd";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import UserActions from "../../actions/UserActions";
import MyAvatar from "../../components/myAvatar/MyAvatar";
import { getImageUrl } from "../../utils";
import { useMessage } from "../../utils/UtilMessage";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import "./Admins.scss";
// import pizza from '../../assets/pizza.jpg'
import CreateAdminModal from "./CreateAdminModal";
import RoleActions from "../../actions/RoleActions";
import TableButton from "../../components/tableButton/TableButton";
const Admins = () => {
  const { showSuccess, showError } = useMessage();
  const { Title, Text } = Typography;
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [adminsList, setAdminsList] = useState(null);
  const [editObject, setEditObject] = useState(null);
  const [total, setTotal] = useState(0);
  const getList = async (values) => {
    setLoading(true);
    const params = {
      page: page,
      size: size,
      total: total,
      ...values,
    };
    const result = await UserActions.list(params);
    if (result.success) {
      setAdminsList(result.data);
      setTotal(result.meta.total);
    }
    else{
        showError(t("common.messages.error"));
    }
    setLoading(false);
  };
  const deleteAdmin = async (id) => {
    const result = await UserActions.delete(id);
    if (result.success) {
      showSuccess(t("admins.deleteSuccess"));
      getList();
    } else {
      showError(result.message, "error");
    }
  };
  let fetch = true;
  useEffect(() => {
    if (fetch) {
      getList();
    }

    return () => {
      fetch = false;
    };
  }, []);

  return (
    <div className="d-flex flex-column gap-2">
      <Row justify={"space-between"}>
        <Title level={4}>{t("admins.adminsList")}</Title>
        <CreateAdminModal
          editObject={editObject}
          setEditObject={setEditObject}
          onSuccess={() => getList()}
        />
      </Row>
      <div className="admins-list">
        <Spin spinning={loading}>
          <Row gutter={[10, 10]}>
            {adminsList?.length > 0 &&
              adminsList.map((item, index) => {
                return (
                  <Col
                    key={index}
                    xxl={4}
                    xl={6}
                    lg={8}
                    md={12}
                    sm={12}
                    xs={24}
                  >
                    <Card
                      actions={[
                        <Tooltip title={t("admins.deleteAdmin")}>
                          <Popconfirm
                            title={t("admins.deleteConfirm")}
                            onConfirm={() => {
                              deleteAdmin(item.id);
                            }}
                            okText={t("common.yes")}
                            cancelText={t("common.no")}
                          >
                            <TableButton
                              type="text"
                              icon={<DeleteOutlined />}
                              shape="square"
                              iconColor="var(--danger--content)"
                              backgroundColor="var(--danger--surface)"
                              disabled={!RoleActions.getIfUserHavePermission(RoleActions.PERMISSIONS.ADMIN.DELETE)}
                            />
                          </Popconfirm>
                        </Tooltip>,
                        <Tooltip title={t("admins.editAdmin")}>
                          
                            <TableButton
                              title={t("admins.editAdmin")}
                              shape="square"
                              iconColor="var(--blue--content)"
                              backgroundColor="var(--blue--surface)"
                              type="text"
                              icon={<EditOutlined />}
                              disabled={
                                !RoleActions.getIfUserHavePermission(
                                  RoleActions.PERMISSIONS.ADMIN.UPDATE,
                                )
                              }
                              onClick={() => {
                                setEditObject(item);
                              }}
                            />
                           
                        </Tooltip>,
                      ]}
                    >
                      <Card.Meta
                        description={
                          <div className="admin-card">
                            <div className="d-flex justify-content-center">
                              <MyAvatar
                                size={100}
                                className="edit-profile-avatar"
                                customBackgroundColor={"var(--elevated--secondary)"}
                                userName={item.name}
                                src={
                                  item?.icon || null
                                }
                              />
                            </div>
                            <div className="admin-card-details">
                              <Text
                                ellipsis={{
                                  rows: 1,
                                  tooltip: item.name,
                                }}
                              >
                                {t("admins.name")}:{" "}
                                <Text type="secondary">{item.name}</Text>
                              </Text>
                              <Text
                                ellipsis={{
                                  rows: 1,
                                  tooltip: item.username,
                                }}
                              >
                                {t("admins.userName")}:{" "}
                                <Text type="secondary">{item.username}</Text>
                              </Text>
                              <Text
                                ellipsis={{
                                  rows: 1,
                                  tooltip: item.email,
                                }}
                              >
                                {t("admins.email")}:{" "}
                                <Text type="secondary">{item.email}</Text>
                              </Text>
                            </div>
                          </div>
                        }
                      />
                    </Card>
                  </Col>
                );
              })}
          </Row>
          <Row justify="center" style={{ marginTop: 20 }}>
            <Pagination
              hideOnSinglePage
              current={page}
              pageSize={size}
              total={total}
              showSizeChanger
              onChange={(newPage, newSize) => {
                setPage(newPage);
                setSize(newSize);
              }}
            />
          </Row>
        </Spin>
      </div>
    </div>
  );
};

export default Admins;
