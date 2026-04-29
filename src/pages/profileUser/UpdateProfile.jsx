import { Avatar, Button, Col, Form, Row, Spin, Typography } from "antd";
import { EditOutlined } from "@ant-design/icons";
import React, { useEffect, useState } from "react";
import MyForm from "../../components/myForm/MyForm";
import InputFormText from "../../components/inputFormText/InputFormText";
import InputFormEmail from "../../components/inputFormEmail/InputFormEmail";
import InputFormPassword from "../../components/inputFormPassword/InputFormPassword";
import MyButtonPrimary from "../../components/myButtonPrimary/MyButtonPrimary";
import UserActions from "../../actions/UserActions";
import { useMessage } from "../../utils/UtilMessage";
import ApiStorage, { useUser } from "../../redux/ApiStorage";
import UploadPictureButton from "../../components/uploadPictureButton/UploadPictureButton";
import { getImageUrl } from "../../utils";
import ChangePasswordModal from "./ChangePasswordModal";
import { useTranslation } from "react-i18next";
import "./Profile.scss";
import { CiUser } from "react-icons/ci";
import { ReturnRequestIcon } from "hugeicons-react";

const UpdateProfile = () => {
  const { t } = useTranslation();
  const [icon, setIcon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [user] = useUser();

  const [form] = Form.useForm();
  const { showSuccess, showError } = useMessage();

  const getProfile = async () => {
    setLoading(true);

    const result = await UserActions.getProfile();

    if (result?.success && result.data) {
      await ApiStorage.setUser(result.data);
    } else {
      showError(t("common.messages.error"));
    }

    setLoading(false);
  };

  let isMount = true;
  useEffect(() => {
    if (isMount) {
      getProfile();
    }
    return () => {
      isMount = false;
    };
  }, []);
  useEffect(() => {
    if (user) {
      form.setFieldsValue(user);
      setIcon(user.icon);
    }
  }, [user]);

  const onFinish = async (values) => {
    setLoading(true);
    const result = await UserActions.updateUser(values);
    if (result.success) {
      showSuccess(t("profile.updateSuccess"));
    } else {
      showError(result.message, "error");
    }
    setLoading(false);
  };

  return (
    <div className="update-profile">
      <Row
        justify={"center"}
        align={"middle"}
        style={{ width: "100%" }}
        gutter={[10, 10]}
      >
        <Col xs={24} sm={24} md={22} lg={20} xl={18} xxl={16}>
          <div className="profile-update-form">
            <Typography.Title level={4}>
              {t("profile.basicInfo")}
            </Typography.Title>
            <Spin spinning={loading}>
              <MyForm form={form} onFinish={onFinish}>
                <Form.Item name="icon" hidden={true} />
                <div className="upload-profile-picture">
                  <Row style={{ width: "100%" }} justify={"center"}>
                    <Col>
                      <div className="avatar-container">
                        <Avatar
                          className="edit-profile-avatar"
                          src={
                            icon
                              ? getImageUrl(icon)
                              : user?.icon
                                ? getImageUrl(user.icon)
                                : null
                          }
                          icon={
                            !icon && !user?.icon ? <CiUser size={50} /> : null
                          }
                        />
                        <UploadPictureButton
                          profilePicture={true}
                          onUpload={(urlOrId) => {
                            setIcon(urlOrId);
                            form.setFieldValue("icon", urlOrId);
                          }}
                        />
                      </div>
                    </Col>
                  </Row>
                  <Typography.Title level={5}>
                    {t("profile.updatePicture")}
                  </Typography.Title>
                </div>
                <Row gutter={10}>
                  <Col xs={24} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <InputFormText
                      name="name"
                      placeholder={t("profile.name")}
                      label={t("profile.name")}
                    />
                  </Col>
                  <Col xs={24} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <InputFormText
                      name="username"
                      placeholder={t("profile.userName")}
                      label={t("profile.userName")}
                    />
                  </Col>
                </Row>
                <Row gutter={10} align={"middle"}>
                  <Col span={24}>
                    <InputFormEmail
                      name="email"
                      placeholder={t("profile.email")}
                      label={t("profile.email")}
                    />
                  </Col>
                </Row>
                <MyButtonPrimary htmlType="submit">
                  {t("profile.save")}
                </MyButtonPrimary>
              </MyForm>
            </Spin>
            <Row span={12}>
              <Col span={24}>
                <ChangePasswordModal />
              </Col>
            </Row>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default UpdateProfile;
