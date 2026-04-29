import {
  Button,
  Card,
  Col,
  Pagination,
  Row,
  Spin,
  Switch,
  Tooltip,
  Typography,
} from "antd";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useMessage } from "../../utils/UtilMessage";
import CreateRoleModal from "./CreateRoleModal";
import RoleActions from "../../actions/RoleActions";
import { EditOutlined } from "@ant-design/icons";
import TableButton from "../../components/tableButton/TableButton";

const Roles = () => {
  const { showSuccess, showError } = useMessage();
  const { Title, Text } = Typography;
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [rolesList, setRolesList] = useState(null);
  const [total, setTotal] = useState(0);
  const [editObject, setEditObject] = useState(null);
  const getList = async () => {
    setLoading(true);
    const params = {
      page: page,
      size: size,
    };
    const result = await RoleActions.list(params);
    console.log("Roles list result:", result);
    if (result.success) {
      setRolesList(result.data);
      setTotal(result.meta?.total || 0);
    } else {
      showError(result.message || "Failed to fetch roles", "error");
    }
    setLoading(false);
  };

  const changeStatus = async (id, checked) => {
    const status = checked ? "active" : "inactive";
    const result = await RoleActions.changeStatus({ status }, id);
    if (result.success) {
      showSuccess(t("common.messages.success"));
      getList();
    } else {
      showError(t("common.messages.error"));
      console.log(result.message || "Failed to update role status", "error");
      console.log("Result:", result);
    }
  };

  useEffect(() => {
    getList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, size]);

  return (
    <div className="d-flex flex-column gap-2">
      <Row justify={"space-between"}>
        <Title level={4}>{t("roles.rolesList") || "Roles"}</Title>
        <CreateRoleModal
          onSuccess={() => getList()}
          editObject={editObject}
          setEditObject={setEditObject}
        />
      </Row>
      <div className="admins-list">
        <Spin spinning={loading}>
          <Row gutter={[10, 10]}>
            {rolesList?.length > 0 &&
              rolesList.map((item, index) => {
                return (
                  <Col
                    key={item.id || index}
                    xxl={6}
                    xl={6}
                    lg={8}
                    md={12}
                    sm={24}
                    xs={24}
                  >
                    <Card
                      actions={[
                        <Tooltip
                          title={
                            item.status === "active"
                              ? t("roles.deactivate") || "Deactivate"
                              : t("roles.activate") || "Activate"
                          }
                        >
                          <Switch
                            
                            checked={item.status === "active"}
                            disabled={
                              !RoleActions.getIfUserHavePermission(
                                RoleActions.PERMISSIONS.ROLE.CHANGE_STATUS,
                              )
                            }
                            onChange={(checked) => {
                              changeStatus(item.id, checked);
                            }}
                          />
                        </Tooltip>,
                        <Tooltip title={t("roles.editRole")}>
                          <TableButton
                          shape="square"
                          backgroundColor="var(--blue--surface)"
                          iconColor="var(--blue--content)"
                          icon={<EditOutlined />}
                            onClick={() => {
                              setEditObject(item);
                            }}
                            disabled={
                              !RoleActions.getIfUserHavePermission(
                                RoleActions.PERMISSIONS.ROLE.UPDATE,
                              )
                            }
                           
                          />
                        </Tooltip>,
                      ]}
                    >
                      <Card.Meta
                        title={
                          <Text
                            strong
                            ellipsis={{
                              rows: 1,
                              tooltip: item.name,
                            }}
                          >
                            {item.name}
                          </Text>
                        }
                        description={
                          <div style={{ marginTop: "8px" }}>
                            <Text type="secondary" style={{ fontSize: "12px" }}>
                              {t("roles.status") || "Status"}:{" "}
                              <Text
                                type={
                                  item.status === "active"
                                    ? "success"
                                    : "secondary"
                                }
                              >
                                {item.status === "active"
                                  ? t("roles.active") || "Active"
                                  : t("roles.inactive") || "Inactive"}
                              </Text>
                            </Text>
                          </div>
                        }
                      />
                    </Card>
                  </Col>
                );
              })}
            {!loading && rolesList?.length === 0 && (
              <Col span={24}>
                <Text
                  type="secondary"
                  style={{
                    textAlign: "center",
                    display: "block",
                    padding: "20px",
                  }}
                >
                  {t("roles.noRoles") || "No roles found"}
                </Text>
              </Col>
            )}
          </Row>
          {total > 0 && (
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
          )}
        </Spin>
      </div>
    </div>
  );
};

export default Roles;
