import React, { useEffect, useState } from "react";
import MyButtonPrimary from "../../components/myButtonPrimary/MyButtonPrimary";
import { Avatar, Form, Modal, Row, Spin, Typography } from "antd";
import MyForm from "../../components/myForm/MyForm";
import InputFormText from "../../components/inputFormText/InputFormText";
import { getImageUrl } from "../../utils";
import UploadPictureButton from "../../components/uploadPictureButton/UploadPictureButton";
import { useForm, useWatch } from "antd/es/form/Form";
import { useTranslation } from "react-i18next";
import { useMessage } from "../../utils/UtilMessage";
import "../profileUser/Profile.scss";
import UserActions from "../../actions/UserActions";
import InputFormEmail from "../../components/inputFormEmail/InputFormEmail";
import InputFormPassword from "../../components/inputFormPassword/InputFormPassword";
import { AiOutlineUser } from "react-icons/ai";
import SelectRole from "../../components/selects/selectRole/SelectRole";
import RoleActions from "../../actions/RoleActions";
import MyAvatar from "../../components/myAvatar/MyAvatar";
const CreateAdminModal = (props) => {
  const { onSuccess, editObject, setEditObject } = props;
  const { showSuccess, showError } = useMessage();
  const { t } = useTranslation();
  const [form] = useForm();
  const [open, setOpen] = useState(false);
  const icon = useWatch("icon", form);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const onCancel = () => {
    form.resetFields();
    setOpen(false);
    setEditObject && setEditObject(null);
  };

  const onFinish = async (values) => {
    setSaving(true);
    let result;
    if (editObject) {
      result = await UserActions.updateAdmin(values, editObject.id);
    } else {
      result = await UserActions.createUser(values);
    }

    if (result.success) {
      showSuccess(t("common.messages.success"));
      onSuccess && onSuccess();
      onCancel();
    } else {
      showSuccess(t("common.messages.success"));
    }
    setSaving(false);
  };

  useEffect(() => {
    if (editObject) {
      form.setFieldsValue(editObject);
    }
  }, [editObject]);
  return (
    <>
      <MyButtonPrimary
        hidden={
          !RoleActions.getIfUserHavePermission(
            RoleActions.PERMISSIONS.ADMIN.CREATE,
          )
        }
        onClick={() => setOpen(true)}
      >
        {t("admins.addNewAdmin")}
      </MyButtonPrimary>
      <Modal
        footer={false}
        title={editObject ? t("admins.editAdmin") : t("admins.addNewAdmin")}
        onCancel={() => onCancel()}
        open={open || editObject}
      >
        <MyForm form={form} onFinish={onFinish}>
          <Spin spinning={loading}>
            <Form.Item name="icon" hidden={true} />
            <div className="upload-profile-picture">
              <Row style={{ width: "100%" }} justify={"center"}>
                <div className="avatar-container">
                  <MyAvatar
                    size={100}
                    className="edit-profile-avatar"
                    customBackgroundColor={"var(--elevated--secondary)"}
                    userName={editObject?.name}
                    src={editObject?.icon }
                  />
                  <UploadPictureButton
                    profilePicture={true}
                    onUpload={(urlOrId) => {
                      form.setFieldValue("icon", urlOrId);
                    }}
                  />
                </div>
              </Row>
              <Typography.Title level={5}>
                {t("profile.addPicture")}
              </Typography.Title>
            </div>

            <Row gutter={[5, 5]}>
              <InputFormText
                xs={24}
                sm={12}
                name="name"
                label={t("admins.name")}
                required={true}
                placeholder={t("admins.name")}
              />
              <InputFormEmail
                xs={24}
                sm={12}
                name="email"
                label={t("admins.email")}
                required={true}
                placeholder={t("admins.email")}
              />
              <InputFormText
                xs={24}
                sm={12}
                name="username"
                label={t("admins.userName")}
                required={true}
                placeholder={t("admins.userName")}
              />
              {!editObject && (
                <InputFormPassword
                  xs={24}
                  sm={12}
                  name="password"
                  label={t("admins.password")}
                  required={true}
                  placeholder={t("admins.password")}
                />
              )}
              <SelectRole
                xs={24}
                sm={12}
                name="adminRoleId"
                label={t("admins.role")}
                required={false}
                placeholder={t("admins.role")}
              />
            </Row>
          </Spin>
          <MyButtonPrimary saving={saving} htmlType="submit" >
            {editObject ? t("common.edit") : t("common.add")}
          </MyButtonPrimary>
        </MyForm>
      </Modal>
    </>
  );
};

export default CreateAdminModal;
