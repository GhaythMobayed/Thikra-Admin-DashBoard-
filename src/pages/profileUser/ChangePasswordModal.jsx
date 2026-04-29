import { Button, Modal, Spin } from "antd";
import React, { useState } from "react";
import MyButtonPrimary from "../../components/myButtonPrimary/MyButtonPrimary";
import { useForm } from "antd/es/form/Form";
import MyForm from "../../components/myForm/MyForm";
import InputFormPassword from "../../components/inputFormPassword/InputFormPassword";
import UserActions from "../../actions/UserActions";
import { useMessage } from "../../utils/UtilMessage";
import { useUser } from "../../redux/ApiStorage";
import { useTranslation } from "react-i18next";
const ChangePasswordModal = () => {
  const { t } = useTranslation();
  const { showSuccess, showError } = useMessage();
  const user = useUser();
  console.log(user);
  const [form] = useForm();
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const onFinish = async (values) => {
    setSaving(true);
    const result = await UserActions.changePassword(values);
    if (result.success) {
      showSuccess(t("profile.passwordUpdateSuccess"));
      setOpen(false);
    } else {
      showError(result.message, "error");
    }
    setSaving(false);
  };
  return (
    <>
      <Button
        type="primary"
        htmlType="button"
        onClick={() => {
          setOpen(true);
        }}
      >
        {t("profile.changePassword")}
      </Button>
      <Modal
        open={open}
        footer={false}
        onCancel={() => {
          setOpen(false);
        }}
      >
        <Spin spinning={saving}>
          <MyForm form={form} onFinish={onFinish}>
            <InputFormPassword
              minLength={8}
              name="currentPassword"
              label={t("profile.currentPassword")}
              placeholder={t("profile.currentPassword")}
              required
              />
            <InputFormPassword
              minLength={8}
              name="newPassword"
              label={t("profile.newPassword")}
              placeholder={t("profile.newPassword")}
              required
            />
            <MyButtonPrimary saving={saving} htmlType="submit" block>
              {t("profile.save")}
            </MyButtonPrimary>
          </MyForm>
        </Spin>
      </Modal>
    </>
  );
};

export default ChangePasswordModal;
