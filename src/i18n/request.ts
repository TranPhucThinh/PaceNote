import { getRequestConfig } from "next-intl/server";
import messages from "../../messages/vi.json";

// Vietnamese only for now; add a locale switch here when English arrives.
export default getRequestConfig(async () => ({ locale: "vi", messages, timeZone: "Asia/Ho_Chi_Minh" }));
