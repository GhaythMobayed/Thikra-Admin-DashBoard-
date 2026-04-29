import React from 'react';
import { LockOutlined } from '@ant-design/icons';
import { Col, Form, Input } from 'antd';

const InputFormPasswordConfirm = (props) => {
  const errorMessage = props.errorMessage ?
  props.errorMessage:`Please confirm your password !`;

  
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
        dependencies={[props.passwordToConfirm]}
        rules={[
          { required: props.required, message: errorMessage, },
          ({ getFieldValue }) => ({
            validator(rule, value) {
              if (!value || getFieldValue(props.passwordToConfirm) === value) {
                return Promise.resolve();
              }
              return Promise.reject('The two passwords that you entered do not match!');
            },
          }),
        ]}
      >
        <Input.Password
          className={` ${props.className || ''}`}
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

InputFormPasswordConfirm.defaultProps = {
  prefix: <LockOutlined />,
  required: true,
  hasFeedback: true,
  allowClear: true,
  passwordToConfirm: 'password'
}

export default InputFormPasswordConfirm;
