import { useEffect, useState } from "react";
import {
  Button,
  Col,
  Popconfirm,
  Row,
  Select,
  Space,
  Table,
  Tag,
  Typography,
} from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  SendOutlined,
  StopOutlined,
} from "@ant-design/icons";
import { IoMdArchive } from "react-icons/io";
import { useTranslation } from "react-i18next";
import UtilDate from "../../utils/UtilDate";
import { RiUserReceivedFill } from "react-icons/ri";
import NotificationCampaignsActions from "../../actions/NotificationCampaignsActions";
import RoleActions from "../../actions/RoleActions.js";
import NotificationCampaignsAddModal from "./NotificationCampaignsAddModal";
import { useMessage } from "../../utils/UtilMessage";
import TableButton from "../../components/tableButton/TableButton";
import "./NotificationCampaigns.scss";
import NotificationCampaignsEditModal from "./NotificationCampaignsEditModal";
const NotificationCampaigns = () => {
  const [loading, setLoading] = useState(false);
  const [list, setList] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [status, setStatus] = useState(null);
  const [isEdit, setIsEdit] = useState(null);
  const [recipientsCount, setRecipientsCount] = useState(null);
  const [editObject, setEditObject] = useState(null);
  const { showError, showSuccess } = useMessage();
  const statusOptions = ["draft", "scheduled", "sent", "cancelled", "archived"];
  const { t } = useTranslation();

  //==============DONE===========
  const getNotificationCampaignsList = async () => {
    setLoading(true);
    try {
      const params = {
        page: page,
        size: size,
        status: status,
      };

      const result = await NotificationCampaignsActions.getList(params);
      console.log("notification result", result);
      console.log("notification params", params);

      if (result.success) {
        setList(result.data);
        setTotal(result.meta.total);
      } else {
        showError(t("common.messages.error"));
        console.log(
          "error in changing status edit event medial print request ",
          result.message,
        );
      }
    } catch (err) {
      showError(t("common.messages.error"));
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (record) => {
    setLoading(true);
    let result = await NotificationCampaignsActions.delete(record.id);
    if (result.success) {
      getNotificationCampaignsList();
      showSuccess(t("common.messages.success"));
    } else {
      showError(t("common.messages.error"));
      console.log("error in deleting notification campaign ", result.message);
    }

    setLoading(false);
  };

  const handleEdit = async (record) => {
    setIsEdit(true);
    setEditObject(record);
  };
  const handleRecipientsCount = async (record) => {
    setRecipientsCount(true);
    setEditObject(record);
  };
  const handleSend = async (record) => {
    setLoading(true);
    let result = await NotificationCampaignsActions.send(record.id);
    if (result.success) {
      getNotificationCampaignsList();
      showSuccess(t("common.messages.success"));
    } else {
      showError(t("common.messages.error"));
      console.log("error in sending notification campaign ", result.message);
    }

    setLoading(false);
  };
  const handleCancel = async (record) => {
    setLoading(true);
    let result = await NotificationCampaignsActions.cancel(record.id);
    if (result.success) {
      getNotificationCampaignsList();
      showSuccess(t("common.messages.success"));
    } else {
      showError(t("common.messages.error"));
      console.log(
        "error in handle cancel NotificationCampaigns ",
        result.message,
      );
    }

    setLoading(false);
  };

  const handleArchive = async (record) => {
    setLoading(true);
    let result = await NotificationCampaignsActions.archive(record.id);
    if (result.success) {
      getNotificationCampaignsList();
      showSuccess(t("common.messages.success"));
    } else {
      showError(t("common.messages.error"));
      console.log("error in archiving notification campaign ", result.message);
    }

    setLoading(false);
  };

  //================API render GET============

  let isMount = true;
  useEffect(() => {
    if (isMount) {
      getNotificationCampaignsList();
    }

    return () => {
      isMount = false;
    };
  }, [page, status]);
  //[page, size, language, filters]);

  //==========================================

  //==============columns=====================
  const columns = [
    {
      title: t("notificationCampaigns.fields.title"),
      dataIndex: "title",
      key: "title",
      render: (text) => <strong>{text}</strong>,
    },
    {
      title: t("notificationCampaigns.fields.body"),
      dataIndex: "body",
      key: "body",
      ellipsis: true,
    },
    {
      title: t("notificationCampaigns.fields.status"),
      dataIndex: "status",
      key: "status",
      render: (status) => {
        const color =
          status === "draft"
            ? "blue"
            : status === "scheduled"
              ? "gold"
              : status === "sent"
                ? "green"
                : status === "cancelled"
                  ? "red"
                  : status === "archived"
                    ? "gold"
                    : "gray";
        return (
          <Tag color={color}>
            {t(`notificationCampaigns.statuses.${status}`)}
          </Tag>
        );
      },
    },
    {
      title: t("notificationCampaigns.fields.targetingType"),
      dataIndex: "targetingType",
      key: "targetingType",
    },
    {
      title: t("notificationCampaigns.fields.city"),
      dataIndex: ["targetingCriteria", "city"],
      key: "city",
    },
    {
      title: t("notificationCampaigns.fields.totalRecipients"),
      dataIndex: "totalRecipients",
      key: "totalRecipients",
    },
    {
      title: t("notificationCampaigns.fields.scheduledAt"),
      dataIndex: "scheduledAt",
      key: "scheduledAt",
      render: (date) => UtilDate.formatDate(date),
    },
    {
      title: t("notificationCampaigns.fields.createdAt"),
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => UtilDate.formatDate(date),
    },
    {
      title: t("common.actions"),
      key: "actions",
      align: "center",
      render: (_, record) => (
        <Space size="middle">
          {/* Send */}
          <Popconfirm
            title={t("notificationCampaigns.confirm.send")}
            onConfirm={() => handleSend(record)}
          >
            <TableButton
            hidden={ !RoleActions.getIfUserHavePermission(RoleActions.PERMISSIONS.NOTIFICATION_CAMPAIGN.SEND)}
              icon={<SendOutlined />}
              title={t("actions.send")}
              onClick={(e) => e.stopPropagation()}
              iconColor="var(--blue--content)"
              backgroundColor="var(--blue--surface)"
              click
            />
          </Popconfirm>

          {/* Edit — NO confirmation */}
          <TableButton
            hidden={
              !RoleActions.getIfUserHavePermission(
                RoleActions.PERMISSIONS.NOTIFICATION_CAMPAIGN.UPDATE
              )
            }
            icon={<EditOutlined />}
            title={t("actions.edit")}
            onClick={() => handleEdit(record)}
            iconColor="var(--blue--content)"
            backgroundColor="var(--blue--surface)"
          />

          {/* Archive */}
          <Popconfirm
            title={t("notificationCampaigns.confirm.archive")}
            onConfirm={() => handleArchive(record)}
          >
            <TableButton
            hidden={ !RoleActions.getIfUserHavePermission(RoleActions.PERMISSIONS.NOTIFICATION_CAMPAIGN.UPDATE)}
            icon={<IoMdArchive />}
            title={t("actions.archive")}
            onClick={(e) => e.stopPropagation()}
            iconColor="var(--text--secondary)"
            backgroundColor="var(--secondary)"
            />
          </Popconfirm>

          {/* Cancel */}
          <Popconfirm
            title={t("notificationCampaigns.confirm.cancel")}
            onConfirm={() => handleCancel(record)}
            >
            <TableButton
            hidden={ !RoleActions.getIfUserHavePermission(RoleActions.PERMISSIONS.NOTIFICATION_CAMPAIGN.UPDATE)}
            icon={<StopOutlined />}
            title={t("actions.cancel")}
            onClick={(e) => e.stopPropagation()}
            iconColor="var(--danger--content)"
            backgroundColor="var(--danger--surface)"
            />
          </Popconfirm>

          {/* Delete */}
          <Popconfirm
            title={t("notificationCampaigns.confirm.delete")}
            okType="danger" // 🔥 makes confirm button red
            onConfirm={() => handleDelete(record)}
            >
            <TableButton
            hidden={ !RoleActions.getIfUserHavePermission(RoleActions.PERMISSIONS.NOTIFICATION_CAMPAIGN.DELETE)}
              icon={<DeleteOutlined />}
              title={t("actions.delete")}
              onClick={(e) => e.stopPropagation()}
              iconColor="var(--danger--content)"
              backgroundColor="var(--danger--surface)"
            />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  //==========================================

  return (
    <div className="notificaiton-campaigns-container">
      <Row gutter={[10, 10]}>
        <Col xs={24} sm={24} md={12} lg={12} xl={12}>
          <Typography.Title level={5}>
            {t("notificationCampaigns.title")}:
          </Typography.Title>
        </Col>{" "}
        <Col xs={24} sm={12} md={6} lg={6} xl={6}>
          <NotificationCampaignsAddModal
            onSuccess={getNotificationCampaignsList}
          />
        </Col>
        <Col xs={24} sm={12} md={6} lg={6} xl={6}>
          <Select
            allowClear
            placeholder={t("notificationCampaigns.status")}
            onChange={(value) => {
              setPage(1);
              setStatus(value ?? null);
            }}
          >
            {statusOptions.map((status) => (
              <Select.Option key={status} value={status}>
                <span style={{ textTransform: "capitalize" }}>
                  {t(`notificationCampaigns.statuses.${status}`)}
                </span>
              </Select.Option>
            ))}
          </Select>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Table
            scroll={{
              x: "max-content",
              y: "calc(100vh - 300px)",
              scrollToFirstRowOnChange: true,
            }}
            loading={loading}
            columns={columns}
            dataSource={list}
            rowKey="id"
            pagination={{
              hideOnSinglePage: true,
              current: page,
              pageSize: size,
              total: total,
              showSizeChanger: true,
              onChange: (newPage, newSize) => {
                setPage(newPage);
                setSize(newSize);
              },
            }}
          />
        </Col>
      </Row>

      {isEdit && (
        <NotificationCampaignsEditModal
          isEdit={isEdit}
          setIsEdit={setIsEdit}
          editObject={editObject}
          setEditObject={setEditObject}
          onSuccess={getNotificationCampaignsList}
        />
      )}
    </div>
  );
};

export { NotificationCampaigns };
