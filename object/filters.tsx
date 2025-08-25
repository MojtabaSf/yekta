"use client";

import Input from "@/components/common/client/Input";

const FiltersArray = [
  {
    id: 0,
    label: "Name",
    key: "name",
    type: "input",
    render: (val: any, index: number, obj: any, setObj: any) => {
      return <Input key={val.id} item={val} obj={obj} setObj={setObj} />;
    },
  },
  {
    id: 0,
    label: "Email",
    key: "email",
    type: "input",
    render: (val: any, index: number, obj: any, setObj: any) => {
      return <Input key={val.id} item={val} obj={obj} setObj={setObj} />;
    },
  },
];

export default FiltersArray;
