import { UsersList } from "@/api/server/api";
import UserCard from "@/components/user/user-card";
import { userType } from "@/types/types";
import style from "../../page.module.css";

export default async function UserInformation({ params }: any) {
  const users = await UsersList();
  const param = await params;

  const userDetail: userType = users?.usersList?.filter(
    (x: userType) => x.id == param?.slug?.[0]
  )?.[0];

  return (
    <main className={style.main}>
      <UserCard userDetail={userDetail} />
    </main>
  );
}
