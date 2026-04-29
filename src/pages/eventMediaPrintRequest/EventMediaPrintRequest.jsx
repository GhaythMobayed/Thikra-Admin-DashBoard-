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
  Button,
  Popover,
  Tooltip,
  Popconfirm,
} from "antd";
import { EyeOutlined, EditOutlined, StopOutlined } from "@ant-design/icons";
import { TbStatusChange } from "react-icons/tb";
import { useTranslation } from "react-i18next";
import UtilDate from "../../utils/UtilDate";
import { useLanguage } from "../../redux/ApiStorage";
import { useMessage } from "../../utils/UtilMessage";
import { getStatusColor } from "../../utils/StatusColor.js";
import RoleActions from "../../actions/RoleActions.js";
import EventMediaPrintRequestActions from "../../actions/EventMediaPrintRequestActions.js";
import MyButtonPrimary from "../../components/myButtonPrimary/MyButtonPrimary";
import TableButton from "../../components/tableButton/TableButton";
import SelectClients from "../../components/selects/selectClients/SelectClients";
import SelectEvent from "../../components/selects/selectEvent/SelectEvent.jsx";
import EventMediaPrintRequestModal from "./EventMediaPrintRequestModal.jsx";

const EventMediaPrintRequests = () => {
  const [language] = useLanguage();
  const { showError, showSuccess } = useMessage();
  const [form] = Form.useForm();
  const { t } = useTranslation();

  // ================= STATE =================
  const [open, setOpen] = useState(false);
  const [showOpen, setShowOpen] = useState(false);
  const [editID, setEditID] = useState(null);
  const [showID, setShowID] = useState(null);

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
    eventId: null,
    clientId: null,
  });
  const [tempFilters, setTempFilters] = useState(filters);

  // ================= API CALL =================
  const getList = async () => {
    setLoading(true);
    const params = {
      page: page + 1,
      size,
      ...filters,
    };

    try {
      const result = await EventMediaPrintRequestActions.get(params);
      console.log(result);
      if (result.success) {
        setList(result.data);
        setTotal(result.meta?.total || 0);
      } else {
        showError(t("common.messages.error"));
      }
    } catch (err) {
      showError(t("common.messages.error"));
    } finally {
      setLoading(false);
    }
  };

  const handleNextStatus = async (id) => {
    setLoading(true);

    const result = await EventMediaPrintRequestActions.updateStatus({}, id);
    console.log(result);
    if (result.success) {
      showSuccess(t("common.messages.success"));
      getList();
    } else {
      showError(t("common.messages.error"));
    }

    setLoading(false);
  };

  let isMount = true;
  useEffect(() => {
    if (isMount) {
      getList();
    }
    return () => {
      isMount = false;
    };
  }, [page, size, language, filters]);

  return (
    <div className="EventMediaPrintRequests-container">
      <EventMediaPrintRequestModal
        open={showOpen}
        setOpen={setShowOpen}
        id={showID}
        setId={setShowID}
      />

      <EventMediaPrintRequestHeader>
        <EventMediaPrintRequestFilters
          props={{
            tempFilters,
            setTempFilters,
            setFilters,
            setPage,
          }}
        />
      </EventMediaPrintRequestHeader>

      <EventMediaPrintRequestTable
        props={{
          list,
          loading,
          page,
          size,
          total,
          setPage,
          setSize,
          setOpen,
          setEditID,
          setShowOpen,
          setShowID,
          handleNextStatus,
        }}
      />
    </div>
  );
};

const EventMediaPrintRequestHeader = ({ children }) => {
  const { t } = useTranslation();
  return (
    <Row
      gutter={[10, 10]}
      justify="space-between"
      align="middle"
      style={{ marginBottom: 16 }}
    >
      <Col>
        <Typography.Title level={5}>
          {t("eventMediaPrintRequest.title")}
        </Typography.Title>
      </Col>
      <Col>{children}</Col>
    </Row>
  );
};

