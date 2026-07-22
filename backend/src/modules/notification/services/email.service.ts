import nodemailer from "nodemailer";

export class EmailService {

  private transporter =
    nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
      }
    });

  async sendAlert(
    prediction: string,
    confidence: number,
    mitigation: string
  ) {

    await this.transporter.sendMail({

      from:
        process.env.EMAIL_USER,

      to:
        process.env.ALERT_EMAIL,

      subject:
        `[${prediction}] Smart Incident Alert`,

      html: `
        <h2>Smart IT Incident Prediction</h2>

        <p>
          Prediction:
          <b>${prediction}</b>
        </p>

        <p>
          Confidence:
          <b>${confidence.toFixed(2)}%</b>
        </p>

        <p>
          Recommended Mitigation:
        </p>

        <p>
          ${mitigation}
        </p>

        <hr>

        <small>
          Generated automatically by AI Prediction Engine
        </small>
      `
    });

  }

}