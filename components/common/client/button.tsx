import React from "react";
import styled from "styled-components";

type ButtonType = {
  children?: React.ReactNode;
  type: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  containerId?: string;
  loadingIcon?: Boolean;
  src?: string;
  imgWidth?: string | number;
  imgHeight?: string | number;
  width?: string;
  height?: string;
  backgroundColor: string;
  borderRadius?: number;
  margin?: string;
  color?: string;
  imageMargin?: string;
  fontSize?: number;
  padding?: string;
  buttonType?: any;
};

export default function Button({
  children,
  onClick,
  loadingIcon,
  type,
  containerId,
  src,
  width,
  height,
  backgroundColor,
  imgWidth,
  imgHeight,
  borderRadius,
  margin,
  color,
  imageMargin,
  fontSize,
  padding,
  style,
  buttonType,
}: ButtonType) {
  return (
    <ButtonContainer
      onClick={onClick}
      backgroundcolor={backgroundColor}
      width={width}
      height={height}
      borderradius={borderRadius}
      margin={margin}
      color={color}
      imagemargin={imageMargin}
      fontsize={fontSize}
      padding={padding}
      style={style}
    >
      <button type={buttonType}>
        {type == "loading" && (
          <div id={containerId}>
            <img
              src={src}
              width={imgWidth}
              height={imgHeight}
              className={!loadingIcon ? "loadingIconOff" : "loadingIconOn"}
              alt=""
            ></img>
            <p className={!loadingIcon ? "loadingTextOn" : "loadingTextOff"}>
              {children}
            </p>
          </div>
        )}
        {type == "normal" && <div id={containerId}>{children}</div>}
        {type == "image" && (
          <div className="imageMode">
            <img src={src} width={imgWidth} height={imgHeight} alt="" />
            <p>{children}</p>
          </div>
        )}
      </button>
    </ButtonContainer>
  );
}

type ButtonContainerType = {
  backgroundcolor: string;
  width?: string;
  height?: string;
  borderradius?: number;
  margin?: string;
  color?: string;
  imagemargin?: string;
  fontsize?: number;
  padding?: string;
};

const ButtonContainer = styled.div<ButtonContainerType>`
  cursor: pointer;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  background-color: ${(props) => props.backgroundcolor};
  width: ${(props) => props.width};
  height: ${(props) => props.height};
  border-radius: ${(props) => props.borderradius}px;
  margin: ${(props) => props.margin};
  direction: ltr;
  padding: ${(props) => props.padding};
  transition: all 0.3s ease-in-out;
  &:hover {
    opacity: 0.9;
  }
  button {
    width: 100%;
    outline: none;
    cursor: pointer;
    border: none;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    background-color: transparent;
    padding: 0 !important;
    color: ${(props) => props.color};

    > div {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
    }
  }

  p {
    font-size: ${(props) => props.fontsize}px;
  }

  :active {
    outline: none;
    border: none;
  }
  .loadingTextOn {
    display: flex;
  }
  .loadingTextOff {
    display: none;
  }
  .loadingIconOn {
    display: flex;
    animation: rotation 1.5s infinite linear;
    align-items: center;
  }
  .loadingIconOff {
    display: none;
  }
  .answer {
    background: #4285f4 !important;
    border-radius: 8px !important;
    width: 160px !important;
    height: 48px !important;
    font-family: "IRANSans" !important;
    font-style: normal !important;
    font-weight: 500 !important;
    font-size: 19px !important;
    line-height: 30px !important;
    text-align: center !important;
    color: #ffffff !important;
  }

  .imageMode {
    img {
      margin: 0 0 0 10px;
    }
  }

  @media only screen and (max-width: 500px) {
    img {
      // width: 25px !important;
      // height: 25px !important;
    }
  }

  @keyframes rotation {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;
