import { Polar } from "@polar-sh/sdk";
import { POLAR_ACCESS_TOKEN, POLAR_SERVER, NODE_ENV } from "@/lib/env";

export const polar = new Polar({
  accessToken: POLAR_ACCESS_TOKEN,
  server:
    POLAR_SERVER === "production" || NODE_ENV === "production"
      ? "production"
      : "sandbox",
});
