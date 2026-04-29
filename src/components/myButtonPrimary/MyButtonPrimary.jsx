import { Button, Col } from "antd";
import React from "react";

const MyButtonPrimary = ({
  type = "primary",
  htmlType = "submit",
  saving = false,
  order,
  span,
  xs,
  sm,
  md,
  lg,
  xl,
  flex,
  offset,
  pull,
  push,
  className,
  size,
  style,
  children,
  ...props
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
      style={{ padding: 0 }}
    >
      <Button
        {...props}
        
        className={`w-100 ${className ? className : ""}`}
        style={{
          fontWeight: 500,
          textOverflow: "ellipsis",
          overflow: "hidden",
        }}
        size={size}
        type={type}
        htmlType={htmlType}
        loading={saving}
        block={true}
      >
        {children}
      </Button>
    </Col>
  );
};

export default MyButtonPrimary;
