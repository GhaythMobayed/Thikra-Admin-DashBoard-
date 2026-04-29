import React from 'react';
import { Col, Form, Input } from 'antd';
import { UserOutlined } from '@ant-design/icons';


const InputFormEmail = (props) => {

    const errorMessage = props.errorMessage ?
    props.errorMessage
    :
    `${"Please input"} ${props.label ? props.label  : props.placeholder}!`;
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
            <Form.Item
                className="form-input"
                label={props.label}
                name={props.name}
                hasFeedback={props.hasFeedback}
                disabled={props.disabled}
                validateTrigger={props.validateTrigger}
                rules={[
                    { required: props.required, message: errorMessage, type: props.type },
                ]}
            >
                <Input
                    className={props.className}
                    type={props.type}
                    disabled={props.disabled}
                    placeholder={props.label ? props.label : props.placeholder}
                    prefix={props.prefix}
                    allowClear={props.allowClear}
                    autoComplete={props.autoComplete}
                    size={props.size}
                />
            </Form.Item>
        </Col>
    );
};

InputFormEmail.defaultProps = {
    required: true,
    hasFeedback: true,
    allowClear: true,
    type: "email",
    prefix:<UserOutlined />,
    autoComplete: 'new-email',
}

export default InputFormEmail;