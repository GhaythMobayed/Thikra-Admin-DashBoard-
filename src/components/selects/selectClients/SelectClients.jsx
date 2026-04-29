import { Select, Avatar, Row, Col } from 'antd'
import React, { useState, useEffect } from 'react'
import InputFormSelect from '../../inputFormSelect/InputFormSelect';
import InputSelect from '../../inputSelect/InputSelect';
import { debounce, getImageUrl } from '../../../utils';
import ClientsActions from '../../../actions/ClientsActions.js';

const SelectClients = (props) => {
    const { bordered = true, withoutForm = false, allowClear = true, onClear, placeholder } = props

    const [listData, setListData] = useState([]);
    const [loading, setLoading] = useState(false)
    const [search, setSearch] = useState("")
    const [page, setPage] = useState(1)
    const [total, setTotal] = useState(0)
    console.log(listData)
    const fill = async () => {
        setLoading(true)
        let params = {
            page: 1,
            size: 50,
            keyWord: search
        }
        let result = await ClientsActions.list(params)
        if (result?.success) {
            setListData(result?.data || []);
            console.log(listData)
            setTotal(result?.meta?.total || 0)
        }
        setLoading(false)
    };

    const fillPager = async (page) => {
        setLoading(true)
        let params = {
            page: page,
            size: 50,
            keyWord: search
        }
        let result = await ClientsActions.list(params)
        if (result?.success) {
            setListData([...listData, ...(result?.data || [])]);
            setTotal(result?.meta?.total || 0)
        }
        setLoading(false)
    };

    const handleScroll = (e) => {
        const element = e.target;
        if (Math.floor(element.scrollHeight - (element.scrollTop)) === element.clientHeight) {
            let newPage = page + 1;
            if (listData?.length < total) {
                fillPager(newPage);
                setPage(newPage);
            }
        }
    };

    let fetchData = true
    useEffect(() => {
        if (fetchData) {
            fill();
        }
        return () => { fetchData = false }
    }, [search])


    const onSearch = debounce((value) => {
        if (value.length > 2) {
            setSearch(value);
            setPage(0);
        } else if (value.length === 0) {
            setSearch("");
            setPage(0);
        }
    }, 1000)


    const onClearSelect = () => {
        setSearch("");
        setPage(0);
        onClear && onClear()

    }



    return (
        <>
            {!withoutForm ? (
                <InputFormSelect
                    placeholder={placeholder}
                    className={'MySelect'}
                    {...props}
                    showSearch={true}
                    bordered={bordered}
                    loading={loading}
                    onSearch={onSearch}
                    onPopupScroll={handleScroll}
                    filterOption={!loading ? false : (input, option) => option.label?.toLowerCase().includes(input.toLowerCase())}
                    filterSort={false}
                    allowClear={allowClear}
                    onClear={onClearSelect}
                    onChange={props.onChange}
                >
                    {listData?.length > 0 &&
                        listData.map((item, index) => (
                            <Select.Option
                                className={"my-1"}
                                value={item.id}
                                label={item.name}
                                key={item.id.toString()}
                            >

                                <Row gutter={5} align={'middle'}>
                                    <Col>
                                        <Avatar size={22} src={getImageUrl(item.icon)} />
                                    </Col>
                                    <Col>
                                        {item.name}
                                    </Col>
                                </Row>
                            </Select.Option>
                        ))}
                </InputFormSelect>
            ) : (
                <InputSelect
                    placeholder={placeholder}
                    className={'MySelect'}
                    {...props}
                    showSearch={true}
                    bordered={bordered}
                    loading={loading}
                    onSearch={onSearch}
                    onPopupScroll={handleScroll}
                    filterOption={!loading ? false : (input, option) => option.label?.toLowerCase().includes(input.toLowerCase())}
                    filterSort={false}
                    allowClear={allowClear}
                    onClear={onClearSelect}
                    onChange={props.onChange}
                >
                    {listData?.length > 0 &&
                        listData.map((item, index) => (
                            <Select.Option
                                className={"my-1"}
                                value={item.id}
                                label={item.title}
                                key={item.id.toString()}
                            >
                                {item.name}
                            </Select.Option>
                        ))}
                </InputSelect>
            )}
        </>
    )
}

export default SelectClients