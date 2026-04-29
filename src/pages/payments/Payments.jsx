import React, { useEffect, useState } from "react";
import {
  Col,
  DatePicker,
  Form,
  Input,
  Table,
  Typography,
  Row,
  Select,
  Tag,
  Popover,
  Space,
  Button,
} from "antd";
import { EyeOutlined } from "@ant-design/icons";
import UtilDate from "../../utils/UtilDate";
import TableButton from "../../components/tableButton/TableButton";
import PaymentActions from "../../actions/PaymentsActions";
import PaymentShowDetailsModal from "./PaymentsShowDetailsModal";
import { useMessage } from "../../utils/UtilMessage";
import "./Payments.scss";
import { useTranslation } from "react-i18next";
import dayjs from "dayjs";
import MyButtonPrimary from "../../components/myButtonPrimary/MyButtonPrimary";
import MyForm from "../../components/myForm/MyForm";
import SelectClients from "../../components/selects/selectClients/SelectClients";
import SelectEvent from "../../components/selects/selectEvent/SelectEvent.jsx";
import RoleActions from "../../actions/RoleActions.js";

const Payments = () => {
  const { showError } = useMessage();
  const [form] = Form.useForm();
  const { t } = useTranslation();

  // ================= PAGINATION =================
  const [page, setPage] = useState(0); // UI 0-based
  const [size, setSize] = useState(10);
  const [total, setTotal] = useState(0);

  // ================= DATA =================
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);

  // ================= FILTERS =================
  const [filters, setFilters] = useState({
    status: null,
    method: null,
    type: null,
    clientId: null,
    eventId: null,
    search: "",
    dateFrom: null,
    dateTo: null,
  });
  const [tempFilters, setTempFilters] = useState(filters);

  // ================= MODAL =================
  const [paymentToShow, setPaymentToShow] = useState(null);

  // ================= API =================
  const getPayments = async () => {
    setLoading(true);
    const params = {
      page: page + 1,
      size: size,
      ...filters,
    };
    const result = await PaymentActions.get(params);
    if (result.success) {
      setList(result.data);
      setTotal(result.meta.total);
    } else {
      showError(t("common.messages.error"));
      console.log("error in getPayments", result);
    }
    setLoading(false);
  };

  let isMount = true;
  useEffect(() => {
    if (isMount) {
      getPayments();
    }
    return () => {
      isMount = false;
    };
  }, [page, size, filters]);

  return (
    <div className="Payment-container">
      <PaymentsHeader
        props={{
          form,
          children: (
            <PaymentsFilters
              props={{
                setFilters,
                setTempFilters,
                tempFilters,
                setPage,
              }}
            />
          ),
        }}
      />

      <PaymentsTable
        props={{
          loading,
          list,
          page,
          size,
          total,
          setPage,
          setSize,
          setPaymentToShow,
        }}
      />

      <PaymentShowDetailsModal props={{ paymentToShow, setPaymentToShow }} />
    </div>
  );
};

const PaymentsTable = ({ props }) => {
  const {
    loading,
    list,
    page,
    size,
    total,
    setPage,
    setSize,
    setPaymentToShow,
  } = props;
  const { t } = useTranslation();

  const columns = [
    {
      title: t("payments.table.status"),
      dataIndex: "status",
      render: (status) => (
        <Tag color="blue">{t(`payments.status.${status}`)}</Tag>
      ),
    },
    {
      title: t("payments.table.method"),
      dataIndex: "method",
      render: (method) => (method ? t(`payments.method.${method}`) : "-"),
    },
    {
      title: t("payments.table.amount"),
      render: (_, r) => (
        <Typography.Text type="success">
          {r.amount} {r.currency}
        </Typography.Text>
      ),
    },
    {
      title: t("payments.table.paidAt"),
      dataIndex: "paidAt",
      render: (v) => (v ? UtilDate.formatDate(v) : "-"),
    },
    {
      title: t("payments.table.createdAt"),
      dataIndex: "createdAt",
      render: (v) => UtilDate.formatDate(v),
    },
    {
      title: t("payments.table.actions"),
      align: "center",
      render: (_, record) => (
        <TableButton
          hidden={
            !RoleActions.getIfUserHavePermission(
              RoleActions.PERMISSIONS.PAYMENT.GET,
            )
          }
          icon={<EyeOutlined />}
          title={t("actions.viewDetails")}
          onClick={() => {
            console.log("Payment ID:", record.id);
            setPaymentToShow(record.id);
          }}
          backgroundColor="var(--secondary)"
          iconColor="var(--text--secondary)"
        />
      ),
    },
  ];

  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Table
          rowKey="id"
          loading={loading}
          columns={columns}
          dataSource={list}
          scroll={{
            x: "max-content",
            y: "calc(100vh - 300px)",
            scrollToFirstRowOnChange: true,
          }}
          pagination={{
            hideOnSinglePage: false,
            current: page + 1,
            pageSize: size,
            total,
            showSizeChanger: true,
            onChange: (p, s) => {
              setPage(p - 1);
              setSize(s);
            },
          }}
        />
      </Col>
    </Row>
  );
};

