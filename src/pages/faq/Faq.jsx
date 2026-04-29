import React, { useEffect, useState } from "react";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import FaqActions from "../../actions/FaqActions";
import { useMessage } from "../../utils/UtilMessage";
import {
  Button,
  Col,
  Collapse,
  Pagination,
  Popconfirm,
  Row,
  Spin,
  Typography,
  Space,
} from "antd";
import MyButtonPrimary from "../../components/myButtonPrimary/MyButtonPrimary";
import FaqEditModal from "./FaqEditModal";
import { useTranslation } from "react-i18next";
import TableButton from "../../components/tableButton/TableButton";
import RoleActions from "../../actions/RoleActions";
const Faq = () => {
  const { t } = useTranslation();
  const { showSuccess, showError } = useMessage();
  const [faqList, setFaqList] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [size, setSize] = useState(10);
  const [total, setTotal] = useState(0);
  const [editObject, setEditObject] = useState(null);
  const getFaqList = async (values) => {
    let params = {
      page: page,
      size: size,
      ...values,
    };
    setLoading(true);
    const result = await FaqActions.list(params);
    if (result.success) {
      setFaqList(result.data);
      console.log(result.data);
    } else {
      showError(t("common.messages.error"));
      console.log("error in getFaqList FAQ ", result.message);
    }
    setLoading(false);
  };
  let isMount = true;
  useEffect(() => {

    if (!isMount) {
      getFaqList();
    }
    
    return () => {
      isMount = false;
    };
  }, []);

  const [deleting, setDeleting] = useState(false);
  const deleteFaq = async (id) => {
    setDeleting(true);
    const result = await FaqActions.delete(id);
    if (result.success) {
      showSuccess(t("common.messages.success"));
      getFaqList();
    } else {
      showError(t("common.messages.error"));
      console.log("error in deleting FAQ ", result.message);
    }
    setDeleting(false);
  };
  return (
    <div className="faq-container d-flex flex-column gap-3">
      <Row justify={"space-between"}>
        <Typography.Title level={4}>{t("faq.faqList")}</Typography.Title>
        <FaqEditModal
          editObject={editObject}
          setEditObject={setEditObject}
          onSuccess={() => getFaqList()}
        />
      </Row>

      <Spin spinning={deleting || loading} fullscreen={true} tip={t(`${deleting ? "common.deleting": "common.loading"}`)} />

      <div className="faqs-list d-flex flex-column">
        <Row gutter={[10, 10]} align={"middle"}>
          {faqList?.length > 0 &&
            faqList.map((item, index) => {
              return (
                <Col span={24}>
                  <Collapse
                    items={[
                      {
                        key: item.id,
                        label: item?.question,
                        children: (
                          <Typography.Text type="secondary">
                            {item.answer}
                          </Typography.Text>
                        ),
                        extra: (
                          <Space align="center" size="small">
                            <TableButton
                            hidden={ !RoleActions.getIfUserHavePermission(RoleActions.PERMISSIONS.FAQ.UPDATE)}
                            icon={<EditOutlined />}
                            title={t("actions.edit")}
                            onClick={(e) => {
                              setEditObject(item);
                              e?.stopPropagation();
                            }}
                            iconColor="var(--blue--content)"
                            backgroundColor="var(--blue--surface)"
                            />

                            <Popconfirm
                              title={t("faq.deleteConfirm")}
                              onConfirm={(e) => {
                                deleteFaq(item.id);
                                e?.stopPropagation();
                              }}
                              >
                              <TableButton
                                icon={<DeleteOutlined />}
                                hidden={ !RoleActions.getIfUserHavePermission(RoleActions.PERMISSIONS.FAQ.DELETE)}
                                title={t("actions.delete")}
                                onClick={(e) => e?.stopPropagation()}
                                iconColor="var(--danger--content)"
                                backgroundColor="var(--danger--surface)"
                              />
                            </Popconfirm>
                          </Space>
                        ),
                      },
                    ]}
                  />
                </Col>
              );
            })}
          <Col span={24}>
            <Row justify="end" style={{ marginTop: 20 }}>
              <Pagination
                hideOnSinglePage={true}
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
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Faq;
