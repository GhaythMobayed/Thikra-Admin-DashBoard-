import React, { forwardRef } from 'react';
import { Col, Form, Input } from 'antd';

const InputFormTextArea = forwardRef((props, ref) => {

    const rules = [
        {
        required: props.required,
            message: props.errorMessage ? props.errorMessage :
                `Please enter ${props.placeholder || props.label}`
    }
]
    if (props.type !== 'number') {
        rules.push(
            { max: props.maxLength, message: `${props.placeholder || props.label} must be maximum ${props.maxLength} characters.` },
            { min: props.minLength, message: `${props.placeholder || props.label} must be minimum ${props.minLength} characters.` },
        )
    }

  

    return (
        <Col
            style={props.Colstyle}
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
                label={props.label}
                name={props.name}
                hasFeedback={props.hasFeedback}
                fieldKey={props.fieldKey}
                rules={props.rules?.length > 0 ? [...rules,...props.rules]: rules}
                hidden={props.hidden}
                required={props.required}
                initialValue={props.initialValue}
                validateStatus={props.validateStatus}
                help={props.help}
                className={'form-input '+props.className + ' ' +props.formItemClassName}

            >
                <Input.TextArea
                    className={props.className  + props.InputClassName}
                    ref={ref}
                    id={props.id}
                    showCount={props.showCount}
                    style={props.style}
                    size={props.size}
                    placeholder={props.placeholder || props.label || ''}
                    prefix={props.prefix}
                    suffix={props.suffix}
                    allowClear={props.allowClear}
                    readOnly={props.readOnly}
                    type={props.type}
                    autoFocus={props.autoFocus}
                    onFocus={props.onFocus}
                    maxLength={props.maxLength}
                    
                    bordered={props.bordered}
                    onBlur={(e)=>{
                        props.onBlur && props.onBlur(e.target.value,e)
                    }}
                    hidden={props.hidden}
                    onPressEnter={(e) => {
                        e.preventDefault();
                        props.onPressEnter && props.onPressEnter(e);
                    }}
                    autoComplete={props.autoComplete}
                    disabled={props.disabled}
                    onChange={(e) => {
                        if (e.target.value === '') {
                            props.onClear && props.onClear();
                        }
                        props.onChange && props.onChange(e.target.value);
                    }}
                />
            </Form.Item>
        </Col>
    );
});

InputFormTextArea.defaultProps = {
    required: true,
    hasFeedback: true,
    allowClear: true,
    type: "text",
    maxLength: 500,
    showCount: true,
    bordered:true,
    autoSize: { minRows: 4, maxRows: 6 },

}

export default InputFormTextArea;