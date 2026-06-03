import { redirect } from "next/navigation";

export default function DashboardPage() {
  const appUrl = process.env.NEXT_PUBLIC_FORTUNA_APP_URL ?? "/";
  redirect(appUrl);
}
