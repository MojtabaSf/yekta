"use client";

import Image from "next/image";
import React, { useState, useRef, SetStateAction } from "react";
import styled from "styled-components";

import Button from "./button";

type FilterType = {
  filters: any;
  obj: any;
  setObj: SetStateAction<any>;
  RemoveFilters?: () => void;
  // SubmitFilters?: () => void;
};

export default function Filter({
  filters,
  obj,
  setObj,
  RemoveFilters,
}: // SubmitFilters,
FilterType) {
  const [height, setHeight] = useState<boolean>(false);
  const refDesktop = useRef<any>(undefined);
  const refMobile = useRef<any>(undefined);
  const buttonRef = useRef<any>(undefined);

  return (
    <>
      {typeof window !== "undefined" && (
        <Container>
          <div className="header" onClick={() => setHeight(!height)}>
            <div>
              <Image
                src="/search.svg"
                width={25}
                height={25}
                alt="Yekta Admin Panel"
              />
              <p>Filters</p>
            </div>
            <Image
              src="/bold-arrow.svg"
              width={20}
              height={10}
              alt="Yekta Admin Panel"
              className={height ? "noRotate" : "rotate"}
            />
          </div>
          <div
            className="filtersContainer"
            style={{
              height:
                !height && window.innerWidth > 768
                  ? `${
                      refDesktop?.current?.clientHeight +
                      buttonRef?.current?.clientHeight +
                      40
                    }px`
                  : !height && window.innerWidth < 768
                  ? `${
                      refMobile?.current?.clientHeight +
                      buttonRef?.current?.clientHeight +
                      60
                    }px`
                  : 0,
            }}
          >
            <div className="subContainerDesktop">
              <div ref={refDesktop}>
                <div className="labelsContainer">
                  {filters
                    ?.filter((value: any, indx: number) => indx % 2 === 0)
                    ?.map((val: any, index: number) => (
                      <p key={index} className="labels">
                        {val?.label}
                      </p>
                    ))}
                </div>
                <div className="actionsContainer">
                  {filters
                    ?.filter((value: any, indx: number) => indx % 2 === 0)
                    ?.map((val: any, index: number) => (
                      <div key={index}>
                        {val?.render(val, index, obj, setObj)}
                      </div>
                    ))}
                </div>
              </div>
              <div>
                <div className="labelsContainer">
                  {filters
                    ?.filter((value: any, indx: number) => indx % 2 !== 0)
                    ?.map((val: any, index: number) => (
                      <p key={index} className="labels">
                        {val?.label}
                      </p>
                    ))}
                </div>
                <div className="actionsContainer">
                  {filters
                    ?.filter((value: any, indx: number) => indx % 2 !== 0)
                    ?.map((val: any, index: number) => (
                      <div key={index}>
                        {val?.render(val, index, obj, setObj)}
                      </div>
                    ))}
                </div>
              </div>
            </div>
            <div className="subContainerMobile">
              <div ref={refMobile}>
                {filters?.map((val: any, index: number) => (
                  <div>{val?.render(val, index, obj, setObj)}</div>
                ))}
              </div>
            </div>
            <div ref={buttonRef} className="buttonContainer">
              {/* <Button
                type="loading"
                src="/loading.svg"
                width="130px"
                height="35px"
                imgWidth={20}
                imgHeight={20}
                borderRadius={5}
                color="white"
                backgroundColor="rgba(60, 141, 188, 1)"
                fontSize={16}
                onClick={SubmitFilters}
                margin="0 15px 0 0"
              >
                Search
              </Button> */}
              <Button
                type="loading"
                src="/loading.svg"
                width="130px"
                height="35px"
                imgWidth={20}
                imgHeight={20}
                backgroundColor="#dc3545"
                borderRadius={5}
                color="white"
                margin="0 10px 0 0"
                fontSize={16}
                onClick={RemoveFilters}
              >
                Remove Filters
              </Button>
            </div>
          </div>
        </Container>
      )}
    </>
  );
}

const Container = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 5px;
  padding: 0 0 1.25rem 0;
  box-shadow: 0 0 1px rgba(0, 0, 0, 0.125), 0 1px 3px rgba(0, 0, 0, 0.2);
  margin: 20px 0 0 0;
  background-color: white;

  .header {
    width: 100%;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding: 1.25rem 1.25rem 0 1.25rem;
    cursor: pointer;

    > div {
      width: 100%;
      display: flex;
      flex-direction: row;
      justify-content: flex-start;
      align-items: center;
    }

    p {
      color: black;
      font-size: 24px;
      font-weight: 700;
      font-family: YekanBakhSemiBold;
      margin: 0 0 0 5px;
    }
  }

  .labelsContainer {
    min-width: max-content;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-end;
  }

  .labels {
    height: 38px;
    margin: 0 0 10px 0;
    display: flex;
    align-items: center;
    color: black;
    text-align: end;
    font-weight: 700;
    font-size: 18px;
  }

  .actionsContainer {
    width: 100%;
    max-width: 425px;
  }

  .buttonContainer {
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    margin: 20px 0 0 0;
  }

  .filtersContainer {
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    height: inherit;
    transition: height 0.5s;
    transition-timing-function: cubic-bezier(0.1, 0.1);
    overflow: hidden;
    padding: 0 1.25rem;
  }
  .subContainerDesktop {
    width: 100%;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    align-items: flex-start;
    height: inherit;
    > div {
      width: 100%;
      display: flex;
      flex-direction: row;
      justify-content: flex-start;
      align-items: flex-start;
      transition: all 0.3s ease-in-out;
      margin: 20px 0 0 0;
    }
    > div:first-child {
      justify-content: flex-end !important;
      margin: 20px 2.5% 0 0;
    }
  }
  .subContainerMobile {
    display: none;
  }

  .noRotate {
    transform: rotate(0);
    transition: all 0.3s ease-in-out;
  }
  .rotate {
    transform: rotate(-180deg);
    transition: all 0.3s ease-in-out;
  }

  @media screen and (max-width: 768px) {
    .subContainerDesktop {
      display: none;
    }
    .subContainerMobile {
      width: 100%;
      display: flex;
      margin: 30px 0 0 0;

      div {
        width: 100%;
      }
    }
  }
`;
