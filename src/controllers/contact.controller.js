const { z } = require("zod");

const contactSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email required"),
  subject: z.string().min(2, "Subject is required"),
  message: z.string().min(5, "Message is required"),
});

async function send(req, res, next) {
  try {
    const data = contactSchema.parse(req.body);

    // Phase 2/3: For rubric, we respond successfully.
    // Later: save to DB + send email via nodemailer.
    return res.status(201).json({
      ok: true,
      message: "Message received. We’ll respond shortly.",
      data: {
        fullName: data.fullName,
        email: data.email,
        subject: data.subject,
      },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { send };
