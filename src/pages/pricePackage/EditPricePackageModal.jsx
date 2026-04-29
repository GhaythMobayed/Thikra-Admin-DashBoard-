import React, { useEffect, useState } from "react";
import { Form, Modal, Spin, Switch } from "antd";
import { useForm } from "antd/es/form/Form";
import { useTranslation } from "react-i18next";

import MyButtonPrimary from "../../components/myButtonPrimary/MyButtonPrimary";
import MyForm from "../../components/myForm/MyForm";
import InputFormText from "../../components/inputFormText/InputFormText";
import InputFormNumber from "../../components/inputFormNumber/InputFormNumber";

import PricePackageActions from "../../actions/PricePackageActions";
import { useMessage } from "../../utils/UtilMessage";
import InputFormTextArea from "../../components/inputFormTextArea/InputFormTextArea";
import RoleActions from "../../actions/RoleActions";

const EditPricePackageModal = ({
  isEdit,
  setIsEdit,
  onSuccess,
  editObject,
  setEditObject,
}) => {
  const { t } = useTranslation();
  const { showSuccess, showError } = useMessage();
  const [form] = useForm();

  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const onCancel = () => {
    form.resetFields();
    setOpen(false);
    setIsEdit?.(null);
    setEditObject?.(null);
  };

  const onFinish = async (values) => {
    setSaving(true);

    const payload = {
      ...values,
      isActive: values.isActive ?? false,
    };

    let result;
    if (isEdit) {
      result = await PricePackageActions.update(payload, editObject.id);
    } else {
      result = await PricePackageActions.create(payload);
    }

    if (result?.success) {
      showSuccess(t("common.messages.success"));
      onSuccess?.();
      onCancel();
    } else {
      showError(t("common.messages.error"));
    }

    setSaving(false);
  };

  useEffect(() => {
    if (isEdit && editObject) {
      form.setFieldsValue({
        ...editObject,
        price: Number(editObject.price),
      });
      setOpen(true);
    }
  }, [isEdit, editObject, form]);

  return (
    <>
      <MyButtonPrimary  hidden={ !RoleActions.getIfUserHavePermission(RoleActions.PERMISSIONS.PRICE_PACKAGE.CREATE)}onClick={() => setOpen(true)}>
        {t("pricePackages.editModal.addButton")}
      </MyButtonPrimary>

      <Modal
        open={open || !!isEdit}
        footer={false}
        onCancel={onCancel}
        title={
          isEdit
            ? t("pricePackages.editModal.editTitle")
            : t("pricePackages.editModal.createTitle")
        }
      >
        <MyForm
          form={form}
          layout="vertical"
          initialValues={{
            isActive: false,
          }}
          onFinish={onFinish}
          onFinishFailed={(e) => console.log("FORM FAILED", e)}
        >
          <Spin spinning={saving}>
            <InputFormText
              maxLength={255}
              minLength={3}
              span={24}
              name={["name"]}
              label={t("pricePackages.editModal.fields.name")}
              placeholder={t("pricePackages.editModal.fields.name")}
              required
            />

            <InputFormTextArea
              maxLength={500}
              minLength={3}
              span={24}
              name={["description"]}
              label={t("pricePackages.editModal.fields.description")}
              placeholder={t("pricePackages.editModal.fields.description")}
              required
            />

            <InputFormNumber
              span={24}
              name={["guestLimit"]}
              label={t("pricePackages.editModal.fields.guestLimit")}
              placeholder={t("pricePackages.editModal.fields.guestLimit")}
              required
            />

            <InputFormNumber
              span={24}
              name={["shotsLimit"]}
              label={t("pricePackages.editModal.fields.shotsLimit")}
              placeholder={t("pricePackages.editModal.fields.shotsLimit")}
              required
            />

            <InputFormNumber
              span={24}
              name={["price"]}
              label={t("pricePackages.editModal.fields.price")}
              placeholder={t("pricePackages.editModal.fields.price")}
              required
            />

            <Form.Item
              label={t("pricePackages.editModal.fields.isActive")}
              name={["isActive"]}
              valuePropName="checked"
            >
              <Switch />
            </Form.Item>
          </Spin>

          <MyButtonPrimary htmlType="submit" saving={saving} block>
            {isEdit
              ? t("pricePackages.editModal.actions.update")
              : t("pricePackages.editModal.actions.create")}
          </MyButtonPrimary>
        </MyForm>
      </Modal>
    </>
  );
};

export default EditPricePackageModal;
