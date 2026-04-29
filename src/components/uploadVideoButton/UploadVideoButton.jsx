import { Spin, Upload } from "antd";
import React, { useState } from "react";
import { MdCloudUpload } from "react-icons/md";
import { getBaseURLMedia } from "../../utils";
import { useAccessToken } from "../../redux/ApiStorage";
import MyButtonPrimary from "../myButtonPrimary/MyButtonPrimary";
import { useMessage } from "../../utils/UtilMessage";
import { useTranslation } from 'react-i18next';
const UploadVideoButton = ({ onUpload, defaultVideoID, withPreview = false }) => {
    const { t } = useTranslation();
    const { showError } = useMessage();
    const [loading, setLoading] = useState(false);
    const [videoUrl, setVideoUrl] = useState(
        defaultVideoID ? `${getBaseURLMedia()}/stream/${defaultVideoID}` : null
    );
    const [accessToken] = useAccessToken();

    const handleChange = ({ file }) => {
        console.log("file", file)
        if (file.status === "uploading") {
            setLoading(true);
        }
        if (file.status === "done") {
            setLoading(false);
            if (file?.response?.success) {
                const id = file?.response?.data?.id;
                setVideoUrl(`${getBaseURLMedia()}/stream/${id}`);
                onUpload && onUpload(id, file?.response?.data);
            }
        }
        if (file.status === "error") {
            showError(file?.response?.message);
            setLoading(false);
        }
    };

    return (
        <>
            <Spin spinning={loading} tip="Uploading..." fullscreen />
            <Upload
                action={`${getBaseURLMedia()}/upload`}
                listType="text"
                onChange={handleChange}
                showUploadList={false}
                accept="video/*"
                headers={{
                    Authorization: `Bearer ${accessToken?.accessToken}`,
                    Accept: "application/json",
                }}
            >
                <MyButtonPrimary htmlType="button">
                    {t('modals.uploadVideo')} <MdCloudUpload size={20} />
                </MyButtonPrimary>
            </Upload>

            {withPreview && videoUrl && (
                <video
                    width="100%"
                    height="200"
                    controls
                    style={{ marginTop: 10, borderRadius: 8 }}
                >
                    <source src={videoUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            )}
        </>
    );

};

export default UploadVideoButton;