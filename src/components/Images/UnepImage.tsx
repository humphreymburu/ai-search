import React, { useState } from "react";

type UnepImageProps = {
  imageUrl: string;
  nodeType: string;
  alt: string;
  width?: string;
  height?: string;
  style?: React.CSSProperties;
};

const getPlaceholders = (contentType: string) => {
  if (
    ["resource", "report_flagship", "resources_publications"].includes(
      contentType
    )
  ) {
    return "https://cdn.unenvironment.org/default_images/resources/placeholder_unep.jpg";
  }

  //const sourceImage = Math.floor(Math.random() * 8)
  return `https://cdn.unenvironment.org/default_images/stories/placeholder_unep.jpg`;
};

const parseImageUrl = (imageUrl: string) => {
  if (imageUrl.includes("http://www.unep.org/s3/files")) {
    return imageUrl.replace(
      "http://www.unep.org/s3/files",
      "https://cdn.unenvironment.org"
    );
  } else if (
    imageUrl.includes(
      "https://s3.eu-west-1.amazonaws.com/cdn.unenvironment.org"
    )
  ) {
    return imageUrl.replace(
      "https://s3.eu-west-1.amazonaws.com/cdn.unenvironment.org",
      "https://cdn.unenvironment.org"
    );
  } else if (imageUrl.includes("https://s3.eu-west-1.amazonaws.com")) {
    return imageUrl.replace("https://s3.eu-west-1.amazonaws.com", "");
  }

  return imageUrl;
};

function UnepImage({
  imageUrl,
  nodeType,
  alt,
  width,
  height,
  style,
}: UnepImageProps) {
  const [hasError, setImageError] = useState<boolean>(false);

  return (
    <>
      {imageUrl === "" && (
        <img
          src={getPlaceholders(nodeType)}
          alt={alt}
          width={width ? width : "350px"}
          height={height ? height : "300px"}
          className="w-full object-cover"
          style={style}
        />
      )}

      {imageUrl !== "" && (
        <img
          src={hasError ? getPlaceholders(nodeType) : parseImageUrl(imageUrl)}
          alt={alt}
          width={width ? width : "350px"}
          height={height ? height : "300px"}
          className="w-full object-cover"
          onError={() => setImageError(true)}
          style={style}
        />
      )}
    </>
  );
}

export default UnepImage;
