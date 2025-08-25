"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, SetStateAction, useEffect } from "react";
import styled from "styled-components";

type ModalType = {
  openModal: string;
  setOpenModal: SetStateAction<any>;
  maxWidth?: number;
  maxwidthmobile?: number;
  padding?: string;
  children: React.ReactNode;
};

export default function Modal({
  openModal,
  setOpenModal,
  maxWidth,
  padding,
  children,
  maxwidthmobile,
}: ModalType) {
  function CloseModal() {
    setOpenModal("false");
  }

  return (
    <Container
      openmodal={openModal}
      maxwidth={maxWidth}
      padding={padding}
      maxwidthmobile={maxwidthmobile}
    >
      <div className="main">{children}</div>

      <div className="modalShadow" onClick={CloseModal}></div>
    </Container>
  );
}

type ContainerType = {
  openmodal: string;
  maxwidth?: number;
  maxwidthmobile?: number;
  padding?: string;
};

const Container = styled.section<ContainerType>`
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease-in-out;
  position: fixed;
  top: 0;
  left: 0;
  opacity: ${({ openmodal }) => (openmodal == "true" ? "1" : "0")};
  z-index: ${({ openmodal }) => (openmodal == "true" ? "9999" : "-1")};

  form {
    width: 100%;
  }

  .main {
    width: 93%;
    max-width: ${({ maxwidth }) => maxwidth}px !important;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    background-color: white;
    border-radius: 12px;
    padding: ${({ padding }) => (padding ? padding : 0)};
    position: absolute;
    z-index: 9999;

    > img {
      cursor: pointer;
    }
  }

  .modalShadow {
    width: 100%;
    height: 100%;
    background-color: black;
    opacity: 0.5;
    cursor: pointer;
  }

  section {
    margin-top: 10px !important;
  }

  @media screen and (max-width: 768px) {
    .main {
      max-width: ${({ maxwidthmobile }) =>
        maxwidthmobile ? `${maxwidthmobile}px` : "unset"};
    }
  }
`;
