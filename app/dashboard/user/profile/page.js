import SimpleForm from "@/components/SimpleForm";

export default function Page() {
  return <SimpleForm title="Profile" path="/api/users/me" method="PATCH" fields={[["name", "Name"], ["image", "Profile image link"], ["phone", "Phone"], ["address", "Address"]]} />;
}