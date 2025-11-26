import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  route("contact-us", "pages/Contact-us.tsx"),
  index("pages/Home.tsx"),
  route("privacy-policy", "pages/privacy-policy.tsx"),
  route("terms-of-service", "pages/terms-of-service.tsx"),
] satisfies RouteConfig[];
