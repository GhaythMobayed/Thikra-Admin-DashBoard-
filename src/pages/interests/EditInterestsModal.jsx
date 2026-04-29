import React, { useEffect, useState } from "react";
import MyButtonPrimary from "../../components/myButtonPrimary/MyButtonPrimary";
import {
  Avatar,
  Card,
  Col,
  Form,
  Modal,
  Row,
  Space,
  Spin,
  Tabs,
  Typography,
} from "antd";
import MyForm from "../../components/myForm/MyForm";
import InputFormText from "../../components/inputFormText/InputFormText";
import { getImageUrl, sortingTranslationsByCode } from "../../utils";
import UploadPictureButton from "../../components/uploadPictureButton/UploadPictureButton";
import { useForm } from "antd/es/form/Form";
import { useTranslation } from "react-i18next";
import LanguageFlag from "../../components/languageFlag/LanguageFlag";
import { useBackEndLanguage } from "../../redux/ApiStorage";
import { AiOutlinePicture } from "react-icons/ai";
import InterestsActions from "../../actions/InterestsActions";
import { useMessage } from "../../utils/UtilMessage";
import RoleActions from "../../actions/RoleActions";
const EditInterestsModal = (props) => {
  const { editObject, setEditObject, onSuccess } = props;
  const { showSuccess, showError } = useMessage();
  const [backEndLanguage] = useBackEndLanguage();
  const { t } = useTranslation();
  const [form] = useForm();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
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
      result = await InterestsActions.update(values, editObject.id);
    } else {
      result = await InterestsActions.create(values);
    }
    if (result.success) {
      showSuccess(t("common.messages.success"));
      onSuccess && onSuccess();
      onCancel();
    } else {
      showError(t("common.messages.error"));
      console.log("error in onFinish edit interest Modal", result.message);
    }
    setSaving(false);
  };
  const getInterest = async (id) => {
    setLoading(true);
    const result = await InterestsActions.get(id);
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
      getInterest(editObject.id);
    }

    return () => {
      isMount = false;
    };
  }, [editObject]);

  return (
    <>
      <MyButtonPrimary hidden={ !RoleActions.getIfUserHavePermission(RoleActions.PERMISSIONS.INTEREST.CREATE)} size={"middle"} onClick={() => setOpen(true)}>
        {t("interests.addNewInterest")}
      </MyButtonPrimary>

      <Modal
        footer={false}
        title={
          editObject
            ? t("interests.editInterest")
            : t("interests.addNewInterest")
        }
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
                  <Space
                    size="small"
                    orientation="vertical"
                    style={{ width: "100%" }}
                  >
                    <InputFormText
                      span={24}
                      name={["translations", index, "name"]}
                      label={t("modals.name")}
                      required={true}
                      placeholder={t("modals.name")}
                    />

                    <Form.Item
                      name={["translations", index, "image"]}
                      hidden={true}
                    />

                    <Form.Item
                      shouldUpdate={(prevValues, currentValues) =>
                        prevValues.translations?.[index]?.image !==
                        currentValues.translations?.[index]?.image
                      }
                      noStyle
                    >
                      {() => (
                        <div className="upload-profile-picture">
                          <Row
                            style={{ width: "100%" }}
                            justify={"space-around"}
                            align={"middle"}
                          >
                            <Col span={12}>
                              <Card
                                className="interest-card-item"
                                hoverable
                                actions={[
                                  <UploadPictureButton
                                    profilePicture={false}
                                    onUpload={(imageId) => {
                                      form.setFieldValue(
                                        ["translations", index, "image"],
                                        imageId,
                                      );
                                    }}
                                  />,
                                ]}
                              >
                                <div
                                  style={{
                                    textAlign: "center",
                                    padding: "10px 0",
                                  }}
                                >
                                  <Avatar
                                    shape="square"
                                    src={
                                      form.getFieldValue([
                                        "translations",
                                        index,
                                        "image",
                                      ])
                                        ? getImageUrl(
                                            form.getFieldValue([
                                              "translations",
                                              index,
                                              "image",
                                            ]),
                                          )
                                        : null
                                    }
                                    icon={
                                      !form.getFieldValue([
                                        "translations",
                                        index,
                                        "image",
                                      ]) && <AiOutlinePicture size={30} />
                                    }
                                  />
                                </div>
                              </Card>
                            </Col>
                          </Row>
                        </div>
                      )}
                    </Form.Item>

                    <Form.Item
                      hidden={true}
                      name={["translations", index, "code"]}
                      initialValue={lang?.code}
                    />

                    <Form.Item>
                      <MyButtonPrimary saving={saving} htmlType="submit">
                        {editObject ? t("modals.update") : t("modals.create")}
                      </MyButtonPrimary>
                    </Form.Item>
                  </Space>
                ),
              }))}
            />
          </Spin>
        </MyForm>
      </Modal>
    </>
  );
};

export default EditInterestsModal;
