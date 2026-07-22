import dotenv from "dotenv";
import { EmailService }
from "../modules/notification/services/email.service";

dotenv.config();

async function main() {

  const emailService =
    new EmailService();

  await emailService.sendAlert(
    "CRITICAL",
    99.5,
    `
    CPU usage exceeds threshold.
    Restart service and scale resources.
    `
  );

  console.log(
    "Email sent successfully!"
  );

}

main();