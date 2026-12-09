import { redirect } from "next/navigation";
import { currentAccountId } from "@/server/services/tracking";

/** Steps after the device choice need an account: anyone without one is sent to create it, then returned here. */
export async function RequireAccount({ next }: { next: string }) {
  if (!(await currentAccountId())) redirect(`/signup?next=${encodeURIComponent(next)}`);
  return null;
}
