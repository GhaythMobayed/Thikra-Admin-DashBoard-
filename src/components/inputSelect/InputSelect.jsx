import React, { forwardRef } from "react";
import { Col, Select } from "antd";
import { debounce } from "../../utils";

const InputSelect = forwardRef((props, ref) => {
  const debouncedOnSearch = debounce((e) => {
    props.onSearch && props.onSearch(e);
  }, 1200); // 2 seconds delay

  return (
    <Col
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
      <Select
        value={props.value}
        required={props.required}
        dropdownRender={props.dropdownRender}
        bordered={props.bordered}
        ref={ref}
        label={props.label}
        size={props.size}
        onPopupScroll={props.onPopupScroll}
        className={`${props.className ? props.className : ""} w-100`}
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
        value={props.value}
        maxTagCount={props.maxTagCount}
        onSearch={(e) => props.onSearch && debouncedOnSearch(e)}
        defaultValue={props.defaultValue}
        dropdownClassName={props.dropdownClassName}
        autoClearSearchValue={props.autoClearSearchValue}
        dropdownStyle={props.dropdownStyle}
        options={props.options && props.options?.length > 0 && props.options}
        // showAction={['click', 'focus']}
        // filterOption={ props.filterDisabeld ? props.filterOption :(input, option) => option.children?.toLowerCase().includes(input.toLowerCase())}
        // filterSort={props.filterDisabeld ? props.filterSort : (optionA, optionB) =>
        //   optionA.children?.toLowerCase().localeCompare(optionB.children.toLowerCase())
        // }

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
    </Col>
  );
});

InputSelect.defaultProps = {
  hasFeedback: true,
  showSearch: true,
  filterDisabeld: false,
  required: false,
  options: [],
  autoFocus: false,
  defaultActiveFirstOption: false,
};

export default InputSelect;
