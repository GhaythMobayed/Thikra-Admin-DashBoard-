import React, { useEffect, useState } from "react";
import {
  Col,
  Form,
  Table,
  Typography,
  Row,
  Select,
  Tag,
  Space,
  Popover,
  Button,
} from "antd";
import { EditOutlined, EyeOutlined } from "@ant-design/icons";
import { useLanguage } from "../../redux/ApiStorage";
import { useMessage } from "../../utils/UtilMessage";
import WithdrawRequestsActions from "../../actions/WithdrawRequestsActions";
import RoleActions from "../../actions/RoleActions";
import ChangeWithdrawRequestModal from "./ChangeWithdrawRequestModal";
import ShowWithdrawRequestModal from "./ShowWithdrawRequestModal";
import MyForm from "../../components/myForm/MyForm";
import TableButton from "../../components/tableButton/TableButton";
import UtilDate from "../../utils/UtilDate";
import { useTranslation } from "react-i18next";
import MyButtonPrimary from "../../components/myButtonPrimary/MyButtonPrimary";
import SelectClients from "../../components/selects/selectClients/SelectClients";
import "../payments/Payments.scss";



const WithdrawRequests = () => {
  const [language] = useLanguage();
  const { showError } = useMessage();
  const [form] = Form.useForm();
  const { t } = useTranslation();

  // ================= PAGINATION =================
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [total, setTotal] = useState(0);

  // ================= DATA =================
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);

  // ================= FILTERS =================
  const [filters, setFilters] = useState({
    status: null,
    clientId: null,
  });

  const [tempFilters, setTempFilters] = useState(filters);

  // ================= MODALS =================
  const [requestToUpdate, setRequestToUpdate] = useState(null);
  const [requestToShow, setRequestToShow] = useState(null);

  // ================= API =================
  const getWithdrawRequests = async () => {
    setLoading(true);
    try {
      const params = {
        page: page + 1,
        size,
        status: filters.status,
        clientId: filters.clientId,
      };

      const result = await WithdrawRequestsActions.get(params);
      console.log("getWithdrawRequests result", result);
      if (result.success) {
        setList(result.data);
        setTotal(result.meta.total);
      } else {
        showError(t("common.messages.error"));
        console.log("error in getWithdrawRequests", result.message);
      }
    } catch (err) {
      showError(t("common.messages.error"));
    }
    setLoading(false);
  };

  // ======= KEEPING isMount LOGIC AS REQUESTED =======
  let isMount = true;
  useEffect(() => {
    if (isMount) {
      getWithdrawRequests();
    }

    return () => {
      isMount = false;
    };
  }, [page, size, language, filters]);

  return (
    <div className="Payment-container">
      <WithdrawRequestsHeader
        props={{
          form,
          children: (
            <WithdrawRequestsFilters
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

      <WithdrawRequestsTable
        props={{
          loading,
          list,
          page,
          size,
          total,
          setPage,
          setSize,
          setRequestToUpdate,
          setRequestToShow,
        }}
      />

      {requestToUpdate && (
        <ChangeWithdrawRequestModal
          requestToUpdate={requestToUpdate}
          setRequestToUpdate={setRequestToUpdate}
          onSuccess={getWithdrawRequests}
        />
      )}

      {requestToShow && (
        <ShowWithdrawRequestModal
          idWithdrawRequestToShow={requestToShow}
          setWithdrawRequestToShow={setRequestToShow}
        />
      )}
    </div>
  );
};

/* ================= HEADER ================= */

const WithdrawRequestsHeader = ({ props }) => {
  const { form, children } = props;
  const { t } = useTranslation();

  return (
    <MyForm layout="vertical" form={form}>
      <Row gutter={[10, 10]}>
        <Col span={24}>
          <Row justify="space-between">
            <Typography.Title level={5}>
              {t("withdrawRequests.title")}
            </Typography.Title>
            <Col>{children}</Col>
          </Row>
        </Col>
      </Row>
    </MyForm>
  );
};

/* ================= FILTERS ================= */

const WithdrawRequestsFilters = ({ props }) => {
  const { setFilters, setTempFilters, tempFilters, setPage } = props;
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  const hide = () => setOpen(false);

  const content = (
    <Space orientation="vertical" style={{ width: 260 }}>
      {/* CLIENT SELECT */}
      <SelectClients
        withoutForm
        allowClear
        placeholder={t("withdrawRequests.filters.searchClientId")}
        value={tempFilters.clientId ?? undefined}
        onChange={(v) =>
          setTempFilters((prev) => ({
            ...prev,
            clientId: v ?? null,
          }))
        }
      />

      {/* STATUS SELECT */}
      <Select
        allowClear
        placeholder={t("withdrawRequests.filters.status")}
        value={tempFilters.status}
        onChange={(v) =>
          setTempFilters((prev) => ({
            ...prev,
            status: v ?? null,
          }))
        }
      >
        <Select.Option value="1">
          {t("withdrawRequests.status.draft")}
        </Select.Option>
        <Select.Option value="2">
          {t("withdrawRequests.status.active")}
        </Select.Option>
      </Select>

      {/* ACTIONS */}
      <Space style={{ justifyContent: "flex-end", width: "100%" }}>
        <Button
          onClick={() =>
            setTempFilters({
              status: undefined,
              clientId: undefined,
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
      content={content}
      trigger="click"
      placement="bottomRight"
      open={open}
      onOpenChange={(v) => setOpen(v)}
    >
      <MyButtonPrimary>{t("common.filter")}</MyButtonPrimary>
    </Popover>
  );
};

/* ================= TABLE ================= */

const WithdrawRequestsTable = ({ props }) => {
  const {
    loading,
    list,
    page,
    size,
    total,
    setPage,
    setSize,
    setRequestToUpdate,
    setRequestToShow,
  } = props;

  const { t } = useTranslation();

  const columns = [
    {
      title: t("withdrawRequests.table.clientName"),
      dataIndex: "clientName",
    },
    {
      title: t("withdrawRequests.table.amount"),
      dataIndex: "amount",
      render: (price) => (
        <Typography.Text type="success">${price}</Typography.Text>
      ),
    },
    {
      title: t("withdrawRequests.table.status"),
      dataIndex: "status",
      render: (status) => (
        <Tag
          color={
            status === WithdrawRequestsActions.withdrawRequestStatus.ACTIVE
              ? "green"
              : "red"
          }
        >
          {t(
            `withdrawRequests.status.${WithdrawRequestsActions.returnStatusLabel(
              status,
            )}`,
          )}
        </Tag>
      ),
    },
    {
      title: t("withdrawRequests.table.clientNotes"),
      dataIndex: "clientNotes",
    },
    {
      title: t("withdrawRequests.table.adminNotes"),
      dataIndex: "adminNotes",
    },
    {
      title: t("withdrawRequests.table.createdAt"),
      dataIndex: "createdAt",
      render: (date) => (date ? UtilDate.formatDate(date) : "-"),
    },
    {
      title: t("withdrawRequests.table.updatedAt"),
      dataIndex: "updatedAt",
      render: (date) => (date ? UtilDate.formatDate(date) : "-"),
    },
    {
      title: t("withdrawRequests.table.completedAt"),
      dataIndex: "completedAt",
      render: (date) => (date ? UtilDate.formatDate(date) : "-"),
    },
    {
      title: t("withdrawRequests.table.actions"),
      align: "center",
      render: (_, record) => (
        <Space size="middle">
          <Typography.Text
            copyable={{ text: record?.clientId, tooltips: [t("actions.copyClientID"), t("actions.coped")] }}
          />

          <TableButton
            hidden={ !RoleActions.getIfUserHavePermission(RoleActions.PERMISSIONS.WITHDRAW_REQUEST.GET)}

            icon={<EyeOutlined />}
            title={t("actions.viewDetails")}
            iconColor="var(--text--secondary)"
            backgroundColor="var(--secondary)"
            onClick={() => setRequestToShow(record.id)}
          />
          <TableButton
           hidden={ !RoleActions.getIfUserHavePermission(RoleActions.PERMISSIONS.WITHDRAW_REQUEST.CHANGE_STATUS)}
            icon={<EditOutlined />}
            title={t("actions.changeStatus")}
            iconColor="var(--blue--content)"
            backgroundColor="var(--blue--surface)"
            onClick={() => setRequestToUpdate(record)}
          />
        </Space>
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

export { WithdrawRequests };
