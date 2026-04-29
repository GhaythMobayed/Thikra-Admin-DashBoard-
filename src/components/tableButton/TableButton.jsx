import { Button, Tooltip, Col } from "antd";
import React from "react";

const TableButton = ({
  onClick,
  icon,
  title,
  span,
  iconColor = "white",
  backgroundColor = "transparent",
  children,
  disabled,
  hidden,
  shape = "circle",
  ...rest
}) => {
  const buttonContent = (
    <Tooltip title={title}>
      <Button
        shape={shape}
        onClick={onClick}
        size="small"
        hidden={hidden}
        disabled={disabled}
        
        style={{
          color: iconColor,
          background: backgroundColor,
          border: "none", // optional: remove border for cleaner look
        }}
        {...rest}
      >
        {icon}
        
      </Button>
    </Tooltip>
  );

  return span ? <Col span={span}>{buttonContent}</Col> : buttonContent;
};

export default TableButton;
