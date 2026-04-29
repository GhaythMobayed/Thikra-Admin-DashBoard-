import React, { useEffect, useState } from "react";
import {
  Button,
  Card,
  Col,
  Image,
  Input,
  Pagination,
  Popconfirm,
  Row,
  Spin,
  Tooltip,
  Typography,
  Space,
} from "antd";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";

import "./Interests.scss";

import { getImageUrl } from "../../utils";
import { useLanguage } from "../../redux/ApiStorage";
import { useMessage } from "../../utils/UtilMessage";
import InterestsActions from "../../actions/InterestsActions";
import EditInterestsModal from "./EditInterestsModal";
import TableButton from "../../components/tableButton/TableButton";
import RoleActions from "../../actions/RoleActions";

const Interests = () => {
  const { t } = useTranslation();
  const [language] = useLanguage();
  const { showSuccess, showError } = useMessage();

  // ================= STATE =================
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [interestsList, setInterestsList] = useState([]);
  const [editObject, setEditObject] = useState(null);

  // ================= PAGINATION =================
  const [page, setPage] = useState(0); // Standardizing to 0-based
  const [size, setSize] = useState(10);
  const [total, setTotal] = useState(0);

  // ================= FILTERS =================
  const [search, setSearch] = useState("");

  // ================= API CALLS =================
  const getInterestsList = async () => {
    setLoading(true);
    try {
      const params = {
        page: page + 1,
        size: size,
        lang: language,
        search: search || null,
      };
      const result = await InterestsActions.list(params);
      if (result.success) {
        setInterestsList(result.data);
        setTotal(result.meta?.total || 0);
        console.log("Fetched interests list:", result.data);
      }
    } catch (err) {
      showError(t("common.messages.error"));
    } finally {
      setLoading(false);
    }
  };

  const deleteInterest = async (id) => {
    setDeleting(true);
    try {
      const params = { id:id };
      console.log("Deleted interest with id:", id);
      const result = await InterestsActions.delete(id , params);
      
      if (result.success) {
        showSuccess(t("common.messages.success"));
        getInterestsList();
      } else {
        showError(t("common.messages.error"));
      }
    } catch (err) {
      showError(t("common.messages.error"));
    } finally {
      setDeleting(false);
    }
  };

  let isMounted = true;
  useEffect(() => {
    if (isMounted) {
      getInterestsList();
    }
    return () => {
      isMounted = false;
    };
  }, [page, size, language, search]);

  return (
    <div className="interests-container">
      <Spin spinning={deleting} fullscreen tip={t("common.deleting")} />

      <InterestsHeader
        props={{
          search,
          setSearch,
          setPage,
          editObject,
          setEditObject,
          getInterestsList,
        }}
      />

      <div className="interests-list" style={{ marginTop: 20 }}>
        <Spin spinning={loading}>
          <Row gutter={[16, 16]}>
            {interestsList?.map((item) => (
              <InterestItem
                key={item.id}
                item={item}
                onEdit={() => setEditObject(item)}
                onDelete={() => deleteInterest(item.id)}
              />
            ))}
          </Row>

          <Row justify="center" style={{ marginTop: 30 }}>
            <Pagination
              hideOnSinglePage
              current={page + 1}
              pageSize={size}
              total={total}
              showSizeChanger
              onChange={(p, s) => {
                setPage(p - 1);
                setSize(s);
              }}
            />
          </Row>
        </Spin>
      </div>
    </div>
  );
};

const InterestsHeader = ({ props }) => {
  const { t } = useTranslation();
  const { setSearch, setPage, editObject, setEditObject, getInterestsList } =
    props;

  return (
    <Row gutter={[10, 10]} justify="space-between" align="middle">
      <Col>
        <Typography.Title level={5}>
          {t("interests.interestsList")}
        </Typography.Title>
      </Col>

      <Col xs={24} sm={16} md={12}>
        <Space style={{ width: "100%", justifyContent: "end" }}>
          <EditInterestsModal
            onSuccess={getInterestsList}
            editObject={editObject}
            setEditObject={setEditObject}
          />
          <Input.Search
            allowClear
            placeholder={t("interests.searchByName")}
            onSearch={(value) => {
              setPage(0);
              setSearch(value);
            }}
            style={{ width: 250 }}
          />
        </Space>
      </Col>
    </Row>
  );
};

const InterestItem = ({ item, onEdit, onDelete }) => {
  const { t } = useTranslation();

  return (
    <Col xxl={4} xl={4} lg={6} md={8} sm={12} xs={24}>
      <Card
        className="interest-card-item"
        hoverable
        actions={[
          <Tooltip title={t("interests.editInterest")} key="edit">
            <TableButton
            disabled={ !RoleActions.getIfUserHavePermission(RoleActions.PERMISSIONS.INTEREST.UPDATE)}
            title={t("interests.editInterest")}
            shape="square"
              iconColor="var(--blue--content)"
              backgroundColor="var(--blue--surface)"
              type="text"
              icon={<EditOutlined />}
              onClick={onEdit}
              />
          </Tooltip>,
          <Tooltip title={t("interests.deleteInterest")} key="delete">
            <Popconfirm
              title={t("interests.deleteConfirm")}
              onConfirm={onDelete}
              okText={t("common.yes")}
              cancelText={t("common.no")}
            >
              <TableButton
                type="text"
                disabled={ !RoleActions.getIfUserHavePermission(RoleActions.PERMISSIONS.INTEREST.DELETE)}
                icon={<DeleteOutlined />}
                shape="square"
                iconColor="var(--danger--content)"
                backgroundColor="var(--danger--surface)"
              />
            </Popconfirm>
          </Tooltip>,
        ]}
      >
        <div style={{ textAlign: "center", padding: "10px 0", display: "flex", flexDirection: "column", alignItems: "center", gap:10 }}>
          <Image
            preview={false}
            width={80}
            height={80}
            style={{ objectFit: "cover", borderRadius: "8px" }}
            src={
              item?.image
                ? getImageUrl(item?.image)
                : "/placeholder-interest.png"
            }
            fallback="/placeholder-interest.png"
          />
          <Typography.Text
            strong
            block
            ellipsis={{ tooltip: item.name }}
            style={{ marginTop: 12, fontSize: "16px", textTransform:"capitalize"}}
          >
            {item.name}
          </Typography.Text>
        </div>
      </Card>
    </Col>
  );
};

export default Interests;
