import {
    Button,
    Col,
    Image,
    message,
    Row,
    Spin,
    Typography,
    Upload,
  } from "antd";
  import React, { useEffect, useState } from "react";
  import { useAccessToken } from "../../redux/ApiStorage";
  import { Image02Icon, Upload01Icon } from "hugeicons-react";
  import { getBaseURLMedia, getImageUrl } from "../../utils";
  import "./UploadPictureFieldStyle.scss";
  
  const getBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  
  const UploadPictureField = (props) => {
    const { label, onUpload, defaultImage, defaultImageID } = props;
    const [fileList, setFileList] = useState([]);
    const [previewImage, setPreviewImage] = useState(null);
    const [accessToken] = useAccessToken();
  
    const [loading, setLoading] = useState(false);
  
    useEffect(() => {
      if (defaultImage) {
        setPreviewImage(defaultImage);
      } else if (defaultImageID) {
        setPreviewImage(getImageUrl(defaultImageID));
      } else {
        setPreviewImage(null);
      }
    }, [defaultImage, defaultImageID]);
  
    const handleChange = async ({ file }) => {
      if (file?.status == "uploading") {
        setLoading(true);
      }
      if (file.status === "done") {
        setLoading(false);
        const imageUrl = await getBase64(file.originFileObj);
        setPreviewImage(imageUrl);
        if (file?.response?.code == 1) {
          onUpload && onUpload(file?.response?.data?.id, file?.response?.data);
        }
        if (file?.response?.code == -2102) {
          onUpload && onUpload(file?.response?.data?.id, file?.response?.data);
          message.info("Reused old uploaded media");
        }
  
        // onUpload(imageUrl)
      }
      if (file?.status == "error") {
        if (file?.response?.code == -2102) {
          const imageUrl = await getBase64(file.originFileObj);
          setPreviewImage(imageUrl);
          onUpload && onUpload(file?.response?.data?.id, file?.response?.data);
          message.info("Reused old uploaded media");
        } else {
          message.error(file?.response?.message);
        }
        setLoading(false);
      }
    };
  
    return (
      <Row
        className="uploadNewSpaceImage"
        align="middle"
        justify={"space-between"}
        style={{ marginTop: 20 }}
      >
        <Spin
          tip={"Uploading..."}
          spinning={loading}
          percent={"auto"}
          fullscreen={true}
        />
        <Col>
          {previewImage ? (
            <Image
              width={50}
              height={50}
              src={previewImage}
              onError={() => {
                setPreviewImage(null);
              }}
              style={{
                borderRadius: 99,
              }}
            />
          ) : (
            <Col className="ImageUploadCol">
              <div className="emptyImageUploadDiv">
                <Image02Icon size={24} />
              </div>
              <Typography.Text>{label || "Upload"}</Typography.Text>
            </Col>
          )}
        </Col>
        <Col>
          <Upload
            action={`${getBaseURLMedia()}/media/upload`}
            listType="text"
            onChange={handleChange}
            showUploadList={false}
            accept="image/*"
            headers={{
              Authorization: `Bearer ${accessToken?.token}`,
              Accept: "application/json",
            }}
          >
            <Button type="text">
              <Row align={"middle"} style={{ gap: 10, color: "#9B1724" }}>
                <Typography.Text className="upload-picture-text">
                  Upload picture
                </Typography.Text>
                <Upload01Icon className="upload-picture-icon" size={24} />
              </Row>
            </Button>
          </Upload>
        </Col>
      </Row>
    );
  };
  
  export default UploadPictureField;
  