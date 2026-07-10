import { Request, Response } from 'express';
// Endpoint: Send Real Email via EmailJS
export const sendEmail = async (req: Request, res: Response) => {
  const { to, subject, body } = req.body;

  try {
    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        service_id: "service_xw7k85y",
        template_id: "template_1gitqyj",
        user_id: "ZFnEUVSq5ekCN4kmV",
        template_params: {
          to_email: to,
          subject: subject,
          message: body
        }
      })
    });

    if (response.ok) {
      console.log(`[REAL EMAIL SENT] Successfully sent email to ${to} via EmailJS`);
      res.json({
        success: true,
        mode: "real",
        message: "Real email sent successfully via EmailJS!"
      });
    } else {
      const errorText = await response.text();
      console.error("EmailJS failed to send email:", errorText);
      res.status(500).json({
        success: false,
        error: errorText || "Failed to send email via EmailJS."
      });
    }
  } catch (error: any) {
    console.error("EmailJS failed to send email:", error);
    res.status(500).json({
      success: false,
      error: error.message || "Failed to connect to EmailJS."
    });
  }
};
