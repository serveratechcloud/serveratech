export const siteConfig = {
  name: "ServeratechCloud",
  description:
    "Premium hosting and Proxmox-powered VPS infrastructure — silent, strong, and always awake.",
  domain: "serveratech.biz.id",
  url: "https://serveratech.biz.id",
  supportEmail: "support@serveratech.biz.id",
  whmcs: {
    baseUrl: process.env.NEXT_PUBLIC_WHMCS_BASE_URL ?? "https://client.serveratech.biz.id",
    clientAreaPath: "/clientarea.php",
    cartPath: "/cart.php",
    loginPath: "/clientarea.php",
    registerPath: "/register.php",
    submitTicketPath: "/submitticket.php",
    knowledgeBasePath: "/knowledgebase.php",
    productIds: {
      hostingShared: "",
      hostingBusiness: "",
      vpsStarter: "",
      vpsPro: "",
      vpsEnterprise: "",
    },
  },
} as const;

export function whmcsUrl(path: string) {
  const url = new URL(path, siteConfig.whmcs.baseUrl);
  return url.toString();
}

export function whmcsAddToCartUrl(productId: string) {
  if (!productId) return whmcsUrl(siteConfig.whmcs.cartPath);
  const url = new URL(siteConfig.whmcs.cartPath, siteConfig.whmcs.baseUrl);
  url.searchParams.set("a", "add");
  url.searchParams.set("pid", productId);
  return url.toString();
}
