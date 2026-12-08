const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const address = process.env.SITE_URL || (productionHost && `https://${productionHost}`);

// Use a stable production origin across previews and local builds.
export const siteOrigin = address ? new URL(address).origin : undefined;
export const siteTitle = 'Anh Khoa — Portfolio thiết kế UI/UX và nhận diện thương hiệu';
export const siteDescription = 'Khám phá các dự án UI/UX, nhận diện thương hiệu và typography của Anh Khoa, sinh viên thiết kế đồ họa tại TP.HCM, từ giao diện AI Study Hub đến Nhịp Café.';
