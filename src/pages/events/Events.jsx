import React, { useEffect, useState } from "react";
import {
  Row,
  Col,
  Typography,
  Table,
  Select,
  DatePicker,
  Space,
  Button,
  Popover,
  Tag,
} from "antd";
import { EyeOutlined, EditOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import dayjs from "dayjs";
import "./Events.scss";

import UtilDate from "../../utils/UtilDate";
import { useLanguage } from "../../redux/ApiStorage";
import { useMessage } from "../../utils/UtilMessage";
import EventsActions from "../../actions/EventsActions";
import RoleActions from "../../actions/RoleActions";

import SelectClients from "../../components/selects/selectClients/SelectClients";
import SelectEventName from "../../components/selects/selectEvent/SelectEventName";
import TableButton from "../../components/tableButton/TableButton";

import ShowEventDetailsModal from "./ShowEventDetailsModal";
import ChangeStatusEventModal from "./ChangeStatusEventModal";

const Events = () => {
  const { t } = useTranslation();
  const [language] = useLanguage();
  const { showError } = useMessage();

  // ================= PAGINATION =================
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [total, setTotal] = useState(0);

  // ================= DATA =================
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  // ================= FILTERS =================
  const [filters, setFilters] = useState({
    status: null,
    search: "",
    clientId: null,
    startDateFrom: null,
    startDateTo: null,
  });

  const [tempFilters, setTempFilters] = useState(filters);

  const [eventToUpdate, setEventToUpdate] = useState(null);
  const [eventToShow, setEventToShow] = useState(null);

  // ================= API =================
  const getEventsList = async () => {
    setLoading(true);

    const params = {
      page: page + 1,
      size,
      ...filters,
      withTotals: false,
    };

    try {
      const result = await EventsActions.get(params);

      if (result.success) {
        setList(result.data);
        setTotal(result.total);
      } else {
        showError(t("common.messages.error"));
      }
    } catch (err) {
      showError(t("common.messages.error"));
    } finally {
      setLoading(false);
    }
  };
  let isMount = true;
  useEffect(() => {
    if (isMount) {
      getEventsList();
    }
    return () => {
      isMount = false;
    };
  }, [page, size, language, filters]);

  return (
    <div className="Events-container">
      <ChangeStatusEventModal
        open={open}
        setOpen={setOpen}
        eventToUpdate={eventToUpdate}
        setEventToUpdate={setEventToUpdate}
        onSuccess={getEventsList}
      />

      <ShowEventDetailsModal
        idEventToShow={eventToShow}
        setEventToShow={setEventToShow}
      />

      <EventsHeader>
        <EventsFilters
          props={{ tempFilters, setTempFilters, setFilters, setPage }}
        />
      </EventsHeader>

      <EventsTable
        setEventToUpdate={setEventToUpdate}
        props={{
          loading,
          list,
          page,
          size,
          total,
          setPage,
          setSize,
          setEventToShow,
          setEventToUpdate,
          setOpen,
        }}
      />
    </div>
  );
};

const EventsHeader = ({ children }) => {
  const { t } = useTranslation();

  return (
    <Row gutter={[10, 10]}>
      <Col span={24}>
        <Row justify="space-between">
          <Typography.Title level={5}>{t("events.title")}</Typography.Title>
          <Col>{children}</Col>
        </Row>
      </Col>
    </Row>
  );
};

const EventsFilters = ({ props }) => {
  const { tempFilters, setTempFilters, setFilters, setPage } = props;
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  const content = (
    <Row gutter={[0, 12]} style={{ width: 260 }}>
      {/* STATUS */}
      <Col span={24}>
        <Select
          allowClear
          placeholder={t("events.filters.status")}
          value={tempFilters.status}
          onChange={(v) => setTempFilters((p) => ({ ...p, status: v ?? null }))}
          style={{ width: "100%" }}
        >
          <Select.Option value="1">
            {t("events.statusOptions.draft")}
          </Select.Option>
          <Select.Option value="2">
            {t("events.statusOptions.active")}
          </Select.Option>
          <Select.Option value="3">
            {t("events.statusOptions.finished")}
          </Select.Option>
          <Select.Option value="4">
            {t("events.statusOptions.archived")}
          </Select.Option>
        </Select>
      </Col>

      {/* CLIENT SELECT */}
      <Col span={24}>
        <SelectClients
          withoutForm
          allowClear
          placeholder={t("events.filters.clientId")}
          value={tempFilters.clientId ?? undefined}
          onChange={(v) =>
            setTempFilters((p) => ({ ...p, clientId: v ?? null }))
          }
          style={{ width: "100%" }}
        />
      </Col>

      {/* EVENT SELECT */}
      <Col span={24}>
        <SelectEventName
          withoutForm
          allowClear
          placeholder={t("events.filters.search")}
          value={
            tempFilters.search === null || tempFilters.search === ""
              ? undefined
              : tempFilters.search
          }
          onChange={(v) => setTempFilters((p) => ({ ...p, search: v ?? null }))}
          style={{ width: "100%" }}
        />
      </Col>

      {/* START DATE FROM */}

      <Col span={24}>
        <DatePicker
          placeholder={t("events.filters.startDateFrom")}
          value={
            tempFilters.startDateFrom ? dayjs(tempFilters.startDateFrom) : null
          }
          onChange={(d) =>
            setTempFilters((p) => ({
              ...p,
              startDateFrom: d ? d.format("YYYY-MM-DD") : null,
            }))
          }
          style={{ width: "100%" }}
        />
      </Col>

      {/* START DATE TO */}
      <Col span={24}>
        <DatePicker
          placeholder={t("events.filters.startDateTo")}
          value={
            tempFilters.startDateTo ? dayjs(tempFilters.startDateTo) : null
          }
          onChange={(d) =>
            setTempFilters((p) => ({
              ...p,
              startDateTo: d ? d.format("YYYY-MM-DD") : null,
            }))
          }
          style={{ width: "100%" }}
        />
      </Col>

      {/* ACTIONS */}
      <Col span={24}>
        <Row justify="end" gutter={8}>
          <Col>
            <Button
              onClick={() =>
                setTempFilters({
                  status: null,
                  search: "",
                  clientId: null,
                  eventId: null,
                  startDateFrom: null,
                  startDateTo: null,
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
                setOpen(false);
              }}
            >
              {t("actions.apply")}
            </Button>
          </Col>
        </Row>
      </Col>
    </Row>
  );

  return (
    <Popover
      content={content}
      trigger="click"
      placement="bottomRight"
      open={open}
      onOpenChange={setOpen}
    >
      <Button type="primary">{t("common.filter")}</Button>
    </Popover>
  );
};

const EventsTable = ({ props }) => {
  const {
    loading,
    list,
    page,
    size,
    total,
    setPage,
    setSize,
    setEventToShow,
    setEventToUpdate,
    setOpen,
  } = props;
  const { t } = useTranslation();

  const columns = [
    {
      title: t("events.table.name"),
      dataIndex: "eventName",
      key: "eventName",
      render: (text) => <strong>{text}</strong>,
    },
    {
      title: t("events.table.startDateTime"),
      dataIndex: "startDateTime",
      key: "startDateTime",
      ellipsis: true,
      render: (date) => UtilDate.formatDate(date),
    },
    {
      title: t("events.table.endDateTime"),
      dataIndex: "endDateTime",
      key: "endDateTime",
      ellipsis: true,
      render: (date) => UtilDate.formatDate(date),
    },
    {
      title: t("events.table.price"),
      dataIndex: "price",
      key: "price",
      render: (price) => (
        <Typography.Text type="success">${price}</Typography.Text>
      ),
    },
    {
      title: t("events.table.status"),
      dataIndex: "status",
      key: "status",
      render: (status) => {
        return (
          <Tag
            color={
              status === EventsActions.eventStatus.ACTIVE ? "green" : "default"
            }
          >
            {" "}
            {EventsActions.returnStatusLabel(status)}{" "}
          </Tag>
        );
      },
    },
    {
      title: t("events.table.actions"),
      key: "actions",
      className: "no-hover-bg",
      align: "center",
      render: (_, record) => {
        return (
          <Space size="middle">
            <Typography.Text
              copyable={{
                text: record?.id,
                tooltips: [t("actions.copyEventID"), t("actions.coped")],
              }}
            />{" "}
            <TableButton
              icon={<EyeOutlined />}
              title={t("actions.viewDetails")}
              iconColor="var(--text--secondary)"
              backgroundColor="var(--secondary)"
              hidden={
                !RoleActions.getIfUserHavePermission(
                  RoleActions.PERMISSIONS.EVENT.GET,
                )
              }
              onClick={() => {
                setEventToShow(record.id);
              }}
            />{" "}
            <TableButton
              icon={<EditOutlined />}
              hidden={
                !RoleActions.getIfUserHavePermission(
                  RoleActions.PERMISSIONS.EVENT.CHANGE_STATUS,
                )
              }
              title={t("actions.changeStatus")}
              iconColor="var(--blue--content)"
              backgroundColor="var(--blue--surface)"
              onClick={() => {
                setEventToUpdate(record);
                setOpen(true);
              }}
            />{" "}
          </Space>
        );
      },
    },
  ];

  return (
    <Table
      scroll={{
        x: "max-content",
        y: "calc(100vh - 300px)",
        scrollToFirstRowOnChange: true,
      }}
      rowKey="id"
      loading={loading}
      columns={columns}
      dataSource={list}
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

export { Events };
