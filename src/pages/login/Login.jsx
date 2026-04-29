import { Row, Col, Image, message, Typography } from "antd";
import "./Login.scss";
import MyForm from "../../components/myForm/MyForm";
import InputFormEmail from "../../components/inputFormEmail/InputFormEmail";
import InputFormPassword from "../../components/inputFormPassword/InputFormPassword";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import UserActions from "../../actions/UserActions";
import MyButton from "../../components/myButton/MyButton";
import { useTranslation } from "react-i18next";
export default function Login() {
  const [saving, setSaving] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const onFinish = async (values) => {
    console.log("on finish");
    setSaving(true);
    let result = await UserActions.login(values.identifier, values.password);
    console.log(result);
    if (result?.success) {
      messageApi.success(result?.message);
      navigate("/dashboard");
    } else {
      console.log("error meessage:", result?.message);
      messageApi.error(result?.message);
    }

    setSaving(false);
  };
  return (
    <Row justify="center" align="middle">
      {contextHolder}
      <Col
        xs={24}
        sm={24}
        md={16}
        lg={16}
        content="center"
        className="login-image-col"
      >
        <div className="login-image-container">{t("title")}</div>
      </Col>

      <Col xs={24} sm={24} md={8} lg={8} className="login-col">
        <div className="login-form-containter">
          <div className="login-header">
            <h2>{t("auth.welcomeBack")}</h2>
            <div>{t("auth.signInMessage")}</div>
          </div>
          <MyForm name="login-form" onFinish={onFinish} className="form">
            <InputFormEmail
              label={t("auth.emailOrUsername")}
              name="identifier"
              placeholder={t("auth.emailOrUsernamePlaceholder")}
              required={true}
              errorMessage={t("auth.emailOrUsernameError")}
            ></InputFormEmail>

            <InputFormPassword
              label={t("auth.password")}
              name="password"
              required={true}
              errorMessage={t("auth.passwordError")}
              minLength={8}
            ></InputFormPassword>

            <MyButton form={"login-form"} saving={saving}>
              {t("auth.login")}
            </MyButton>
          </MyForm>
        </div>
      </Col>
    </Row>
  );
}
