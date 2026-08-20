export { default } from "next-auth/middleware";

export const config = {
  matcher: ["/admin/dashboard/:path*", "/admin/doctors/:path*", "/admin/appointments/:path*", "/admin/settings/:path*"],
};
