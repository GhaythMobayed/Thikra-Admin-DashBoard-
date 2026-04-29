import React, { useCallback, useState } from 'react';
import { Col, Form, InputNumber } from 'antd';


const InputFormNumber = React.forwardRef((props, ref) => {


    const [decimal, setdecimal] = useState(2);
    const [timer, setTimer] = useState(null)


    const parseValue = (value) => {
        const stringValue = String(value); // Ensure that value is treated as a string
        return stringValue ? parseFloat(stringValue.replaceAll(',', '')).toFixed(decimal) : 0;
    };


    const handleOnChange = (e) => {
        clearTimeout(timer)
        const newTimer = setTimeout(() => {
            props.onChange && props.onChange(e);
        }, 350)
        setTimer(newTimer)
    }
    let errorMessage = `Please input ${props.label ? props.label : props.placeholder}!`;

    const isGreatterThanZero = useCallback((value) => {
        if (!props.hidden && props.required && parseFloat(value) <= 0) {
            return Promise.reject(`${props.placeholder || props.label} ${errorMessage}`);
        }
        return Promise.resolve();


    }, [props.required, props.placeholder, props.hidden, errorMessage, props.label]);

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
                label={props.label}
                name={props.name}
                fieldKey={props.fieldKey}
                hidden={props.hidden}
                onReset={props.onReset}
                initialValue={props.initialValue}
                rules={[
                    {
                        required: props.required,
                        message: errorMessage,
                    },
                    {
                        validator: (_, value) => isGreatterThanZero(value),
                    },
                    {
                        validator: (_, value) => {
                            // Validate minimum value on blur and change
                            return new Promise((resolve, reject) => {
                                if (value < props.minimum) {
                                    reject(`Value must be greater than or equal to ${props.minimum} ${props.max ? ("and maximum " + props.max) : ""}`);
                                } else {
                                    resolve();
                                }
                            });
                        },
                    },
                ]}
                extra={props.note}
                getValueProps={props.getValueProps}
                getValueFromEvent={props.getValueFromEvent}
                normalize={props.normalize}
                valuePropName={props.valuePropName}
                className={'form-input ' + props.className + ' ' + props.formItemClassName}
                required={props.required}
                labelCol={props.labelCol}
                validateTrigger={props.validateTrigger}
            >
                <InputNumber
                    ref={props.ref ? props.ref : ref}
                    placeholder={props.placeholder ? props.placeholder : props.label ? props.label : ''}
                    parser={props.parser}
                    formatter={props.formatter ? props.formatter : props.disabledFormatter ? false :
                        (value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
                    }

                    style={props.style}
                    step={props.step}
                    min={props.min}
                    max={props.max}
                    value={props.value}
                    autoFocus={props.autoFocus}
                    disabled={props.disabled}
                    hidden={props.hidden}
                    maxLength={props.maxLength}
                    size={props.size}
                    prefix={props.prefix}
                    controls={props.controls}
                    onChange={props.onChange}
                    defaultValue={props.defaultValue}
                    addonBefore={props.addonBefore}
                    addonAfter={props.addonAfter}
                    className={props.className + `w-100`}
                    // onChange={props.onChange}
                    onBlur={(e) => props.onBlur && props.onBlur(parseValue(e.target.value))
                    }
                    readOnly={props.readOnly}
                    onBeforePressEnter={props.onBeforePressEnter && props.onBeforePressEnter}
                    onKeyUp={(e) => {
                        if (e.key === "Enter") {
                            e.preventDefault();
                        } else {
                            handleOnChange(parseValue(e.target.value))
                        }
                    }}

                    onFocus={(e) =>
                        setTimeout(() => {
                            e.target.select();
                        }, 50)

                    }
                    onPressEnter={(e) => {
                        if (!props.disableNextFocus) {
                            e.preventDefault();
                        }
                        if (props.onBeforePressEnter) {
                            props.onBeforePressEnter();
                            e.persist()
                        }
                        props.onPressEnter && props.onPressEnter(e);
                        e.preventDefault();
                        props.onPressEnter && props.onPressEnter(parseValue(e.target.value), e);
                    }}

                />
            </Form.Item>
        </Col>
    )
})

InputFormNumber.defaultProps = {
    name: "numberValue",
    controls: false,
    required: false,
    hasFeedback: false,
    placeholder: '',
    min: 0,
    step: 0,
}

export default InputFormNumber;
