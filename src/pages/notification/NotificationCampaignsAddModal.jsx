import { DatePicker, Form, Modal, Spin, Select } from "antd";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useForm } from "antd/es/form/Form";

import MyButtonPrimary from "../../components/myButtonPrimary/MyButtonPrimary";
import MyForm from "../../components/myForm/MyForm";
import InputFormNumber from "../../components/inputFormNumber/InputFormNumber";
import InputFormText from "../../components/inputFormText/InputFormText";
import InputFormTextArea from "../../components/inputFormTextArea/InputFormTextArea";
import NotificationActions from "../../actions/NotificationCampaignsActions";
import { useMessage } from "../../utils/UtilMessage";
import RoleActions from "../../actions/RoleActions";

const NotificationCampaignsAddModal = ({ onSuccess }) => {
  const [form] = useForm();
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const { t } = useTranslation();
  const { showSuccess, showError } = useMessage();

  const onCancel = () => {
    form.resetFields();
    setOpen(false);
  };

  const onFinish = async (values) => {
    setSaving(true);

    const payload = {
      title: values.title,
      body: values.body,
      data: {},
      targetingType: values.targetingType,
      targetingCriteria: {
        city: values.city || null,
        inactiveDays: values.inactiveDays || null,
        latitude: 0,
        longitude: 0,
        radius: 0,
        dietaryPreferenceIds: [],
      },
      scheduledAt: values.scheduledAt ? values.scheduledAt.toISOString() : null,
    };

    console.log("Received values:", payload);
    const result = await NotificationActions.create(payload);

    if (result?.success) {
      showSuccess(t("common.messages.success"));
      onSuccess && onSuccess();
      onCancel();
    } else {
      showError(t("common.messages.error"));
      console.log("error in creating notification campaign ", result.message);
    }

    setSaving(false);
  };

  return (
    <>
      <MyButtonPrimary hidden={ !RoleActions.getIfUserHavePermission(RoleActions.PERMISSIONS.NOTIFICATION_CAMPAIGN.CREATE)} size="middle" onClick={() => setOpen(true)}>
        {t("notificationCampaigns.addModal.addButton")}
      </MyButtonPrimary>

      <Modal
        footer={false}
        title={t("notificationCampaigns.addModal.modalTitle")}
        onCancel={onCancel}
        open={open}
        destroyOnClose
      >
        <MyForm form={form} onFinish={onFinish} layout="vertical">
          <Spin spinning={saving}>
            <InputFormText
              maxLength={255}
              minLength={3}
              span={24}
              name="title"
              label={t("notificationCampaigns.fields.title")}
              required
              placeholder={t("notificationCampaigns.placeholders.title")}
            />

            <InputFormTextArea
              maxLength={500}
              minLength={3}
              span={24}
              name="body"
              label={t("notificationCampaigns.fields.body")}
              required
              placeholder={t("notificationCampaigns.placeholders.body")}
            />

            <Form.Item
              label={t("notificationCampaigns.fields.targetingType")}
              name="targetingType"
              initialValue="all_users"
              rules={[{ required: true }]}
            >
              <Select>
                <Select.Option value="all_users">
                  {t("notificationCampaigns.targetingTypes.all_users")}
                </Select.Option>
                <Select.Option value="targeted">
                  {t("notificationCampaigns.targetingTypes.targeted")}
                </Select.Option>
              </Select>
            </Form.Item>

            <InputFormText
              span={24}
              name="city"
              label={t("notificationCampaigns.fields.city")}
              placeholder={t("notificationCampaigns.placeholders.city")}
            />

            <InputFormNumber
              span={24}
              name="latitude"
              label={t("notificationCampaigns.fields.latitude")}
              placeholder={t("notificationCampaigns.placeholders.latitude")}
            />

            <InputFormNumber
              span={24}
              name="longitude"
              label={t("notificationCampaigns.fields.longitude")}
              placeholder={t("notificationCampaigns.placeholders.longitude")}
            />

            <InputFormNumber
              span={24}
              name="radius"
              label={t("notificationCampaigns.fields.radius")}
              placeholder={t("notificationCampaigns.placeholders.radius")}
            />

            <Form.Item
              label={t("notificationCampaigns.fields.dietaryPreferences")}
              name="dietaryPreferenceIds"
            >
              <Select
                mode="multiple"
                placeholder={t(
                  "notificationCampaigns.placeholders.dietaryPreferences",
                )}
                allowClear
              >
                <Select.Option value="client">
                  {t("notificationCampaigns.dietaryPreferencesValues.client")}
                </Select.Option>
                <Select.Option value="admin">
                  {t("notificationCampaigns.dietaryPreferencesValues.admin")}
                </Select.Option>
              </Select>
            </Form.Item>

            <InputFormNumber
              span={24}
              name="inactiveDays"
              label={t("notificationCampaigns.fields.inactiveDays")}
              placeholder={t("notificationCampaigns.placeholders.inactiveDays")}
            />

            <Form.Item
              label={t("notificationCampaigns.fields.scheduledAt")}
              name="scheduledAt"
            >
              <DatePicker style={{ width: "100%" }} />
            </Form.Item>
          </Spin>

          <MyButtonPrimary
            saving={saving}
            htmlType="submit"
            style={{ width: "100%" }}
          >
            {t("modals.create")}
          </MyButtonPrimary>
        </MyForm>
      </Modal>
    </>
  );
};

export default NotificationCampaignsAddModal;
