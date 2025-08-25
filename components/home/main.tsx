"use client";

import { useState, useEffect, Suspense } from "react";
import styled from "styled-components";
import { Users } from "@/api/client/api";
import { userType, filterType } from "@/types/types";
import Table from "../common/client/table";
import TableColumn from "@/object/column";
import Filter from "../common/client/filter";
import FiltersArray from "@/object/filters";
import Spinner from "../common/spinner";

export default function HomeComponent() {
  const [users, setUsers] = useState<userType[] | undefined>(undefined);
  const [copyArray, setCopyArray] = useState<userType[]>([]);
  const [filters, setFilters] = useState<filterType>({ name: "", email: "" });

  useEffect(() => {
    Users.usersList().then((res: any) => {
      setUsers(res.data);
      setCopyArray(res.data);
    });
  }, []);

  useEffect(() => {
    if (filters.name != "" && filters.email == "") {
      setUsers(copyArray?.filter((x: userType) => x.name.match(filters.name)));
    } else if (filters.name == "" && filters.email != "") {
      setUsers(
        copyArray?.filter((x: userType) => x.email.match(filters.email))
      );
    } else if (filters.name != "" && filters.email != "") {
      setUsers(
        copyArray?.filter(
          (x: userType) =>
            x.email.match(filters.email) && x.name.match(filters.name)
        )
      );
    } else {
      setUsers(copyArray);
      console.log("error");
    }
  }, [filters]);

  function RemoveFilters() {
    setFilters({ name: "", email: "" });
  }

  return (
    <Container>
      <Filter
        obj={filters}
        setObj={setFilters}
        filters={FiltersArray}
        RemoveFilters={RemoveFilters}
      />
      {!users || users.length == 0 ? (
        <Spinner width="200px" height="200px" />
      ) : (
        <Table data={users} Column={TableColumn} />
      )}
    </Container>
  );
}

const Container = styled.section`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;
