import React, { useEffect, useState } from "react";
import MyButtonPrimary from "../../components/myButtonPrimary/MyButtonPrimary";
import {
  Checkbox,
  Col,
  Form,
  Modal,
  Row,
  Spin,
  Typography,
  Divider,
} from "antd";
import MyForm from "../../components/myForm/MyForm";
import InputFormText from "../../components/inputFormText/InputFormText";
import { useForm } from "antd/es/form/Form";
import { useTranslation } from "react-i18next";
import { useMessage } from "../../utils/UtilMessage";
import RoleActions from "../../actions/RoleActions";

const CreateRoleModal = (props) => {
  const { onSuccess, editObject, setEditObject } = props;
  const { showSuccess, showError } = useMessage();
  const { t } = useTranslation();
  const [form] = useForm();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [permissions, setPermissions] = useState([]);

  useEffect(() => {
    if (open || editObject) {
      fetchPermissions();
    }
  }, [open, editObject]);

  const fetchPermissions = async () => {
    setLoading(true);
    try {
      const result = await RoleActions.listPermissions();
      console.log("Permissions list result:", result);
      if (result.success && result.data) {
        setPermissions(result.data);
      } else {
        showError(result.message || "Failed to fetch permissions", "error");
      }
    } catch (error) {
      showError("Failed to fetch permissions", "error");
    } finally {
      setLoading(false);
    }
  };

  const onCancel = () => {
    form.resetFields();
    setOpen(false);
    setEditObject(null);
  };

  const onFinish = async (values) => {
    console.log("Form values:", values);

    setSaving(true);
    try {
      // Convert permissions from form values to Record<string, boolean>
      const permissionsMap = {};
      if (values.permissions && Array.isArray(values.permissions)) {
        values.permissions.forEach((permission) => {
          permissionsMap[permission] = true;
        });
      }

      const payload = {
        name: values.name,
        permissions:
          Object.keys(permissionsMap).length > 0 ? permissionsMap : null,
      };

      let result;
      if (editObject) {
        result = await RoleActions.update(payload, editObject.id);
      } else {
        result = await RoleActions.create(payload);
      }

      if (result.success) {
        showSuccess(t("common.messages.success"));
        onSuccess && onSuccess();
        onCancel();
      } else {
        showError(t("common.messages.error"));
      }
    } catch (error) {
      showError(t("common.messages.error"));
    } finally {
      setSaving(false);
    }
  };

  // Group permissions by module for better organization
  const groupedPermissions = permissions.reduce((acc, perm) => {
    const [module] = perm.permission.split(".");
    if (!acc[module]) {
      acc[module] = [];
    }
    acc[module].push(perm);
    return acc;
  }, {});

  useEffect(() => {
    if (editObject && permissions.length > 0) {
      // Only set permissions that exist in the available permissions list
      const availablePermissionKeys = permissions.map((p) => p.permission);
      const rolePermissions = editObject.permissions
        ? Object.keys(editObject.permissions).filter(
            (key) =>
              editObject.permissions[key] === true &&
              availablePermissionKeys.includes(key),
          )
        : [];

      form.setFieldsValue({
        name: editObject.name,
        permissions: rolePermissions,
      });
      if (!open) {
        setOpen(true);
      }
    } else if (!editObject && !open) {
      // Reset form when not editing and modal is closed
      form.resetFields();
    }
  }, [editObject, permissions, open, form]);

  return (
    <>
      <MyButtonPrimary
        
        hidden={
          !RoleActions.getIfUserHavePermission(
            RoleActions.PERMISSIONS.ROLE.CREATE,
          )
        }
        size={"large"}
        onClick={() => setOpen(true)}
      >
        {t("roles.addNewRole")}
      </MyButtonPrimary>

      <Modal
        footer={false}
        title={editObject ? t("roles.editRole") : t("roles.addNewRole")}
        onCancel={() => onCancel()}
        open={open || editObject}
        width={600}
      >
        <MyForm form={form} onFinish={onFinish}>
          <Spin spinning={loading || saving}>
            <Row gutter={[5, 5]}>
              <InputFormText
                span={24}
                name="name"
                label={t("roles.name")}
                required={true}
                placeholder={t("roles.name")}
              />
            </Row>

            <Form.Item name="permissions" label={t("roles.selectPermissions")}>
              <Checkbox.Group style={{ width: "100%" }}>
                {Object.keys(groupedPermissions).length > 0 ? (
                  <Row gutter={[16, 8]}>
                    {Object.entries(groupedPermissions).map(
                      ([module, perms]) => (
                        <Col span={24} key={module}>
                          <Typography.Text
                            strong
                            style={{
                              display: "block",
                              marginBottom: "8px",
                              textTransform: "capitalize",
                            }}
                          >
                            {module}
                          </Typography.Text>
                          {perms.map((perm) => (
                            <Col
                              span={12}
                              key={perm.permission}
                              style={{ marginBottom: "4px" }}
                            >
                              <Checkbox value={perm.permission}>
                                {t(`permissions.${perm.permission}`)}
                              </Checkbox>
                            </Col>
                          ))}
                        </Col>
                      ),
                    )}
                  </Row>
                ) : (
                  <Typography.Text type="secondary">
                    {t("roles.noPermissions")}
                  </Typography.Text>
                )}
              </Checkbox.Group>
            </Form.Item>
          </Spin>
          <MyButtonPrimary
            saving={saving}
            htmlType="submit"
            style={{ marginTop: "20px" }}
          >
            {editObject ? t("common.edit") : t("common.add")}
          </MyButtonPrimary>
        </MyForm>
      </Modal>
    </>
  );
};

export default CreateRoleModal;
