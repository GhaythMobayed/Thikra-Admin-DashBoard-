import { useEffect, useState } from "react";
import { Modal, Space, Spin, Tag, Descriptions, Image } from "antd";
import { useTranslation } from "react-i18next";
import { useMessage } from "../../utils/UtilMessage";
import UtilDate from "../../utils/UtilDate";
import EventMediaPrintRequestActions from "../../actions/EventMediaPrintRequestActions";
import { getStatusColor } from "../../utils/StatusColor";
import { getImageUrl } from "../../utils";
import MyButtonPrimary from "../../components/myButtonPrimary/MyButtonPrimary";

const EventMediaPrintRequestModal = (props) => {
  const { open, setOpen, id, setId, onSuccess } = props;
  const { showError } = useMessage();
  const { t } = useTranslation();

  const [loading, setLoading] = useState(false);
  const [eventMediaPrintRequestData, setEventMediaPrintRequestData] =
    useState(null);

  const onCancel = () => {
    setOpen(false);
    setEventMediaPrintRequestData(null);
    setId(null);
    onSuccess && onSuccess();
  };

  const getEventMediaPrintRequest = async () => {
    setLoading(true);
    const params = { id };

    try {
      const result = await EventMediaPrintRequestActions.getById(params, id);
      if (result.success) {
        setEventMediaPrintRequestData(result.data);
        console.log(result.data);
      } else {
        showError(t("common.messages.error"));
      }
    } catch (err) {
      showError(t("common.messages.error"));
    } finally {
      setLoading(false);
    }
  };

  let isMount = true;
  useEffect(() => {
    if (id && isMount) {
      getEventMediaPrintRequest();  
    };
    return () => {
      isMount = false;
    };
  }, [id]);

  const descriptionItems = [
    {
      key: "status",
      label: t("eventMediaPrintRequest.showDetailsModal.status"),
      render: (data) => (
        <Tag color={getStatusColor(data.status)}>
          {t(`eventMediaPrintRequest.filters.${data.status}`)}
        </Tag>
      ),
    },
    {
      key: "numberOfPhotos",
      label: t("eventMediaPrintRequest.showDetailsModal.numberOfPhotos"),
      render: (data) => data.numberOfPhotos,
    },
    {
      key: "isAllPhotos",
      label: t("eventMediaPrintRequest.showDetailsModal.allPhotos"),
      render: (data) =>
        data.isAllPhotos
          ? t("eventMediaPrintRequest.showDetailsModal.yes")
          : t("eventMediaPrintRequest.showDetailsModal.no"),
    },
    {
      key: "deliveryAddress",
      label: t("eventMediaPrintRequest.showDetailsModal.deliveryAddress"),
      render: (data) => data.deliveryAddress ?? "-",
    },
    {
      key: "deliveryPhone",
      label: t("eventMediaPrintRequest.showDetailsModal.deliveryPhone"),
      render: (data) => data.deliveryPhone ?? "-",
    },
    {
      key: "deliveryNotes",
      label: t("eventMediaPrintRequest.showDetailsModal.deliveryNotes"),
      render: (data) => data.deliveryNotes ?? "-",
    },
    {
      key: "clientNotes",
      label: t("eventMediaPrintRequest.showDetailsModal.clientNotes"),
      render: (data) => data.clientNotes ?? "-",
    },
    {
      key: "adminNotes",
      label: t("eventMediaPrintRequest.showDetailsModal.adminNotes"),
      render: (data) => data.adminNotes ?? "-",
    },
    {
      key: "printingCost",
      label: t("eventMediaPrintRequest.showDetailsModal.printingCost"),
      render: (data) => data.printingCost ?? "-",
    },
    {
      key: "deliveryCost",
      label: t("eventMediaPrintRequest.showDetailsModal.deliveryCost"),
      render: (data) => data.deliveryCost ?? "-",
    },
    {
      key: "totalCost",
      label: t("eventMediaPrintRequest.showDetailsModal.totalCost"),
      render: (data) => data.totalCost ?? "-",
    },
    {
      key: "createdAt",
      label: t("eventMediaPrintRequest.showDetailsModal.createdAt"),
      render: (data) => UtilDate.formatDateTime(data.createdAt),
    },
    {
      key: "updatedAt",
      label: t("eventMediaPrintRequest.showDetailsModal.updatedAt"),
      render: (data) => UtilDate.formatDateTime(data.updatedAt),
    },
    {
      key: "selectedMedias",
      label: t("eventMediaPrintRequest.showDetailsModal.selectedMedias"),
      render: (data) => (
        <Space size="small" wrap>
          {data.selectedMedias?.length
            ? data.selectedMedias.map((media, index) => (
                <Image
                  key={media.id}
                  width={75}
                  height={75}
                  style={{
                    objectFit: "cover",
                    borderRadius: 6,
                    border: "1px solid var(--border--default)", // 👈 border here
                  }}
                  src={getImageUrl(media.id)}
                  preview={{
                    mask: `#${index + 1} – ${(media.size / 1024 / 1024).toFixed(
                      2,
                    )} MB`,
                  }}
                />
              ))
            : "-"}
        </Space>
      ),
    },
  ];

  return (
    <Modal
      footer={false}
      open={open || false}
      onCancel={onCancel}
      title={t("eventMediaPrintRequest.showDetailsModal.showDetails")}
    >
      <Spin spinning={loading}>
        <div style={{ marginBottom: 10 }}>
          {eventMediaPrintRequestData && (
          <Descriptions bordered size="small" column={1}>
            {descriptionItems
              // Filter out items where the data is null, undefined, or an empty string
              .filter((item) => {
                const value = eventMediaPrintRequestData[item.key];
                // Check for null, undefined, empty string, or empty array
                return (
                  value !== null &&
                  value !== undefined &&
                  value !== "" &&
                  (!Array.isArray(value) || value.length > 0)
                );
              })
              .map((item) => (
                <Descriptions.Item key={item.key} label={item.label}>
                  {item.render(eventMediaPrintRequestData)}
                </Descriptions.Item>
              ))}
          </Descriptions>
        )}
        </div>
        <MyButtonPrimary >
          {t("eventMediaPrintRequest.showDetailsModal.download")}
          
        </MyButtonPrimary>
      </Spin>
    </Modal>
  );
};

export default EventMediaPrintRequestModal;
