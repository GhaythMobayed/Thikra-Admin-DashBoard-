import { Col, Row } from 'antd';
import React from 'react'
import ReactCountryFlag from 'react-country-flag';

const LanguageFlag = (props) => {
    const { lang, onClick } = props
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
    return (
        <Row onClick={onClick} align={'middle'} gutter={10} justify={lang.code == 'ar' ? 'end' : 'start'}
            style={lang.code == 'ar' ? { direction: 'rtl' }
                : { direction: 'ltr', marginLeft: 5 }}>{lang?.name}
            <Col><ReactCountryFlag countryCode={flagMap[lang.code]} svg /></Col>
        </Row>


    )
}

export default LanguageFlag