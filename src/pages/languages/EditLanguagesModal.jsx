import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next';
import { useMessage } from '../../utils/UtilMessage';
import LanguagesActions from '../../actions/LanguagesActions';
import MyButtonPrimary from '../../components/myButtonPrimary/MyButtonPrimary';
import MyForm from '../../components/myForm/MyForm';
import { Form, Modal, Switch } from 'antd';
import InputFormText from '../../components/inputFormText/InputFormText';
import { useForm } from 'antd/es/form/Form';
import RoleActions from '../../actions/RoleActions';
const EditLanguagesModal = (props) => {
    const { t } = useTranslation();
    const { showSuccess, showError } = useMessage();
    const { editObject, setEditObject, onSuccess } = props
    const [form] = useForm()
    const [saving, setSaving] = useState(false)
    const [open, setOpen] = useState(false)

    const onCancel = () => {
        form.resetFields()
        setOpen(false)
        setEditObject && setEditObject(null)
    }

    const onFinish = async (values) => {
        setSaving(true)
        const params = {
            ...values,
            isRtl: Boolean(values.isRtl),
        };
        let result
        if (editObject) {
            result = await LanguagesActions.update(params, editObject.id)
        }
        else {
            result = await LanguagesActions.create(params)
        }
        if (result.success) {
            showSuccess(editObject ? t('languagesPage.updateSuccess') : t('languagesPage.createSuccess'))

            onSuccess && onSuccess()
            onCancel()
        }
        else {
            showError(result.message, 'error')
        }
        setSaving(false)
    }

    useEffect(() => {
        if (editObject) {
            form.setFieldsValue({
               ...editObject
            });
        }
    }, [editObject])
    
    return (
        <>
            <MyButtonPrimary
            
            //disabled={!RoleActions.getIfUserHavePermission(RoleActions.PERMISSIONS.LANGUAGE.CREATE)}
            size={'large'} onClick={() => setOpen(true)}>
                {t('languagesPage.addNewLanguage')}
            </MyButtonPrimary>
            <Modal footer={false} title={editObject ? t('languagesPage.editLanguage') : t('languagesPage.addNewLanguage')}
                onCancel={() => onCancel()}
                open={open || editObject}>

                <MyForm form={form} onFinish={onFinish}>
                        <InputFormText span={24} name='name'
                            label={t('languagesPage.name')}
                            required={true}
                            placeholder={t('languagesPage.name')} />
                        <InputFormText span={24} name='code'
                            label={t('languagesPage.code')}
                            required={true}
                            placeholder={t('languagesPage.code')} />
                        <Form.Item name='isRtl' initialValue={false} valuePropName='checked' label={t('languagesPage.rtl')}>
                            <Switch />
                        </Form.Item>


                    <MyButtonPrimary htmlType='submit' saving={saving}>
                        {editObject ? t('common.edit') : t('common.add')}
                    </MyButtonPrimary>
                </MyForm>

            </Modal>
        </>
    )
}

export default EditLanguagesModal