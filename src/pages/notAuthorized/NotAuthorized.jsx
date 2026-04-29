import React from 'react';
import { Result } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import MyButtonPrimary from '../../components/myButtonPrimary/MyButtonPrimary';

const NotAuthorized = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    const handleGoBack = () => {
        // Navigate to profile page as it doesn't require specific permissions
        navigate('/dashboard');
    };

    return (
        <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            minHeight: '100vh',
            backgroundColor: '#f5f5f5'
        }}>
            <Result
                status="403"
                title="403"
                subTitle={t('notAuthorized.message') || 'Sorry, you are not authorized to access this page.'}
                extra={
                    <MyButtonPrimary onClick={handleGoBack}>
                        {t('notAuthorized.goBack') || 'Go Back'}
                    </MyButtonPrimary>
                }
            />
        </div>
    );
};

export default NotAuthorized;