const EventMediaPrintRequestFilters = ({ props }) => {
  const { tempFilters, setTempFilters, setFilters, setPage } = props;
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  const filterContent = (
    <Space direction="vertical" style={{ width: 260 }}>
      {/* STATUS SELECT */}
      <Select
        allowClear
        style={{ width: "100%" }}
        placeholder={t("eventMediaPrintRequest.filters.status")}
        value={tempFilters.status}
        onChange={(v) => setTempFilters((p) => ({ ...p, status: v ?? null }))}
      >
        <Select.Option value="pending">
          {t("eventMediaPrintRequest.filters.pending")}
        </Select.Option>
        <Select.Option value="approved">
          {t("eventMediaPrintRequest.filters.approved")}
        </Select.Option>
        <Select.Option value="rejected">
          {t("eventMediaPrintRequest.filters.rejected")}
        </Select.Option>
      </Select>

      {/* EVENT SELECT */}
      <SelectEvent
        withoutForm
        allowClear
        placeholder={t("eventMediaPrintRequest.filters.eventId")}
        value={tempFilters.eventId}
        onChange={(v) => setTempFilters((p) => ({ ...p, eventId: v ?? null }))}
      />

      {/* CLIENT SELECT */}
      <SelectClients
        withoutForm
        allowClear
        placeholder={t("eventMediaPrintRequest.filters.clientId")}
        value={tempFilters.clientId}
        onChange={(v) => setTempFilters((p) => ({ ...p, clientId: v ?? null }))}
      />

      {/* ACTIONS */}
      <Row justify="end" gutter={8}>
        <Col>
          <Button
            onClick={() =>
              setTempFilters({
                status: null,
                eventId: null,
                clientId: null,
              })
            }
          >
            {t("actions.reset")}
          </Button>
        </Col>
        <Col>
          <Button
            type="primary"
            onClick={() => {
              setPage(0);
              setFilters(tempFilters);
              setVisible(false);
            }}
          >
            {t("actions.apply")}
          </Button>
        </Col>
      </Row>
    </Space>
  );

  return (
    <Popover
      content={filterContent}
      trigger="click"
      placement="bottomRight"
      open={visible}
      onOpenChange={setVisible}
    >
      <MyButtonPrimary>{t("common.filter")}</MyButtonPrimary>
    </Popover>
  );
};

const EventMediaPrintRequestTable = ({ props }) => {
  const {
    list,
    loading,
    page,
    size,
    total,
    setPage,
    setSize,
    setOpen,
    setEditID,
    setShowOpen,
    setShowID,
    handleNextStatus,
  } = props;
  const { t } = useTranslation();
  function findNextStatus(current) {
    const statusValues = [
      "pending",
      "processing",
      "printed",
      "shipped",
      "delivered",
      "completed",
    ];
    const currentIndex = statusValues.indexOf(current);
    if (currentIndex === -1 || currentIndex === statusValues.length - 1) {
      return null; // No next status
    }
    return statusValues[currentIndex + 1];
  }

  const columns = [
    {
      title: t("eventMediaPrintRequest.table.event"),
      dataIndex: "eventName",
      key: "eventName",
      render: (text) => <strong>{text}</strong>,
    },
    {
      title: t("eventMediaPrintRequest.table.client"),
      dataIndex: "clientName",
      key: "clientName",
    },
    {
      title: t("eventMediaPrintRequest.table.status"),
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color={getStatusColor(status)}>{status?.toUpperCase()}</Tag>
      ),
    },
    {
      title: t("eventMediaPrintRequest.table.numberOfPhotos"),
      dataIndex: "numberOfPhotos",
      key: "numberOfPhotos",
    },
    {
      title: t("eventMediaPrintRequest.table.createdAt"),
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => UtilDate.formatDate(date),
    },
    {
      title: t("eventMediaPrintRequest.table.actions"),
      key: "actions",
      align: "center",
      render: (_, record) => (
        <Space size="middle">
          <Typography.Text
            copyable={{
              text: record?.clientId,
              tooltips: [t("actions.copyClientID"), t("actions.coped")],
            }}
          />
          <Typography.Text
            copyable={{
              text: record?.eventId,
              tooltips: [t("actions.copyEventID"), t("actions.coped")],
            }}
          />
          <TableButton
            icon={<EyeOutlined />}
            title={t("actions.viewDetails")}
            iconColor="var(--text--secondary)"
            backgroundColor="var(--secondary)"
            hidden={
              !RoleActions.getIfUserHavePermission(
                RoleActions.PERMISSIONS.EVENT_MEDIA_PRINT_REQUEST.GET,
              )
            }
            onClick={() => {
              setShowOpen(true);
              setShowID(record.id);
            }}
          />
          <Tooltip title={t("actions.nextStatus")}>
            <Popconfirm
              title={t("eventMediaPrintRequest.confirmChange", {
                current: t(`eventMediaPrintRequest.status.${record.status}`),
                next: t(
                  `eventMediaPrintRequest.status.${findNextStatus(record.status)}`,
                ),
              })}
              onConfirm={() => {
                handleNextStatus(record.id);
              }}
              okText={t("common.yes")}
              cancelText={t("common.no")}
            >
              <TableButton
                hidden={
                  !RoleActions.getIfUserHavePermission(
                    RoleActions.PERMISSIONS.EVENT_MEDIA_PRINT_REQUEST
                      .CHANGE_STATUS,
                  )
                }
                icon={<TbStatusChange />}
                title={t("actions.nextStatus")}
                iconColor="var(--blue--content)"
                backgroundColor="var(--blue--surface)"
                onClick={() => {
                  setOpen(true);
                  setEditID(record.id);
                }}
              />
            </Popconfirm>
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <Table
      loading={loading}
      columns={columns}
      dataSource={list}
      rowKey="id"
      scroll={{
        x: "max-content",
        y: "calc(100vh - 300px)",
        scrollToFirstRowOnChange: true,
      }}
      pagination={{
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
  );
};

export { EventMediaPrintRequests };
