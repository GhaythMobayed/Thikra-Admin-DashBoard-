import React from 'react';
import { Col, Row, Select, Space } from 'antd';
import { useTranslation } from 'react-i18next';
import { GlobalOutlined } from '@ant-design/icons';
import { useLanguage } from '../../redux/ApiStorage';
import { useSelector } from 'react-redux';
import ReactCountryFlag from 'react-country-flag';
import './LanguageSwitcher.scss'
import { isMobile } from 'mobile-device-detect';
const LanguageSwitcher = () => {
  const { i18n, t, } = useTranslation();
  const [language, setLanguage] = useLanguage();
  const backEndLanguage = useSelector(state => state.AuthReducer.backEndLanguage);

  // Flag mapping for different languages
  const flagMap = {
    'en': 'US',
    'ar': 'SA',
    'es': 'ES',
    'fr': 'FR',
    'de': 'DE',
    'it': 'IT',
    'pt': 'PT',
    'ru': 'RU',
    'zh': 'CN',
    'ja': 'JP',
    'ko': 'KR',
  };

  // Create languages array from backend data
  const languages = backEndLanguage && backEndLanguage.length > 1
    ? backEndLanguage.map(lang => ({
      code: lang.code,
      name: lang.name,
      flag: flagMap[lang.code] || '🌐',
      isRtl: lang.isRtl || false
    }))
    : [
      { code: 'en', name: t('languages.english'), flag: 'US', isRtl: false },
      { code: 'ar', name: t('languages.arabic'), flag: 'SA', isRtl: true },
      { code: 'es', name: t('languages.spanish'), flag: 'ES', isRtl: false },
      { code: 'fr', name: t('languages.french'), flag: 'FR', isRtl: false },
    ];

  const handleLanguageChange = (languageCode) => {
    setLanguage(languageCode);
    i18n.changeLanguage(languageCode);
  };

  const currentLanguage = languages.find(lang => lang.code === language) || languages[0];

  return (
    <div className={`languageSwitcher ${!isMobile ? 'navbar' : 'sidebarMobile'}`}>
      < Select
        value={language}
        onChange={handleLanguageChange}
        style={{ minWidth: 120 }
        }
        suffixIcon={< GlobalOutlined />}
        options={
          languages.map(lang => ({
            value: lang.code,
            label: (
              <Row align={'middle'} gutter={3}>
                <Col >{lang.name}</Col>
                <Col><ReactCountryFlag countryCode={lang.flag} svg style={{ marginBottom: 2 }} /></Col>
              </Row>
            ),
          }))
        }
      />
    </div >
  );
};

export default LanguageSwitcher;
