import ResetForm from "@/components/ResetForm";

export default async function Page({ searchParams }) {
  const { token } = await searchParams;
  return <ResetForm token={token} />;
}