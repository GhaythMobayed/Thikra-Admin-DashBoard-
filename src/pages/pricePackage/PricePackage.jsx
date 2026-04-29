import React, { useEffect, useState } from "react";
import { useLanguage } from "../../redux/ApiStorage";
import {
  Button,
  Card,
  Col,
  Image,
  Input,
  message,
  Pagination,
  Popconfirm,
  Row,
  Space,
  Spin,
  Table,
  Tag,
  Tooltip,
  Typography,
} from "antd";
import "./PricePackage.scss";
import { EditOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import { useMessage } from "../../utils/UtilMessage";
import EditPricePackageModal from "./EditPricePackageModal";
import PricePackageActions from "../../actions/PricePackageActions";
import UtilDate from "../../utils/UtilDate";
import TableButton from "../../components/tableButton/TableButton";
import RoleActions from "../../actions/RoleActions";

const PricePackage = () => {
  const { showError } = useMessage();
  const { t } = useTranslation();
  const [language] = useLanguage();

  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [total, setTotal] = useState(0);
  const [pricePackageList, setPricePackageList] = useState([]);
  const [loading, setLoading] = useState(false);

  const [isEdit, setIsEdit] = useState(null);
  const [editObject, setEditObject] = useState(null);
  const [search, setSearch] = useState("");

  const getPricePackageList = async (values = {}) => {
    setLoading(true);
    try {
      const params = {
        page,
        size,
        search,
        ...values,
      };

      const result = await PricePackageActions.get(params);

      if (result.success) {
        setPricePackageList(result.data);
        setTotal(result.meta.total);
      } else {
        showError(t("common.messages.error"));
      }
    } catch {
      showError(t("common.messages.error"));
    } finally {
      setLoading(false);
    }
  };

  let isMount = true;
  useEffect(() => {
    if (!isMount) {
      getPricePackageList();
    }

    return () => {
      isMount = false;
    };
  }, [page, size, language, search]);

  return (
    <div className="PricePackage-container">
      <Row gutter={[10, 10]} justify="space-between">
        <PricePackageHeader>
          <PricePackageFilter
            onSearch={setSearch}
            onSuccess={getPricePackageList}
            isEdit={isEdit}
            setIsEdit={setIsEdit}
            editObject={editObject}
            setEditObject={setEditObject}
          />
        </PricePackageHeader>

        <PricePackageTable
          loading={loading}
          data={pricePackageList}
          page={page}
          size={size}
          total={total}
          onPageChange={(p, s) => {
            setPage(p - 1);
            setSize(s);
          }}
          onEdit={(record) => {
            setIsEdit(true);
            setEditObject(record);
          }}
        />
      </Row>
    </div>
  );
};

function PricePackageHeader({ children }) {
  const { t } = useTranslation();
  return (
    <>
      <Col >
        <Typography.Title level={5}>
          {t("pricePackages.title")}
        </Typography.Title>
      </Col>

      <Col>{children}</Col>
    </>
  );
}

function PricePackageFilter({
  onSearch,
  onSuccess,
  isEdit,
  setIsEdit,
  editObject,
  setEditObject,
}) {
  const { t } = useTranslation();
  return (
    <Row gutter={[10, 10]}>
      <Col >
        <EditPricePackageModal
          onSuccess={onSuccess}
          isEdit={isEdit}
          setIsEdit={setIsEdit}
          editObject={editObject}
          setEditObject={setEditObject}
        />
      </Col>

      <Col >
        <Input.Search
          allowClear
          placeholder={t("pricePackages.searchPlaceholder")}
          onSearch={onSearch}
        />
      </Col>
    </Row>
  );
}

function PricePackageTable({
  loading,
  data,
  page,
  size,
  total,
  onPageChange,
  onEdit,
}) {
  const { t } = useTranslation();

  const columns = [
    {
      title: t("pricePackages.table.name"),
      dataIndex: "name",
      render: (text) => <strong>{text}</strong>,
    },
    {
      title: t("pricePackages.table.description"),
      dataIndex: "description",
      ellipsis: true,
    },
    {
      title: t("pricePackages.table.limits"),
      render: (_, record) => (
        <Space direction="vertical" size="small">
          <Tag color="blue">
            {t("pricePackages.table.guests")}: {record.guestLimit}
          </Tag>
          <Tag color="purple">
            {t("pricePackages.table.shots")}: {record.shotsLimit}
          </Tag>
        </Space>
      ),
    },
    {
      title: t("pricePackages.table.price"),
      dataIndex: "price",
      render: (price) => (
        <Typography.Text type="success">${price}</Typography.Text>
      ),
    },
    {
      title: t("pricePackages.table.status"),
      dataIndex: "isActive",
      render: (isActive) => (
        <Tag color={isActive ? "green" : "red"}>
          {isActive
            ? t("pricePackages.status.active")
            : t("pricePackages.status.inactive")}
        </Tag>
      ),
    },
    {
      title: t("pricePackages.table.createdAt"),
      dataIndex: "createdAt",
      render: UtilDate.formatDate,
    },
    {
      title: t("common.actions"),
      align: "center",
      render: (_, record) => (
        <TableButton
        hidden={ !RoleActions.getIfUserHavePermission(RoleActions.PERMISSIONS.PRICE_PACKAGE.UPDATE)}
          icon={<EditOutlined />}
          title={t("actions.edit")}
          iconColor="var(--blue--content)"
          backgroundColor="var(--blue--surface)"
          onClick={() => onEdit(record)}
        />
      ),
    },
  ];

  return (
    <Col span={24}>
      <Table
        scroll={{
          x: "max-content",
          y: "calc(100vh - 300px)",
          scrollToFirstRowOnChange: true,
        }}
        loading={loading}
        columns={columns}
        dataSource={data}
        rowKey="id"
        pagination={{
          current: page + 1,
          pageSize: size,
          total,
          showSizeChanger: true,
          onChange: onPageChange,
        }}
      />
    </Col>
  );
}

export default PricePackage;
