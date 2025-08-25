"use client";
import styled from "styled-components";
import { useRef, useState } from "react";
import Modal from "./modal";
import UserCard from "@/components/user/user-card";
import { userType } from "@/types/types";
import Image from "next/image";

type TableType = {
  data: any;
  Column: any;
};

export default function Table({ data, Column }: TableType) {
  const refMain = useRef<any>("");
  const refSecond = useRef<any>("");
  const [showDetailsModal, setShowDetailsModal] = useState<string>("false");
  const [userDetail, setUserDetail] = useState<userType | undefined>();

  function UserModal(val: userType) {
    setShowDetailsModal("true");
    setUserDetail(val);
  }

  return (
    <MainContainer>
      <Modal
        openModal={showDetailsModal}
        setOpenModal={setShowDetailsModal}
        padding="20px"
        maxWidth={450}
        maxwidthmobile={350}
      >
        <Image
          src="/x-close.svg"
          width={20}
          height={20}
          alt=""
          onClick={() => {
            setShowDetailsModal("false");
          }}
        />
        <UserCard userDetail={userDetail} />
      </Modal>
      <TableContainer
        className="tableScroll"
        ref={refMain}
        headerfontsize={Column?.headerFontSize}
        cellfontsize={Column?.cellsFontSize}
        headerrowcolor={Column?.headerRowColor}
      >
        <div className="overflow" ref={refSecond}>
          <table>
            <thead>
              <tr>
                {Column?.columns?.map((val: any, index: number) => (
                  <th
                    key={val.id}
                    style={{
                      width: val?.columnWidth,
                    }}
                  >
                    {val?.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data?.map((item: any, indx: number) => (
                <tr
                  key={item?.id}
                  style={{
                    backgroundColor:
                      indx % 2 !== 0 ? Column?.evenRowsBackground : "white",
                  }}
                  onClick={() => {}}
                >
                  {Column?.columns?.map((val: any, index: number) => (
                    <td
                      key={val?.id}
                      style={{
                        width: val?.columnWidth,
                      }}
                    >
                      {val?.render(item, UserModal)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TableContainer>
    </MainContainer>
  );
}

const MainContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
`;

type TableContainerType = {
  scrollshow?: string;
  headerfontsize?: string;
  cellfontsize?: string;
  headerrowcolor?: string;
};

const TableContainer = styled.section<TableContainerType>`
  width: 100%;
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  margin: 20px 0 0 0;
  border-radius: 5px;
  box-shadow: 0 0 1px rgba(0, 0, 0, 0.125), 0 1px 3px rgba(0, 0, 0, 0.2);
  overflow-x: scroll;

  .overflow {
    width: 100%;
    min-width: max-content;
    display: flex;
    align-items: flex-start;
    justify-content: flex-start;
  }

  table {
    direction: ltr;
    width: 100%;
    display: flex;
    flex-direction: column;
  }

  thead > tr {
    background-color: ${(props) =>
      props.headerrowcolor ? props.headerrowcolor : "lightgray"};
    border-radius: 5px 5px 0 0;
  }

  tbody > tr:last-child {
    border-radius: 0 0 5px 5px;
  }

  tr {
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    background-color: ${(props) => props.headerrowcolor};
  }

  td,
  th {
    justify-content: center;
    align-items: center;
    display: flex;
  }

  th {
    font-size: ${(props) => props.headerfontsize};
    color: black;
    padding: 10px 0;
  }
  td {
    font-size: ${(props) => props.cellfontsize};
    padding: 10px 0;
  }

  p {
    margin: 0;
  }
`;
