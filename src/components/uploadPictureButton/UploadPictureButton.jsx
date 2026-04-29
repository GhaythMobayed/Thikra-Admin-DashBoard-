import { Spin, Upload } from "antd";
import React, { useEffect, useState } from "react";
import { useAccessToken } from "../../redux/ApiStorage";
import { getBaseURLMedia, getImageUrl } from "../../utils";
import { MdCloudUpload } from "react-icons/md";
import MyButtonPrimary from "../myButtonPrimary/MyButtonPrimary";
import { EditOutlined } from "@ant-design/icons";
import { useMessage } from "../../utils/UtilMessage";
import { useTranslation } from 'react-i18next';
const getBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });

const UploadPictureButton = (props) => {
  const { t } = useTranslation();
  const { onUpload, defaultImage, defaultImageID, profilePicture } = props;

  const { showError } = useMessage()
  const [previewImage, setPreviewImage] = useState(null);
  const [accessToken] = useAccessToken()

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (defaultImage) {
      setPreviewImage(defaultImage)
    } else if (defaultImageID) {
      setPreviewImage(getImageUrl(defaultImageID))
    } else {
      setPreviewImage(null)
    }




  }, [defaultImage, defaultImageID])


  const handleChange = async ({ file }) => {
    if (file?.status == "uploading") {
      setLoading(true)


    }
    if (file.status === "done") {
      setLoading(false)
      const imageUrl = await getBase64(file.originFileObj);
      setPreviewImage(imageUrl);
      if (file?.response?.success) {
        onUpload && onUpload(file?.response?.data?.id, file?.response?.data)
      }
      // onUpload(imageUrl)
    }
    if (file?.status == "error") {
      showError(file?.response?.message)
      setLoading(false)

    }
  };



  return (
    <>
      <Spin
        tip={"Uploading..."}
        spinning={loading} percent={"auto"} fullscreen={true} />
      <Upload
        action={`${getBaseURLMedia()}/upload`}
        listType="text"
        onChange={handleChange}
        showUploadList={false}
        accept="image/*"
        headers={{
          Authorization: `Bearer ${accessToken?.accessToken}`,
          Accept: "application/json"
        }}
      >
        {profilePicture ? <div className='edit-icon-overlay'>
          <EditOutlined />
        </div> : <MyButtonPrimary htmlType="button">
          {t('modals.uploadPicture')}
          <MdCloudUpload size={20} />
        </MyButtonPrimary>}

      </Upload>
    </>
  );
};

export default UploadPictureButton;
