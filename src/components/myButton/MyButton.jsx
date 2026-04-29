import React from "react";
import { Button, Col } from "antd";
import './MyButton.scss'

const MyButton = ({
  /* Button */
  type = "primary",
  htmlType = "submit",
  saving = false,
  size = "middle",
  className = "",
  style = {},
  children,

  /* Layout */
  order = null,
  span = null,
  xs = null,
  sm = null,
  md = null,
  lg = null,
  xl = null,
  flex = null,
  offset = null,
  pull = null,
  push = null,

  /* Rest */
  ...rest
}) => {
  return (
    <Col
      order={order}
      span={span}
      xs={xs}
      sm={sm}
      md={md}
      lg={lg}
      xl={xl}
      flex={flex}
      offset={offset}
      pull={pull}
      push={push}
    >
      <Button
       

        {...rest}
        type={type}
        htmlType={htmlType}
        loading={saving}
        size={size}
        block
        className={className}
        style={{ fontWeight: 600, ...style }}
      >
        {children}
      </Button>
    </Col>
  );
};

export default MyButton;
