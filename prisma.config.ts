// https://www.prisma.io/docs/orm/reference/prisma-config-reference#migrationsseed
// prisma.config.ts
import path from "node:path";
import { defineConfig } from "prisma/config";
// import 'dotenv/config'; // 혹은 require('dotenv').config();
import { config } from "dotenv";
// import { env } from "node:process";
// import type { PrismaConfig } from "prisma";


// 환경별 .env 파일 로드
const loadEnvConfig = () => {
  const nodeEnv = process.env.NODE_ENV;

  if (nodeEnv === 'production') {
    config({ path: '.env.production' });
  } else if (nodeEnv === 'development') {
    config({ path: '.env.development' });
  } else {
    // 기본값으로 .env 로드
    config({ path: '.env' });
  }
};

config();
// 환경 설정 로드
loadEnvConfig();

// export default defineConfig({
//   // schema: path.join("prisma", "models", "_base-schema_.prisma"),
//   schema: path.join("prisma", "schema.prisma"),
//   migrations: {
//     // path: path.join("prisma", "migrations"),
//     seed: "tsx prisma/seed/index.ts"
//   },
//   datasource: {
//     url: env("DATABASE_URL"),
//     shadowDatabaseUrl: env("SHADOW_DATABASE_URL"),
//   }
// } as any);


export default defineConfig({
  schema: "prisma/schema.prisma",
  // schema: "prisma/schema.prisma",
  // schema: [
  //   path.join("prisma", "schema.prisma"),
  //   path.join("prisma", "models", "webinar.prisma"),
  //   path.join("prisma", "models", "webinar-channel.prisma"),
  //   path.join("prisma", "models", "user.prisma"),
  //   path.join("prisma", "models", "ticket-coupon.prisma"),
  //   path.join("prisma", "models", "settlement.prisma"),
  //   path.join("prisma", "models", "send-message-service.prisma"),
  //   path.join("prisma", "models", "plan.prisma"),
  //   path.join("prisma", "models", "order-payment.prisma"),
  //   path.join("prisma", "models", "notification.prisma"),
  //   path.join("prisma", "models", "message.prisma"),
  //   path.join("prisma", "models", "job-scheduler.prisma"),
  //   path.join("prisma", "models", "image.prisma"),
  //   path.join("prisma", "models", "group-role.prisma"),
  //   path.join("prisma", "models", "file-bucket.prisma"),
  //   path.join("prisma", "models", "email.prisma"),
  //   path.join("prisma", "models", "customer-story.prisma"),
  //   path.join("prisma", "models", "compnay.prisma"),
  //   path.join("prisma", "models", "board.prisma"),
  //   path.join("prisma", "models", "banner.prisma"),
  //   path.join("prisma", "models", "auth.prisma"),
  //   path.join("prisma", "models", "assessment.prisma"),
  //   path.join("prisma", "models", "_base-schema_.prisma")
  // ],
  // migrations: {
  //   path: "prisma/migrations",
  //   seed: 'tsx prisma/seed.ts',
  // },
  // datasource: {
  //   provider: "postgresql",
  //   url: process.env.DATABASE_URL || 'postgresql://postgres:123456@localhost:5432/webinow25dev?schema=public',
  //   relationMode: "prisma",
  // }
  migrations: {
    path: path.join("prisma", "migrations"),
    seed: "tsx prisma/seed/index.ts",
  },
  datasource: {
    url: process.env.DATABASE_URL || '',
  },
});
