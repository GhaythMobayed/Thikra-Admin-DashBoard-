import { useEffect, useState } from "react";
import WithdrawRequestsActions from "../../actions/WithdrawRequestsActions";
import { Descriptions, Modal, Spin, Tag } from "antd";
import { useMessage } from "../../utils/UtilMessage";
import { useTranslation } from "react-i18next";
import UtilDate from "../../utils/UtilDate";

const ShowWithdrawRequestModal = (props) => {
  const { idWithdrawRequestToShow, setWithdrawRequestToShow } = props;
  const { showSuccess, showError } = useMessage();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [withdrawRequest, setWithdrawRequest] = useState(null);

  const onCancel = () => {
    setWithdrawRequestToShow(null);
    setWithdrawRequest(null);
  };

  const getWithdrawRequest = async () => {
    setLoading(true);
    const params = {
      id: idWithdrawRequestToShow,
    };
    console.log(params);
    const result = await WithdrawRequestsActions.getById(
      idWithdrawRequestToShow,
      params,
    );
    console.log(result);
    if (result.success) {
      showSuccess(t("common.messages.success"));
      setWithdrawRequest(result.data);
    } else {
      showError(t("common.messages.error"));
      console.log("error in  getWithdrawRequest ", result.message);
    }
    setLoading(false);
  };
  let isMount = true;
  useEffect(() => {
    if (isMount && idWithdrawRequestToShow) {
      getWithdrawRequest();
    }

    return () => {
      isMount = false;
    };
  }, [idWithdrawRequestToShow]);

  return (
    <>
      <Modal
        footer={false}
        title={t("withdrawRequests.viewWithdrawRequest")}
        onCancel={() => onCancel()}
        open={idWithdrawRequestToShow}
      >
        <Spin spinning={loading}>
          {withdrawRequest && (
            <>
              <Descriptions bordered column={1} size="small">
                <Descriptions.Item label={t("withdrawRequests.fields.id")}>
                  {withdrawRequest.id}
                </Descriptions.Item>

                <Descriptions.Item label={t("withdrawRequests.fields.clientName")}>
                  {withdrawRequest.clientName}
                </Descriptions.Item>

                <Descriptions.Item label={t("withdrawRequests.fields.status")}>
                  <Tag
                    color={withdrawRequest.status === "2" ? "green" : "orange"}
                  >
                    {WithdrawRequestsActions.returnStatusLabel(
                      withdrawRequest.status,
                    )}
                  </Tag>
                </Descriptions.Item>

                <Descriptions.Item label={t("withdrawRequests.fields.amount")}>
                  ${Number(withdrawRequest.amount).toLocaleString()}
                </Descriptions.Item>

                <Descriptions.Item label={t("withdrawRequests.fields.clientNotes")}>
                  {withdrawRequest.clientNotes || "-"}
                </Descriptions.Item>

                <Descriptions.Item label={t("withdrawRequests.fields.adminNotes")}>
                  {withdrawRequest.adminNotes || "-"}
                </Descriptions.Item>

                <Descriptions.Item label={t("withdrawRequests.fields.completedAt")}>
                  {withdrawRequest.completedAt
                    ? UtilDate.formatDateTime(withdrawRequest.completedAt)
                    : "-"}
                </Descriptions.Item>

                <Descriptions.Item label={t("withdrawRequests.fields.createdAt")}>
                  {UtilDate.formatDateTime(withdrawRequest.createdAt)}
                </Descriptions.Item>

                <Descriptions.Item label={t("withdrawRequests.fields.updatedAt")}>
                  {UtilDate.formatDateTime(withdrawRequest.updatedAt)}
                </Descriptions.Item>
              </Descriptions>
            </>
          )}
        </Spin>
      </Modal>
    </>
  );
};

export default ShowWithdrawRequestModal;
