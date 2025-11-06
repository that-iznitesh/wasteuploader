import Header from "../Header";

export default function HeaderExample() {
  return (
    <Header
      role="public"
      credits={850}
      onLogout={() => console.log("Logout clicked")}
    />
  );
}
