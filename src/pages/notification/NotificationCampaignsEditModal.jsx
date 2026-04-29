import { DatePicker, Form, Modal, Spin, Select } from "antd";
import { useEffect, useState } from "react";
import { useForm } from "antd/es/form/Form";
import { useTranslation } from "react-i18next";

import MyButtonPrimary from "../../components/myButtonPrimary/MyButtonPrimary";
import MyForm from "../../components/myForm/MyForm";
import InputFormText from "../../components/inputFormText/InputFormText";
import NotificationActions from "../../actions/NotificationCampaignsActions";

import UtilDate from "../../utils/UtilDate";
import useMessage from "antd/es/message/useMessage";
import dayjs from "dayjs";
import RoleActions from "../../actions/RoleActions";

const NotificationCampaignsEditModal = ({
  editObject,
  setEditObject,
  onSuccess,
  isEdit,
  setIsEdit,
}) => {
  const [form] = useForm();
  const [saving, setSaving] = useState(false);
  const { t } = useTranslation();
  const [showError] = useMessage();

  /* ===============================
     Prefill form when editObject changes
     =============================== */

  const getNotificationeDetails = async () => {
    setSaving(true);
    if (editObject && editObject.id) {
      const result = await NotificationActions.getDetails(editObject.id);
      if (result?.success) {
        console.log(result);
        form.setFieldsValue({
          title: result.data.title,
          body: result.data.body,
          status: result.data.status,
          scheduledAt: result.data.scheduledAt
            ? dayjs(result.data.scheduledAt)
            : null,
        });
      } else {
        showError(t("common.messages.error"));
        console.log("error in getNotificationEditModal  ", result.message);
      }
    }
    setSaving(false);
  };

  let isMount = true;
  useEffect(() => {
    if (isMount && editObject?.id && isEdit) {
      getNotificationeDetails();
    }

    return () => {
      isMount = false;
    };
  }, [editObject?.id, isEdit]);

  /* ===============================
     Close modal
     =============================== */
  const onCancel = () => {
    setEditObject(null);
    setIsEdit(false);
    form.resetFields();
  };

  /* ===============================
     Submit
     =============================== */
  const onFinish = async (values) => {
    setSaving(true);

    const params = {
      title: values.title,
      body: values.body,
      data: {}, // required by backend
      status: values.status,
      scheduledAt: values.scheduledAt ? values.scheduledAt.toISOString() : null,
    };

    const result = await NotificationActions.update(params, editObject.id);

    if (result?.success) {
      onSuccess && onSuccess();
      onCancel();
    }

    setSaving(false);
  };

  return (
    <Modal
      open={isEdit}
      title={t("notificationCampaigns.editModal.title")}
      footer={false}
      onCancel={onCancel}
    >
      <MyForm form={form} layout="vertical" onFinish={onFinish}>
        <Spin spinning={saving}>
          <InputFormText
            span={24}
            name={["title"]}
            label="Title"
            required
            placeholder="Notification title"
          />

          <InputFormText
            span={24}
            name={["body"]}
            label="Body"
            required
            placeholder="Notification message"
          />

          <Form.Item label="Status" name="status" rules={[{ required: true }]}>
            <Select>
              <Select.Option value="draft">Draft</Select.Option>
              <Select.Option value="scheduled">Scheduled</Select.Option>
              <Select.Option value="sent">Sent</Select.Option>
              <Select.Option value="cancelled">Cancelled</Select.Option>
              <Select.Option value="archived">Archived</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item label="Schedule At" name="scheduledAt">
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>
        </Spin>

        <MyButtonPrimary hidden={ !RoleActions.getIfUserHavePermission(RoleActions.PERMISSIONS.NOTIFICATION_CAMPAIGN.UPDATE)} htmlType="submit" saving={saving}>
          {t("modals.update")}
        </MyButtonPrimary>
      </MyForm>
    </Modal>
  );
};

export default NotificationCampaignsEditModal;
