import SimpleForm from "@/components/SimpleForm";

export default function Page() {
  return <SimpleForm title="Become a Seller" path="/api/users/apply" method="POST" fields={[["businessName", "Business name"], ["businessDescription", "Description"], ["nidOrDocument", "NID/document link (https)"]]} />;
}