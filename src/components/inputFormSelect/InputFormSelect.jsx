import React, { forwardRef } from "react";
import { Col, Form, Select } from "antd";
import { debounce } from "../../utils";
import { useTranslation } from "react-i18next";

const InputFormSelect = forwardRef((props, ref) => {
  const { t } = useTranslation();
  const debouncedOnSearch = debounce((e) => {
    props.onSearch && props.onSearch(e);
  }, 1200); // 2 seconds delay

  const errorMessage = props.errorMessage
    ? props.errorMessage
    : `${t("common.pleaseSelect")} ${props.placeholder ? props.placeholder : props.label}!`;

  return (
    <Col
      style={props.colStyle}
      order={props.order}
      span={props.span}
      xs={props.xs}
      sm={props.sm}
      md={props.md}
      lg={props.lg}
      xl={props.xl}
      flex={props.flex}
      offset={props.offset}
      pull={props.pull}
      push={props.push}
      hidden={props.hidden}
    >
      <Form.Item
        style={props.FormItemstyle}
        labelCol={props.labelCol}
        validateTrigger={props.validateTrigger}
        noStyle={props.noStyle}
        className={props.classNameForm}
        name={props.name}
        label={props.label}
        initialValue={props.initialValue}
        hasFeedback={props.hasFeedback}
        fieldKey={props.fieldKey}
        hidden={props.hidden}
        rules={[{ required: props.required, message: errorMessage }]}
      >
        <Select
          value={props.value}
          style={props.style}
          required={props.required}
          dropdownRender={props.dropdownRender}
          bordered={props.bordered}
          ref={ref}
          label={props.label}
          size={props.size}
          onPopupScroll={props.onPopupScroll}
          className={
            props.className
              ? props.className +
                `${props.nodefoltstyle ? "" : " my-select-item"}`
              : `${props.nodefoltstyle ? "" : " my-select-item"}`
          }
          placeholder={props.placeholder ? props.placeholder : props.label}
          showSearch={props.showSearch}
          autoFocus={props.autoFocus}
          allowClear={props.allowClear}
          disabled={props.disabled}
          loading={props.loading}
          onSelect={props.onSelect}
          mode={props.mode}
          suffixIcon={props.suffixIcon}
          listHeight={props.listHeight}
          onClear={props.onClear}
          // value={props.value}
          maxTagCount={props.maxTagCount}
          onSearch={(e) => props.onSearch && debouncedOnSearch(e)}
          defaultValue={props.defaultValue}
          dropdownClassName={props.dropdownClassName}
          autoClearSearchValue={props.autoClearSearchValue}
          dropdownStyle={props.dropdownStyle}
          options={props.options && props.options?.length > 0 && props.options}
          showAction={["click", "focus"]}
          // filterOption={ props.filterDisabeld ? props.filterOption
          //      :(input, option) => option.children?.toLowerCase().includes(input.toLowerCase())}
          filterOption={
            props.filterDisabeld
              ? props.filterOption
              : (input, option) =>
                  option?.label?.toLowerCase().includes(input.toLowerCase())
          }
          // filterSort={props.filterDisabeld ? props.filterSort : (optionA, optionB) =>
          //     optionA.children?.toLowerCase().localeCompare(optionB.children.toLowerCase())
          // }
          filterSort={
            props.filterDisabeld
              ? props.filterSort
              : (optionA, optionB) =>
                  (optionA?.label ?? "")
                    .toLowerCase()
                    .localeCompare((optionB?.label ?? "").toLowerCase())
          }
          onFocus={(e) => {
            e.target.select();
            props.onFocus && props.onFocus(e);
          }}
          defaultActiveFirstOption={props.defaultActiveFirstOption}
          onChange={(e, ee) => {
            props.onChange && props.onChange(e, ee);
            if (props.onChangeItem) {
              let find = props.options.find((oo) => {
                return oo.value === e;
              });
              if (find) {
                props.onChangeItem(find);
              }
            }
          }}
          getPopupContainer={(triggerNode) => triggerNode.parentElement}
        >
          {props.children}
        </Select>
      </Form.Item>
    </Col>
  );
});

InputFormSelect.defaultProps = {
  hasFeedback: true,
  showSearch: true,
  filterDisabeld: false,
  required: false,
  options: [],
  autoFocus: false,
  defaultActiveFirstOption: false,
};

export default InputFormSelect;
