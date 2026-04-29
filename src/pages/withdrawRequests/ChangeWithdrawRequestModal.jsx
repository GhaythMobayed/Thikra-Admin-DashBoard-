import { Modal, Input, Select } from "antd";
import React, { useEffect, useState } from "react";
import MyButtonPrimary from "../../components/myButtonPrimary/MyButtonPrimary";
import WithdrawRequestsActions from "../../actions/WithdrawRequestsActions";

const ChangeWithdrawRequestModal = ({
  requestToUpdate,
  setRequestToUpdate,
  onSuccess,
}) => {
  const [status, setStatus] = useState(null);
  const [adminNotes, setAdminNotes] = useState("");
  const [loading, setLoading] = useState(false);

  // ================= ON CLOSE =================
  const onClose = () => {
    setRequestToUpdate(null);
  };

  // ================= PUT THE STATUS AND THE ADMIN NOTES FROM THE RECORD =================
  useEffect(() => {
    if (requestToUpdate) {
      setStatus(requestToUpdate.status);
      setAdminNotes(requestToUpdate.adminNotes || "");
    } else {
      setStatus(null);
      setAdminNotes("");
    }
  }, [requestToUpdate]);

  // ================= ON SAVE =================
  const onSave = async () => {
    
    setLoading(true);
    try {
      const params = {
        id: requestToUpdate.id,
        status: status,
        adminNotes: adminNotes
      };
      const result = await WithdrawRequestsActions.update(
        params,
        requestToUpdate.id
      );
      if (result.success) {
        onClose();
        onSuccess && onSuccess();
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={!!requestToUpdate}
      onCancel={onClose}
      title="Update Withdraw Request"
      footer={false}
    >
      <Select
        value={status}
        style={{ width: "100%", marginBottom: 10 }}
        onChange={(val) => setStatus(val)}
      >
        <Select.Option value="1">Active</Select.Option>
        <Select.Option value="2">in Acitve</Select.Option>
      </Select>

      <Input.TextArea
        rows={4}
        placeholder="Admin Notes"
        value={adminNotes}
        onChange={(e) => setAdminNotes(e.target.value)}
      />

      <MyButtonPrimary className="mt-3" onClick={onSave} saving={loading}>
        Save
      </MyButtonPrimary>
    </Modal>
  );
};

export default ChangeWithdrawRequestModal;
