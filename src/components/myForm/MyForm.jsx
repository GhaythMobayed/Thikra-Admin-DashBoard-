import React from 'react';
import { Form } from 'antd';


const MyForm = (props) => {
const {children,
    name= "my-form",
    scrollToFirstError= false,
    initialValues= {},
    layout= "vertical",
    onFinish= () => {
        console.log("finish");
    },
    onFinishFailed= (errorInfo) => {
        console.log('Failed:', errorInfo);
    },


} = props
    
    return (
        <Form
            labelCol={props.labelCol}
            wrapperCol={props.wrapperCol}
            form={props.form}
            size={props.size}
            name={name}
            initialValues={initialValues}
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            scrollToFirstError={scrollToFirstError}
            spellCheck={true}
            validateTrigger={['onBlur', 'onChange']}
            layout={layout}
            onValuesChange={props.onValuesChange}
            onFieldsChange={props.onFieldsChange}
            labelAlign={props.labelAlign}
            className={props.className}
            
            disabled={props.disabled}

        >
             {children}
           
        </Form>
    )
}



export default MyForm;