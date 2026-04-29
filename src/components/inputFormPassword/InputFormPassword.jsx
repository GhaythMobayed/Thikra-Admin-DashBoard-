import React from 'react';
import { LockOutlined } from '@ant-design/icons';
import { Col, Form, Input } from 'antd';

const InputFormPassword = (props) => {
  const errorMessage = props.errorMessage ?
  props.errorMessage
  :
  `Please input valid ${props.placeholder ? props.placeholder : props.label}!`;

  let roleList = [
    { required: props.required, message: errorMessage },
    
  ]
  if(props.minLength){
    roleList.push(
      { min: props.minLength, message: `Password must be at least ${props.minLength} characters long!` },
    )
  }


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

    >
      <Form.Item
        className="form-input-password"
        label={props.label}
        name={props.name}
        hasFeedback={props.hasFeedback}
        rules={props.rules?.length > 0 ? [...roleList,...props.rules] : roleList}
      >
        <Input.Password
          className={`${props.className || '' }`}
          placeholder={props.label ? props.label : props.placeholder}
          prefix={props.prefix}
          value={props.value}
          onChange={props.onChange}
          allowClear={props.allowClear}
          autoComplete={props.autoComplete}
          size={props.size}
        />
      </Form.Item>
    </Col>
  );
};

InputFormPassword.defaultProps = {
  prefix: <LockOutlined />,
  required: true,
  hasFeedback: true,
  allowClear: true,
  autoComplete: "on",
}

export default InputFormPassword;
