import { baseUrl } from "../config";
import { notFound } from "next/navigation";

export async function UsersList() {
  const [usersListRes] = await Promise.all([
    fetch(`${baseUrl}/users`, {
      cache: "no-store",
    }),
  ]);
  const [usersList] = await Promise.all([usersListRes.json()]);
  if (!usersList) {
    return notFound();
  } else {
    return { usersList };
  }
}
