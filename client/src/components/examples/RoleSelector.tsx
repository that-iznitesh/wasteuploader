import RoleSelector from "../RoleSelector";
import { useState } from "react";

export default function RoleSelectorExample() {
  const [role, setRole] = useState("public");
  
  return <RoleSelector selectedRole={role} onRoleChange={setRole} />;
}