const PaymentsHeader = ({ props }) => {
  const { form, children } = props;
  const { t } = useTranslation();
  return (
    <MyForm layout="vertical" form={form}>
      <Row gutter={[10, 10]}>
        <Col span={24}>
          <Row justify="space-between">
            <Typography.Title level={5}>{t("payments.title")}</Typography.Title>
            <Col>{children}</Col>
          </Row>
        </Col>
      </Row>
    </MyForm>
  );
};

const PaymentsFilters = ({ props }) => {
  const { setFilters, setTempFilters, tempFilters, setPage } = props;
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  const hide = () => setOpen(false);
  const handleOpenChange = (newOpen) => setOpen(newOpen);

  const advancedFiltersContent = (
    <Space orientation="vertical" style={{ width: 260 }}>
      {/* CLIENT ID */}
      <SelectClients
        withoutForm
        allowClear
        placeholder={t("payments.filters.clientId")}
        value={tempFilters.clientId ?? undefined}
        onChange={(v) =>
          setTempFilters((p) => ({ ...p, clientId: v ?? undefined }))
        }
      />

      {/* EVENT ID - Now using the Select component */}
      <SelectEvent
        withoutForm
        allowClear
        placeholder={t("payments.filters.eventId")}
        value={tempFilters.eventId ?? undefined}
        onChange={(v) =>
          setTempFilters((p) => ({ ...p, eventId: v ?? undefined }))
        }
      />

      {/* STATUS */}

      <Select
        allowClear
        placeholder={t("payments.filters.status")}
        value={tempFilters.status}
        onChange={(v) => setTempFilters((p) => ({ ...p, status: v ?? null }))}
      >
        {[
          "pending",

          "authorized",

          "paid",

          "declined",

          "cancelled",

          "failed",

          "refunded",
        ].map((s) => (
          <Select.Option key={s} value={s}>
            {t(`payments.status.${s}`)}
          </Select.Option>
        ))}
      </Select>

      {/* METHOD */}

      <Select
        allowClear
        placeholder={t("payments.filters.method")}
        value={tempFilters.method}
        onChange={(v) => setTempFilters((p) => ({ ...p, method: v ?? null }))}
      >
        {["credit_card", "debit_card", "cash", "wallet"].map((m) => (
          <Select.Option key={m} value={m}>
            {t(`payments.method.${m}`)}
          </Select.Option>
        ))}
      </Select>

      {/* TYPE */}

      <Select
        allowClear
        placeholder={t("payments.filters.type")}
        value={tempFilters.type}
        onChange={(v) => setTempFilters((p) => ({ ...p, type: v ?? null }))}
      >
        {["subscription", "gift"].map((tpe) => (
          <Select.Option key={tpe} value={tpe}>
            {t(`payments.type.${tpe}`)}
          </Select.Option>
        ))}
      </Select>

      {/* DATE FROM */}

      <DatePicker
        placeholder={t("payments.filters.dateFrom")}
        value={tempFilters.dateFrom ? dayjs(tempFilters.dateFrom) : null}
        onChange={(d) =>
          setTempFilters((p) => ({
            ...p,

            dateFrom: d ? d.toISOString() : null,
          }))
        }
        style={{ width: "100%" }}
      />

      {/* DATE TO */}

      <DatePicker
        placeholder={t("payments.filters.dateTo")}
        value={tempFilters.dateTo ? dayjs(tempFilters.dateTo) : null}
        onChange={(d) =>
          setTempFilters((p) => ({ ...p, dateTo: d ? d.toISOString() : null }))
        }
        style={{ width: "100%" }}
      />

      {/* ACTIONS */}
      <Space style={{ justifyContent: "flex-end", width: "100%" }}>
        <Button
          onClick={() =>
            setTempFilters({
              status: undefined,
              method: undefined,
              type: undefined,
              clientId: undefined,
              eventId: undefined, // Reset eventId

              search: "",
              dateFrom: null,
              dateTo: null,
            })
          }
        >
          {t("actions.reset")}
        </Button>

        <Button
          type="primary"
          onClick={() => {
            setPage(0);
            setFilters((p) => ({ ...p, ...tempFilters }));
            hide();
          }}
        >
          {t("actions.apply")}
        </Button>
      </Space>
    </Space>
  );

  return (
    <Popover
      content={advancedFiltersContent}
      trigger="click"
      placement="bottomRight"
      open={open}
      onOpenChange={handleOpenChange}
    >
      <MyButtonPrimary>{t("common.filter")}</MyButtonPrimary>
    </Popover>
  );
};

export default Payments;
