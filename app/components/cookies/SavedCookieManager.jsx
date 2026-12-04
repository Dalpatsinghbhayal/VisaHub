import { cookies } from "next/headers";
import CookieManager from "./CookieManager";
import { CONSENT_COOKIE, decodePrefs } from "../../cookies/consent";

// Reads the saved choice on the server, so the switches open in the right state.
// page.jsx wraps this in <Suspense> (needed because cookies() is request-time data).
export default async function SavedCookieManager() {
  const cookieStore = await cookies();
  const saved = decodePrefs(cookieStore.get(CONSENT_COOKIE)?.value);
  return <CookieManager saved={saved} />;
}
