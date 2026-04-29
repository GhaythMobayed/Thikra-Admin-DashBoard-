import React, { useEffect, useState } from "react";
import {
  Col,
  Row,
  Spin,
  Table,
  Tag,
  Typography,
  Modal,
  Select,
  Space,
  Descriptions,
  Button,
  Popover,
  Avatar,
} from "antd";
import { EyeOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import dayjs from "dayjs";
import TicketsActions from "../../actions/TicketsActions";
import { useMessage } from "../../utils/UtilMessage";
import TableButton from "../../components/tableButton/TableButton";
import EditTicketModal from "./EditTicketModal";
import MyButtonPrimary from "../../components/myButtonPrimary/MyButtonPrimary";
import { getImageUrl } from "../../utils";

const Tickets = () => {
  const { t } = useTranslation();
  const { showError } = useMessage();

  // ================= PAGINATION =================
  const [page, setPage] = useState(0); // Standardizing to 0-based
  const [size, setSize] = useState(10);
  const [total, setTotal] = useState(0);

  // ================= DATA & UI =================
  const [loading, setLoading] = useState(false);
  const [ticketsList, setTicketsList] = useState([]);
  const [ticketToView, setTicketToView] = useState(null);

  // ================= FILTERS =================
  const [filters, setFilters] = useState({
    status: null,
    type: null,
    clientId: null,
  });
  const [tempFilters, setTempFilters] = useState(filters);

  // ================= API =================
  const getList = async () => {
    setLoading(true);
    try {
      const params = {
        page: page + 1,
        size: size,
        ...filters,
      };
      const result = await TicketsActions.list(params);
      if (result.success) {
        setTicketsList(result.data);
        setTotal(result.meta.total);
        console.log("Fetched Tickets:", result.data);
      } else {
        showError(t("common.messages.error"));
      }
    } catch (error) {
      showError(t("common.messages.error"));
    } finally {
      setLoading(false);
    }
  };

  let isMount = true;
  useEffect(() => {
    if (isMount) {
      getList();
    }
    return () => {
      isMount = false;
    };
  }, [page, size, filters]);

  return (
    <div className="Tickets-container">
      <TicketsHeader>
        <TicketsFilters
          props={{
            tempFilters,
            setTempFilters,
            setFilters,
            setPage,
          }}
        />
      </TicketsHeader>

      <Spin spinning={loading}>
        <TicketsTable
          props={{
            ticketsList,
            page,
            size,
            total,
            setPage,
            setSize,
            setTicketToView,
            getList,
          }}
        />
      </Spin>

      <TicketViewModal
        ticket={ticketToView}
        onClose={() => setTicketToView(null)}
      />
    </div>
  );
};

const TicketsHeader = ({ children }) => {
  const { t } = useTranslation();
  return (
    <Row justify="space-between" align="middle" style={{ marginBottom: 16 }}>
      <Col>
        <Typography.Title level={4}>{t("tickets.tickets")}</Typography.Title>
      </Col>
      <Col>{children}</Col>
    </Row>
  );
};

const TicketsFilters = ({ props }) => {
  const { tempFilters, setTempFilters, setFilters, setPage } = props;
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  const statusOptions = [
    { value: "1", label: t("tickets.open") },
    { value: "2", label: t("tickets.inProgress") },
    { value: "3", label: t("tickets.closed") },
  ];

  const typeOptions = [
    { value: "1", label: t("tickets.suggestion") },
    { value: "2", label: t("tickets.complaint") },
    { value: "3", label: t("tickets.inquiry") },
  ];

  const filterContent = (
    <Space direction="vertical" style={{ width: 260 }}>
      {/* STATUS FILTER */}
      <Select
        placeholder={t("tickets.filterByStatus")}
        style={{ width: "100%" }}
        allowClear
        value={tempFilters.status}
        options={statusOptions}
        onChange={(v) => setTempFilters((p) => ({ ...p, status: v ?? null }))}
      />

      {/* TYPE FILTER */}
      <Select
        placeholder={t("tickets.filterByType")}
        style={{ width: "100%" }}
        allowClear
        value={tempFilters.type}
        options={typeOptions}
        onChange={(v) => setTempFilters((p) => ({ ...p, type: v ?? null }))}
      />

      {/* ACTIONS */}
      <Row justify="end" gutter={8}>
        <Col>
          <Button
            onClick={() =>
              setTempFilters({ status: null, type: null, clientId: null })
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

const TicketsTable = ({ props }) => {
  const {
    ticketsList,
    page,
    size,
    total,
    setPage,
    setSize,
    setTicketToView,
    getList,
  } = props;

  const { t } = useTranslation();
  const { Text } = Typography;

  const columns = [
    // 🔹 TITLE
    {
      key: "title",
      title: t("tickets.title"),
      dataIndex: "title",
      width: 180,
      render: (value) => <Text strong>{value || "-"}</Text>,
    },

    // 🔹 DESCRIPTION
    {
      key: "description",
      title: t("tickets.description"),
      dataIndex: "description",
      width: 250,
      render: (value) => (
        <Text ellipsis={{ tooltip: value }}>{value || "-"}</Text>
      ),
    },

    // 🔹 CLIENT
    {
      key: "client",
      title: t("tickets.client"),
      width: 220,
      render: (_, record) => <Text strong>{record?.client?.name || "-"}</Text>,
    },

    // 🔹 CREATED DATE
    {
      key: "createdAt",
      title: t("tickets.createdAt"),
      dataIndex: "createdAt",
      width: 180,
      render: (value) => (
        <Text type="secondary">
          {dayjs(value).format("MMM D, YYYY h:mm A")}
        </Text>
      ),
    },

    // 🔹 STATUS
    {
      key: "status",
      title: t("tickets.status"),
      width: 130,
      render: (_, record) => (
        <Tag color={TicketsActions.returnStatusColor(t, record.status)}>
          {TicketsActions.returnStatusLabel(t, record.status)}
        </Tag>
      ),
    },

    // 🔹 media
    {
      key: "media",
      title: t("tickets.media"),
      width: 120,
      render: (_, record) => <Text strong>{record?.media.length || 0}</Text>,
    },

    // 🔹 ACTIONS
    {
      key: "actions",
      title: t("tickets.actions"),
      width: 150,
      render: (_, record) => (
        <Space size={"middle"}>
          <Typography.Text
            copyable={{ text: record?.client?.id, tooltips: [t("actions.copyClientID"), t("actions.coped")] }}
          />
          <TableButton
            icon={<EyeOutlined />}
            title={t("actions.viewDetails")}
            iconColor="var(--text--secondary)"
            backgroundColor="var(--secondary)"
            onClick={() => setTicketToView(record)}
          />

          <EditTicketModal onSuccess={() => getList()} record={record} />
        </Space>
      ),
    },
  ];

  return (
    <Table
      scroll={{
        x: "max-content",
        y: "calc(100vh - 300px)",
        scrollToFirstRowOnChange: true,
      }}
      dataSource={ticketsList}
      columns={columns}
      rowKey="id"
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

const TicketViewModal = ({ ticket, onClose }) => {
  const { t } = useTranslation();
  if (!ticket) return null;

  return (
    <Modal
      title={t("tickets.viewTicketDetails")}
      open={Boolean(ticket)}
      onCancel={onClose}
      footer={[
        <MyButtonPrimary key="close" onClick={onClose}>
          {t("tickets.close")}
        </MyButtonPrimary>,
      ]}
      size={700}
      styles={{ body: { padding: 24 } }}
    >
      <Descriptions bordered column={1} size="small">
        {/* TITLE */}
        {ticket.title && (
          <Descriptions.Item label={t("tickets.title")}>
            {ticket.title}
          </Descriptions.Item>
        )}

        {/* DESCRIPTION */}
        {ticket.description && (
          <Descriptions.Item label={t("tickets.description")}>
            {ticket.description}
          </Descriptions.Item>
        )}

        {/* REPLY */}
        {ticket.reply && (
          <Descriptions.Item label={t("tickets.reply")}>
            {ticket.reply}
          </Descriptions.Item>
        )}

        {/* CLIENT */}
        {ticket.client && (ticket.client.name || ticket.client.phone) && (
          <Descriptions.Item label={t("tickets.client")}>
            <Space>
              {ticket.client.icon && (
                <Avatar src={getImageUrl(ticket.client.icon)} />
              )}

              <Space orientation="vertical" size={0}>
                {ticket.client.name && (
                  <Typography.Text strong>{ticket.client.name}</Typography.Text>
                )}
                {ticket.client.phone && (
                  <Typography.Text type="secondary">
                    {ticket.client.phone}
                  </Typography.Text>
                )}
              </Space>
            </Space>
          </Descriptions.Item>
        )}

        {/* STATUS */}
        {ticket.status && (
          <Descriptions.Item label={t("tickets.status")}>
            <Tag color={TicketsActions.returnStatusColor(t, ticket.status)}>
              {TicketsActions.returnStatusLabel(t, ticket.status)}
            </Tag>
          </Descriptions.Item>
        )}

        {/* TYPE */}
        {ticket.type && (
          <Descriptions.Item label={t("tickets.type")}>
            {TicketsActions.returnTypeLabel(t, ticket.type) || "-"}
          </Descriptions.Item>
        )}

        {/* CREATED AT */}
        {ticket.createdAt && (
          <Descriptions.Item label={t("tickets.createdAt")}>
            {dayjs(ticket.createdAt).format("MMM D, YYYY h:mm A")}
          </Descriptions.Item>
        )}

        {/* UPDATED AT */}
        {ticket.updatedAt && (
          <Descriptions.Item label={t("tickets.updatedAt")}>
            {dayjs(ticket.updatedAt).format("MMM D, YYYY h:mm A")}
          </Descriptions.Item>
        )}

        {/* MEDIA */}
        {ticket.media?.length > 0 && (
          <Descriptions.Item label={t("tickets.media")}>
            <Space wrap>
              {ticket.media.map((item, index) => (
                <Image
                  key={item.id || index}
                  width={75}
                  height={75}
                  style={{
                    objectFit: "cover",
                    borderRadius: 6,
                    border: "1px solid var(--border--default)",
                  }}
                  src={getImageUrl(item.id)}
                  preview={{
                    mask: `#${index + 1}`,
                  }}
                />
              ))}
            </Space>
          </Descriptions.Item>
        )}

        {/* SUBSCRIPTION */}
        {ticket.subscription && (
          <Descriptions.Item label={t("tickets.subscription")}>
            {JSON.stringify(ticket.subscription)}
          </Descriptions.Item>
        )}
      </Descriptions>
    </Modal>
  );
};

export default Tickets;
