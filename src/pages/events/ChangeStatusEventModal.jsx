import { Modal, Select } from "antd";
import React, { useEffect, useState } from "react";
import SelectEventStatus from "../../components/selects/selectEventStatus/SelectEventStatus";
import EventsActions from "../../actions/EventsActions";
import MyButtonPrimary from "../../components/myButtonPrimary/MyButtonPrimary";
import { useTranslation } from "react-i18next";

const ChangeStatusEventModal = (props) => {
  const { open ,setOpen , eventToUpdate, setEventToUpdate, onSuccess } = props;
  const { t } = useTranslation();
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  

  useEffect(() => {
    if (eventToUpdate) {
      setStatus(eventToUpdate.status);
    } else {
      setStatus(null);
    }
  }, [eventToUpdate]);

  const onClose = () => {
    setOpen(false);
    setStatus(null);
    setEventToUpdate(null);
  };

  const onSave = async () => {
    setLoading(true);
    const result = await EventsActions.update(
      { status: status },
      eventToUpdate.id,
    );
    if (result.success) {
      onClose();
      onSuccess && onSuccess();
    }
    setLoading(false);
  };
  return (
    <Modal
      open={open && !!eventToUpdate}
      onCancel={onClose}
      title={t("events.changeStatusModal.title")}
      footer={false}
    >
      <Select
        allowClear
        placeholder={t("events.filters.status")}
        onChange={(value) => {
          setStatus(value);
        }}
      >
        <Select.Option value={"1"}>
          {t("events.statusOptions.draft")}
        </Select.Option>
        <Select.Option value={"2"}>
          {t("events.statusOptions.active")}
        </Select.Option>
        <Select.Option value={"3"}>
          {t("events.statusOptions.finished")}
        </Select.Option>
        <Select.Option value={"4"}>
          {t("events.statusOptions.archived")}
        </Select.Option>
      </Select>
      <MyButtonPrimary className={"mt-3"} onClick={onSave} saving={loading}>
        {t("events.changeStatusModal.save")}
      </MyButtonPrimary>
    </Modal>
  );
};

export default ChangeStatusEventModal;
