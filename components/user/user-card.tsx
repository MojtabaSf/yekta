import style from "./user-card.module.css";

export default function UserCard({ userDetail }: any) {
  return (
    <section className={style.container}>
      <div>
        <p>name:</p>
        <span>{userDetail?.name}</span>
      </div>
      <div>
        <p>Number:</p>
        <span>{userDetail?.phone}</span>
      </div>
      <div>
        <p>City:</p>
        <span>{userDetail?.address?.city}</span>
      </div>
      <div>
        <p>Email:</p>
        <span>{userDetail?.email}</span>
      </div>
    </section>
  );
}
