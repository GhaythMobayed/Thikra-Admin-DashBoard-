import React, { useEffect, useState } from "react";
import { Modal, Spin, Descriptions, Tag } from "antd";
import UtilDate from "../../utils/UtilDate";
import PaymentActions from "../../actions/PaymentsActions";
import { useMessage } from "../../utils/UtilMessage";
import { getStatusColor } from "../../utils/StatusColor";
import { useTranslation } from "react-i18next";

const PaymentShowDetailsModal = ({props}) => {
  
  const { paymentToShow, setPaymentToShow } =props
  console.log(paymentToShow)
  const { showError } = useMessage();
  const [loading, setLoading] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState(null);
  const { t } = useTranslation();

  const onCancel = () => {
    setPaymentDetails(null);
    setPaymentToShow(null);
  };

  const getPayment = async () => {
    if (!paymentToShow) return;

    setLoading(true);
    const params = {
      id: paymentToShow,
    };

    const result = await PaymentActions.getById(paymentToShow, params);

    if (result.success) {
      setPaymentDetails(result.data);
    } else {
      showError(t("common.messages.error"));
      console.log(
        "error in getPaymentDetails showDetailsModal",
        result.message,
      );
    }

    setLoading(false);
  };

  useEffect(() => {
    if (paymentToShow) {
      getPayment();
    }
  }, [paymentToShow]);

  return (
    <Modal
      open={!!paymentToShow}
      footer={null}
      onCancel={onCancel}
      title="Payment Details"
    >
      <Spin spinning={loading}>
        {paymentDetails && (
          <Descriptions bordered column={1} size="small">
            <Descriptions.Item label="Status">
              <Tag color={getStatusColor(paymentDetails.status)}>
                {paymentDetails.status || "-"}
              </Tag>
            </Descriptions.Item>

            <Descriptions.Item label="Method">
              {paymentDetails.method || "-"}
            </Descriptions.Item>

            <Descriptions.Item label="Amount">
              {paymentDetails.amount ?? 0} {paymentDetails.currency || ""}
            </Descriptions.Item>

            <Descriptions.Item label="Card Type">
              {paymentDetails.cardType || "-"}
            </Descriptions.Item>

            <Descriptions.Item label="Card Last 4">
              {paymentDetails.cardLast4
                ? `**** **** **** ${paymentDetails.cardLast4}`
                : "-"}
            </Descriptions.Item>

            <Descriptions.Item label="Telr Reference">
              {paymentDetails.telrReference || "-"}
            </Descriptions.Item>

            <Descriptions.Item label="Telr Order ID">
              {paymentDetails.telrOrderId || "-"}
            </Descriptions.Item>

            <Descriptions.Item label="Telr Code">
              {paymentDetails.telrCode || "-"}
            </Descriptions.Item>

            <Descriptions.Item label="Telr Message">
              {paymentDetails.telrMessage || "-"}
            </Descriptions.Item>

            <Descriptions.Item label="Paid At">
              {paymentDetails.paidAt
                ? UtilDate.formatDateTime(paymentDetails.paidAt)
                : "-"}
            </Descriptions.Item>

            <Descriptions.Item label="Created At">
              {paymentDetails.createdAt
                ? UtilDate.formatDateTime(paymentDetails.createdAt)
                : "-"}
            </Descriptions.Item>

            <Descriptions.Item label="Updated At">
              {paymentDetails.updatedAt
                ? UtilDate.formatDateTime(paymentDetails.updatedAt)
                : "-"}
            </Descriptions.Item>
          </Descriptions>
        )}
      </Spin>
    </Modal>
  );
};

export default PaymentShowDetailsModal;
