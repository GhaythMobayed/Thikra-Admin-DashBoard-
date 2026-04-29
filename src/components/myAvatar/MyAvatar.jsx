import { Avatar, Image, Tooltip } from "antd";
import React, { useEffect, useState } from "react";
import { getImageUrl, generateColorFromText, generateShortName } from "../../utils";
import { UserOutlined } from "@ant-design/icons";

const MyAvatar = React.memo((props) => {
  const { size = 30, alt, src, icon, shape = "circle", gap = 0, userName = "User", style, className="myAvatar", customIcon, customBackgroundColor, withToolTip = false } = props;
  const [imageError, setImageError] = useState(false);

  const imageUrl = React.useMemo(() => {
    return src ? getImageUrl(src, 'thumbnail') : null;
  }, [src]);

  useEffect(() => {
    setImageError(false);
  }, [src]);

  const sharedStyle = {
    backgroundColor: customBackgroundColor ? customBackgroundColor : generateColorFromText(generateShortName(userName)),
    width: size,
    height: size,
    borderRadius: shape === 'circle' ? '50%' : '8px',
    objectFit: 'cover',
    fontSize: size * 0.4,
    ...style
  };

  if (imageUrl && !imageError) {
    return (
      <Image
        className={className}
        src={imageUrl}
        alt={alt}
        cache={true}
        loading="lazy"
        onError={() => {
          setImageError(true);
          return true;
        }}
        style={sharedStyle}
        preview={false}
      />
    );
  }
  if (withToolTip) {
    return (
      <Tooltip title={userName} >
        <Avatar
          className={className}
          size={size}
          alt={alt}
          icon={imageError ? <UserOutlined /> : customIcon ? customIcon : icon}
          shape={shape}
          gap={gap}
          style={sharedStyle}
          title={userName}
        >
          {!(imageError || icon || customIcon) && generateShortName(userName)}
        </Avatar>
      </Tooltip>
    );
  }

  return (
    <Avatar
      className={className}
      size={size}
      alt={alt}
      icon={imageError ? <UserOutlined /> : customIcon ? customIcon : icon}
      shape={shape}
      gap={gap}
      style={sharedStyle}
      title={userName}
      userName={userName}
    >
      {!(imageError || icon || customIcon) && generateShortName(userName)}
    </Avatar>
  );
});



export default MyAvatar;
