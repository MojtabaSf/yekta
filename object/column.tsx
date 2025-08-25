"use client";

import { useRouter } from "next/navigation";
import { SetStateAction } from "react";

const TableColumn = {
  headerRowColor: "rgba(249, 249, 249, 1)",
  evenRowsBackground: "rgba(242, 242, 242, 1)",
  cellsFontSize: "14px",
  columns: [
    {
      id: 1,
      title: "Row",
      columnWidth: "70px",
      render: (item: any) => {
        return item?.id;
      },
    },
    {
      id: 2,
      title: "Name",
      columnWidth: "160px",
      render: (item: any) => {
        return item?.name;
      },
    },
    {
      id: 3,
      title: "Number",
      columnWidth: "150px",
      render: (item: any) => {
        return item?.phone;
      },
    },
    {
      id: 4,
      title: "City",
      columnWidth: "120px",
      render: (item: any) => {
        return item?.address?.city;
      },
    },
    {
      id: 5,
      title: "Email",
      columnWidth: "220px",
      render: (item: any) => {
        return item?.email;
      },
    },
    {
      id: 6,
      title: "Details Modal",
      columnWidth: "100px",
      render: (item: any, setState: SetStateAction<any>) => {
        return (
          <img
            src="/edit.svg"
            width={15}
            height={15}
            onClick={() => {
              setState(item);
            }}
            style={{ cursor: "pointer" }}
          />
        );
      },
    },
    {
      id: 7,
      title: "More",
      columnWidth: "60px",
      render: (item: any) => {
        return (
          <img
            src="/bold-arrow.svg"
            width={12}
            height={12}
            style={{ transform: "rotate(-90deg)", cursor: "pointer" }}
            onClick={() => {
              useRouter().push(`/user/${item?.id}`);
            }}
          />
        );
      },
    },
  ],
};

export default TableColumn;
