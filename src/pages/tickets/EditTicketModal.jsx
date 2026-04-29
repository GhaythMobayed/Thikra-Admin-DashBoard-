import { Modal, Row, Select, Spin } from "antd";
import React, { useState } from "react";
import TableButton from "../../components/tableButton/TableButton";
import { useMessage } from "../../utils/UtilMessage";
import { useTranslation } from "react-i18next";
import { useForm } from "antd/es/form/Form";
import MyForm from "../../components/myForm/MyForm";
import MyButtonPrimary from "../../components/myButtonPrimary/MyButtonPrimary";
import { MdModeEdit } from "react-icons/md";
import InputFormText from "../../components/inputFormText/InputFormText";
import InputFormSelect from "../../components/inputFormSelect/InputFormSelect";
import TicketsActions from "../../actions/TicketsActions";
import { EditOutlined } from "@ant-design/icons";
import RoleActions from "../../actions/RoleActions";
const EditTicketModal = (props) => {
  const { record, onSuccess, statusList } = props;
  const { showSuccess, showError } = useMessage();
  const { t } = useTranslation();
  const [form] = useForm();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const onCancel = () => {
    form.resetFields();
    setOpen(false);
  };
  const onFinish = async (values) => {
    setSaving(true);
    const result = await TicketsActions.update(values, record.id);
    if (result.success) {
      showSuccess(t("common.messages.success"));
      onCancel();
      onSuccess && onSuccess();
    } else {
      showError(t("common.messages.error"));
      console.log("error in  OnFinish EditTicketModal ", result.message);
    }
    setSaving(false);
  };

  const ticketStatus = [
    {
      key: "1",
      label: t("tickets.open"),
    },
    {
      key: "2",
      label: t("tickets.inProgress"),
    },
    {
      key: "3",
      label: t("tickets.closed"),
    },
  ];

  return (
    <>
      
      <TableButton
        hidden={ !RoleActions.getIfUserHavePermission(RoleActions.PERMISSIONS.TICKET.UPDATE)}

        icon={<EditOutlined />}
        title={t("tickets.updateTicket")}
        iconColor="var(--blue--content)"
        backgroundColor="var(--blue--surface)"
        onClick={() => {
          setOpen(true);
          form.setFieldsValue({
            ...record,
          });
        }}
      />
      <Modal
        footer={false}
        title={t("tickets.updateTicket")}
        onCancel={() => onCancel()}
        destroyOnHidden={true}
        open={open}
      >
        <MyForm form={form} onFinish={onFinish}>
          <Spin spinning={loading}>
            <Row gutter={[10, 0]}>
              <InputFormText
                span={24}
                name="reply"
                label={t("tickets.reply")}
                required={true}
                placeholder={t("tickets.reply")}
              />
              <InputFormSelect
                required
                name="status"
                placeholder={t("tickets.status")}
                label={t("tickets.status")}
                span={24}
              >
                {ticketStatus.map((item, index) => {
                  return (
                    <Select.Option value={item.key} key={item.key}>
                      {item.label}
                    </Select.Option>
                  );
                })}
              </InputFormSelect>
            </Row>
          </Spin>
          <MyButtonPrimary saving={saving} htmlType="submit">
            {t("tickets.update")}
          </MyButtonPrimary>
        </MyForm>
      </Modal>
    </>
  );
};

export default EditTicketModal;
