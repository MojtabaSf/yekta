import React, { SetStateAction, useState } from "react";
import styled from "styled-components";
import Image from "next/image";

type InputType = {
  item?: any;
  obj?: any;
  setObj?: SetStateAction<any>;
};

export default function Input({ item, obj, setObj }: InputType) {
  return (
    <Container>
      <div className="inputContainer">
        <label>{item?.label}</label>
        <input
          onChange={(e) => {
            setObj({
              ...obj,
              [item.key]: e.target.value,
            });
          }}
          value={
            obj?.[item.key] == undefined || obj?.[item.key] == null
              ? ""
              : obj?.[item.key]
          }
          placeholder={item?.placeholder}
          type="text"
        />
      </div>
    </Container>
  );
}

const Container = styled.div`
  width: 100%;
  display: flex;
  position: relative;
  flex-direction: row;
  justify-content: flex-end;
  align-items: flex-start;
  margin: 0 20px 10px 0;

  .inputContainer {
    width: 100%;
    display: flex;
    align-items: center;
    position: relative;
    margin: 0 0 0 15px;
  }

  input {
    width: 100%;
    direction: ltr;
    text-align: left;
    outline: none;
    display: flex;
    height: calc(2.25rem + 2px);
    padding: 0.375rem 0.75rem;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5;
    color: #495057;
    background-color: white;
    background-clip: padding-box;
    border: 1px solid #ced4da;
    border-radius: 0.25rem;
    transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
  }

  input:focus {
    border: 1px solid rgba(128, 189, 255, 1) !important;
    transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
    outline: none;
  }

  /* Remove Arrow From Input Type Number: */
  /* Chrome, Safari, Edge, Opera */
  input::-webkit-outer-spin-button,
  input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  /* Firefox */
  input[type="number"] {
    -moz-appearance: textfield;
  }

  .title {
    color: black;
    font-size: 1rem !important;
    font-weight: 600;
    display: flex;
    justify-content: end;
    text-align: right;
    margin: 0 0 5px 0;
  }

  .passImage {
    position: absolute;
    right: 12px;
    left: unset;
  }

  label {
    display: none;
    margin-bottom: 5px;
    font-weight: 700;
    font-size: 18px;
  }

  @media screen and (max-width: 768px) {
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    width: 100%;
    margin: 0 0 15px 0;

    .inputContainer {
      margin: 0;
      flex-direction: column;
      align-items: flex-start;
    }

    .select {
      margin: 5px 0 0 0;
    }

    label {
      display: flex;
    }
  }
`;
