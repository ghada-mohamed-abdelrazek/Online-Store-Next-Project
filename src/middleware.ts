import { auth  } from "./services/auth";
export const middleware = auth;
export const config = {
    matcher: ["/cart", "/checkout","/wislist","/orders"],
};