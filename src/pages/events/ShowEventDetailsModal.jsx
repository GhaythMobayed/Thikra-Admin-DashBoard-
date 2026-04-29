import { useEffect, useState } from "react";
import { Modal, Spin } from "antd";
import { useTranslation } from "react-i18next";
import EventsActions from "../../actions/EventsActions";
import { useMessage } from "../../utils/UtilMessage";
import UtilDate from "../../utils/UtilDate";
import { Descriptions, Tag } from "antd";

const ShowEventDetailsModal = (props) => {
  const { idEventToShow, setEventToShow } = props;
  const { showSuccess, showError } = useMessage();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [event, setEvent] = useState(null);

  const onCancel = () => {
    setEvent(null);
    setEventToShow(null);
  };

  const getEvent = async () => {
    setLoading(true);
    const params = {
      id: idEventToShow,
      withTotals: true,
    };
    const result = await EventsActions.getById(params, idEventToShow);
    console.log(result);

    if (result.success) {
      showSuccess(t("common.messages.success"));
      setEvent(result.data);
    } else {
      showError(t("common.messages.error"));
      console.log("error in getEvent edit event ", result.message);
    }
    setLoading(false);
  };

  let isMount = true;
  useEffect(() => {

    if (isMount && idEventToShow) {
      getEvent();
      
    };
    
    return () => {
      isMount = false;
    };
  }, [idEventToShow]);

  return (
    <Modal
      footer={null}
      title={t("events.viewModal.title")}
      open={!!idEventToShow}
      onCancel={onCancel}
      destroyOnClose
    >
      <Spin spinning={loading}>
        {event && (
          <Descriptions bordered column={1} size="small">
            <Descriptions.Item label={t("events.viewModal.labels.eventName")}>
              {event.eventName}
            </Descriptions.Item>

            <Descriptions.Item label={t("events.viewModal.labels.status")}>
              <Tag
                color={
                  event.status === EventsActions.eventStatus.ACTIVE
                    ? "green"
                    : "default"
                }
              >
                {t(
                  `events.statusOptions.${EventsActions.returnStatusLabel(event.status)}`,
                )}
              </Tag>
            </Descriptions.Item>

            <Descriptions.Item label={t("events.viewModal.labels.startDate")}>
              {UtilDate.formatDateTime(event.startDateTime)}
            </Descriptions.Item>

            <Descriptions.Item label={t("events.viewModal.labels.endDate")}>
              {UtilDate.formatDateTime(event.endDateTime)}
            </Descriptions.Item>

            <Descriptions.Item label={t("events.viewModal.labels.clientName")}>
              {event.client?.name || "-"}
            </Descriptions.Item>

            <Descriptions.Item label={t("events.viewModal.labels.clientEmail")}>
              {event.client?.email || "-"}
            </Descriptions.Item>

            <Descriptions.Item label={t("events.viewModal.labels.createdAt")}>
              {UtilDate.formatDateTime(event.createdAt)}
            </Descriptions.Item>

            <Descriptions.Item label={t("events.viewModal.labels.updatedAt")}>
              {UtilDate.formatDateTime(event.updatedAt)}
            </Descriptions.Item>

            {/* ===== TOTALS ===== */}
            <Descriptions.Item label={t("events.viewModal.labels.totalGuests")}>
              {event.totals?.totalGuests ?? 0}
            </Descriptions.Item>

            <Descriptions.Item label={t("events.viewModal.labels.totalMedia")}>
              {event.totals?.totalMediaCount ?? 0}
            </Descriptions.Item>

            <Descriptions.Item
              label={t("events.viewModal.labels.totalMessages")}
            >
              {event.totals?.totalMessageCount ?? 0}
            </Descriptions.Item>

            <Descriptions.Item label={t("events.viewModal.labels.totalGifts")}>
              {event.totals?.totalGiftCount ?? 0}
            </Descriptions.Item>

            <Descriptions.Item label={t("events.viewModal.labels.giftAmount")}>
              ${event.totals?.totalGiftAmount ?? 0}
            </Descriptions.Item>

            {/* ===== SETTINGS ===== */}
            <Descriptions.Item
              label={t("events.viewModal.labels.galleryUploadAllowed")}
            >
              {event.allowGalleryUpload
                ? t("events.viewModal.values.yes")
                : t("events.viewModal.values.no")}
            </Descriptions.Item>

            <Descriptions.Item
              label={t("events.viewModal.labels.shortVideoAllowed")}
            >
              {event.allowShortVideo
                ? t("events.viewModal.values.yes")
                : t("events.viewModal.values.no")}
            </Descriptions.Item>

            <Descriptions.Item
              label={t("events.viewModal.labels.shortVideoDuration")}
            >
              {event.shortVideoDuration} {t("events.viewModal.values.seconds")}
            </Descriptions.Item>

            <Descriptions.Item
              label={t("events.viewModal.labels.autoDeleteAfter")}
            >
              {event.autoDeleteAfterHours} {t("events.viewModal.values.hours")}
            </Descriptions.Item>
          </Descriptions>
        )}
      </Spin>
    </Modal>
  );
};

export default ShowEventDetailsModal;
