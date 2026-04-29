import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useMessage } from "../../utils/UtilMessage";
import LanguagesActions from "../../actions/LanguagesActions";
import {
  Col,
  Collapse,
  Pagination,
  Popconfirm,
  Row,
  Spin,
  Typography,
} from "antd";
import MyButtonPrimary from "../../components/myButtonPrimary/MyButtonPrimary";
import ReactCountryFlag from "react-country-flag";
import EditLanguagesModal from "./EditLanguagesModal";
import { useNavigate } from "react-router-dom";
import { useBackEndLanguage } from "../../redux/ApiStorage";
import RoleActions from "../../actions/RoleActions";

const Languages = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { showSuccess, showError } = useMessage();
  const [languagesList, setLanguagesList] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [size, setSize] = useState(10);
  const [total, setTotal] = useState(0);
  const [editObject, setEditObject] = useState(null);
  const [backEndLanguage, setBackEndLanguage] = useBackEndLanguage();
  const [deleteSaving, setDeleteSaving] = useState(false);

  const getLanguagesList = async (values) => {
    let params = {
      page: page,
      size: size,
      ...values,
    };
    setLoading(true);
    const result = await LanguagesActions.list(params);
    if (result.success) {
      setLanguagesList(result.data);
      setBackEndLanguage(result.data);
      console.log(result.data);
      setLoading(false);
    } else {
      showError(result.message, "error");
    }
  };
  let fetch = true;
  useEffect(() => {
    if (fetch) {
      getLanguagesList();
    }
    return () => {
      fetch = false;
    };
  }, []);
  const deleteLanguage = async (id) => {
    setDeleteSaving(true);
    const result = await LanguagesActions.delete(id);
    if (result.success) {
      showSuccess(t("languagesPage.deleteSuccess"));
      getLanguagesList();
    } else {
      showError(result.message, "error");
    }
    setDeleteSaving(false);
  };
  const flagMap = {
    en: "US",
    ar: "SA",
    es: "ES",
    fr: "FR",
    de: "DE",
    it: "IT",
    pt: "PT",
    ru: "RU",
    zh: "CN",

    ja: "JP",
    ko: "KR",
  };
  return (
    <div className="faq-container d-flex flex-column gap-3">
      <Row justify={"space-between"}>
        <Typography.Title level={4}>
          {t("languagesPage.languagesList")}
        </Typography.Title>
        <EditLanguagesModal
          editObject={editObject}
          setEditObject={setEditObject}
          onSuccess={() => getLanguagesList()}
        />
      </Row>
      <Spin spinning={loading || deleteSaving}>
        <div className="faqs-list d-flex flex-column">
          {languagesList?.length > 0 &&
            languagesList.map((item, index) => {
              return (
                <Row gutter={[10, 10]} align={"middle"}>
                  <Col span={24}>
                    <Collapse
                      items={[
                        {
                          key: item.id,
                          label: (
                            <div className="d-flex gap-1 align-items-center">
                              {item?.name}
                              <ReactCountryFlag
                                className="mt-1"
                                countryCode={flagMap[item.code]}
                                svg
                              />
                            </div>
                          ),
                          children: (
                            <Typography.Text type="secondary">
                              <Row gutter={[10, 10]}>
                                <Col>
                                  <Typography.Text>
                                    {t("languagesPage.code")}:{" "}
                                    <Typography.Text type="secondary">
                                      {item.code}
                                    </Typography.Text>
                                  </Typography.Text>
                                </Col>
                                <Col>
                                  <Typography.Text>
                                    {t("languagesPage.direction")}:{" "}
                                    {item.isRtl ? (
                                      <Typography.Text type="secondary">
                                        {t("languagesPage.rtl")}
                                      </Typography.Text>
                                    ) : (
                                      <Typography.Text type="secondary">
                                        {t("languagesPage.ltr")}
                                      </Typography.Text>
                                    )}
                                  </Typography.Text>
                                </Col>
                              </Row>
                            </Typography.Text>
                          ),
                          extra: (
                            <Row gutter={[5, 5]}>
                              <Col>
                                <MyButtonPrimary
                                //   disabled={
                                //     !RoleActions.getIfUserHavePermission(
                                //       RoleActions.PERMISSIONS.LANGUAGE.UPDATE,
                                //     )
                                //   }
                                  onClick={(e) => {
                                    setEditObject(item);
                                    e?.stopPropagation();
                                  }}
                                >
                                  {" "}
                                  {t("common.edit")}
                                </MyButtonPrimary>
                              </Col>
                              <Col>
                                <MyButtonPrimary
                                //   disabled={
                                //     !RoleActions.getIfUserHavePermission(
                                //       RoleActions.PERMISSIONS.LANGUAGE.DELETE,
                                //     )
                                //   }
                                  onClick={(e) => e?.stopPropagation()}
                                >
                                  <Popconfirm
                                    title={t("languagesPage.deleteConfirm")}
                                    onConfirm={(e) => {
                                      deleteLanguage(item.id);
                                      e?.stopPropagation();
                                    }}
                                  >
                                    {t("common.delete")}
                                  </Popconfirm>
                                </MyButtonPrimary>
                              </Col>
                            </Row>
                          ),
                        },
                      ]}
                    />
                  </Col>
                  <Col span={2} xxl={3} xl={4} lg={5} md={6}></Col>
                </Row>
              );
            })}
          <Row justify="center" style={{ marginTop: 20 }}>
            <Pagination
              hideOnSinglePage
              current={page}
              pageSize={size}
              total={total}
              showSizeChanger
              onChange={(newPage, newSize) => {
                setPage(newPage);
                setSize(newSize);
              }}
            />
          </Row>
        </div>
      </Spin>
    </div>
  );
};

export default Languages;
