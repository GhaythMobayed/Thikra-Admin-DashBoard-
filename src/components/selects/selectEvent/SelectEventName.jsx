import { Select, Avatar, Row, Col } from "antd";
import React, { useState, useEffect } from "react";
import InputFormSelect from "../../inputFormSelect/InputFormSelect.jsx";
import InputSelect from "../../inputSelect/InputSelect.jsx";
import { debounce, getImageUrl } from "../../../utils/index.js";
// IMPORT YOUR EVENT ACTIONS HERE
import EventsActions from "../../../actions/EventsActions.js";

const SelectEventName = (props) => {
  // Extract value from props to ensure it is controlled
  const {
    bordered = true,
    withoutForm = false,
    allowClear = true,
    onClear,
    placeholder,
    value,
  } = props;

  const [listData, setListData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const fill = async () => {
    setLoading(true);
    let params = { page: 1, size: 50, keyWord: search };
    let result = await EventsActions.get(params); // Using EventActions
    if (result?.success) {
      setListData(result?.data || []);
      setTotal(result?.meta?.total || 0);
    }
    setLoading(false);
  };

  const fillPager = async (page) => {
    setLoading(true);

    const params = {
      page: page,
      size: 50,
      keyWord: search,
    };
    let result = await EventsActions.get(params);
    if (result?.success) {
      setListData([...listData, ...(result?.data || [])]);
      setTotal(result?.meta?.total || 0);
    }
    setLoading(false);
  };

  const handleScroll = (e) => {
    const element = e.target;
    if (
      Math.floor(element.scrollHeight - element.scrollTop) ===
      element.clientHeight
    ) {
      let newPage = page + 1;
      if (listData?.length < total) {
        fillPager(newPage);
        setPage(newPage);
      }
    }
  };

  useEffect(() => {
    fill();
  }, [search]);

  const onSearch = debounce((value) => {
    setSearch(value);
    setPage(1);
  }, 1000);

  const onClearSelect = () => {
    setSearch("");
    setPage(1);
    onClear && onClear();
  };

  const commonProps = {
    ...props,
    value: value, // EXPLICITLY pass value to ensure Reset works
    placeholder: placeholder,
    className: "MySelect",
    showSearch: true,
    bordered: bordered,
    loading: loading,
    onSearch: onSearch,
    onPopupScroll: handleScroll,
    filterOption: !loading ? false : (input, option) => option.label?.toLowerCase().includes(input.toLowerCase()),
    allowClear: allowClear,
    onClear: onClearSelect,
  };

  return (
    <>
      {!withoutForm ? (
        <InputFormSelect {...commonProps}>
          {listData?.map((item) => (
            <Select.Option key={item.id} value={item.eventName} label={item.eventName}>
              {item.eventName || item.id}
            </Select.Option>
          ))}
        </InputFormSelect>
      ) : (
        <InputSelect {...commonProps}>
          {listData?.map((item) => (
            <Select.Option key={item.id} value={item.eventName} label={item.eventName}>
              {item.eventName || item.id}
            </Select.Option>
          ))}
        </InputSelect>
      )}
    </>
  );
};

export default SelectEventName;
