import { execSync } from "node:child_process";

function run(command) {
  execSync(command, { stdio: "inherit" });
}

try {
  run("npx prisma migrate deploy");
} catch {
  console.log("Existing database has no migration history. Applying the additive Saige migration without dropping legacy tables.");
  run("npx prisma db execute --schema prisma/schema.prisma --file prisma/migrations/20261214140000_saige_p0/migration.sql");
  run("npx prisma migrate resolve --applied 20261214140000_saige_p0");
  run("npx prisma db execute --schema prisma/schema.prisma --file prisma/migrations/20261214180000_starting_point/migration.sql");
  run("npx prisma migrate resolve --applied 20261214180000_starting_point");
}
