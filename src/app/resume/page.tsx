import { redirect } from "next/navigation";
import { PROFILE } from "@/data/portfolio";

export default function ResumeRedirectPage() {
  redirect(PROFILE.resumeUrl);
}
