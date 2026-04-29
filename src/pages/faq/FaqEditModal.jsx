import React, { useEffect, useState } from "react";
import MyButtonPrimary from "../../components/myButtonPrimary/MyButtonPrimary";
import MyForm from "../../components/myForm/MyForm";
import { Form, Modal, Spin, Tabs } from "antd";
import { useForm } from "antd/es/form/Form";
import { useBackEndLanguage } from "../../redux/ApiStorage";
import FaqActions from "../../actions/FaqActions";
import { useMessage } from "../../utils/UtilMessage";
import LanguageFlag from "../../components/languageFlag/LanguageFlag";
import InputFormText from "../../components/inputFormText/InputFormText";
import { useTranslation } from "react-i18next";
import { sortingTranslationsByCode } from "../../utils";
import RoleActions from "../../actions/RoleActions";
const FaqEditModal = (props) => {
  const { t } = useTranslation();
  const { showSuccess, showError } = useMessage();
  const { editObject, setEditObject, onSuccess } = props;
  const [form] = useForm();
  const [backEndLanguage] = useBackEndLanguage();
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const onCancel = () => {
    form.resetFields();
    setOpen(false);
    setEditObject && setEditObject(null);
  };
  const onFinish = async (values) => {
    setSaving(true);
    let result;
    if (editObject) {
      result = await FaqActions.update(values, editObject.id);
    } else {
      result = await FaqActions.create(values);
    }
    if (result.success) {
      showSuccess(t("common.messages.success"));
      onSuccess && onSuccess();
      onCancel();
    } else {
      showError(t("common.messages.error"));
      console.log("error in onFinish FAQ edit modal ", result.message);
    }
    setSaving(false);
  };
  const getFaq = async (id) => {
    setLoading(true);
    const result = await FaqActions.get(id);
    if (result.success) {
      const formData = {
        ...result.data,
        translations: sortingTranslationsByCode(
          backEndLanguage,
          result.data.translations,
        ),
      };
      form.setFieldsValue(formData);
      setLoading(false);
    }
  };

  let isMount = true;
  useEffect(() => {

    if (isMount && editObject) {
       getFaq(editObject.id);
    };
    
    
    return () => {
      isMount = false;
    };
  }, [editObject]);

  return (
    <>
      <MyButtonPrimary hidden={!RoleActions.getIfUserHavePermission(RoleActions.PERMISSIONS.FAQ.CREATE)} onClick={() => setOpen(true)}>
        {t("faq.addNewFaq")}
      </MyButtonPrimary>
      <Modal
        footer={false}
        title={editObject ? t("faq.editFaq") : t("faq.addNewFaq")}
        onCancel={() => onCancel()}
        open={open || editObject}
      >
        <MyForm form={form} onFinish={onFinish}>
          <Spin spinning={loading}>
            <Tabs
              items={backEndLanguage.map((lang, index) => ({
                key: lang?.code,
                label: <LanguageFlag lang={lang} />,
                children: (
                  <>
                    <InputFormText
                      span={24}
                      name={["translations", index, "question"]}
                      label={t("faq.question")}
                      required={true}
                      placeholder={t("faq.question")}
                    />
                    <InputFormText
                      span={24}
                      name={["translations", index, "answer"]}
                      label={t("faq.answer")}
                      required={true}
                      placeholder={t("faq.answer")}
                    />
                    <Form.Item
                      hidden={true}
                      name={["translations", index, "code"]}
                      initialValue={lang?.code}
                    />
                  </>
                ),
              }))}
            />
          </Spin>
          <MyButtonPrimary saving={saving} htmlType="submit">
            {editObject ? t("common.edit") : t("common.add")}
          </MyButtonPrimary>
        </MyForm>
      </Modal>
    </>
  );
};

export default FaqEditModal;
