export default () => ({
  port: Number(process.env.PORT ?? 3000),
  twilioAccount: process.env.TWILIO_ACCOUNT_SID,
  twilioAuthToken: process.env.TWILIO_AUTH_TOKEN,
  twilioVerificationService: process.env.TWILIO_VERIFICATION_SERVICE_SID,
  twilioMessagingService: process.env.TWILIO_MESSAGING_SERVICE_SID,
  urlSendGrid: process.env.URL_SEND_GRID,
  sendGridApiKey: process.env.SENDGRID_API_KEY,
  emailNoReply: process.env.EMAIL_NO_REPLY,
  emailIT: process.env.EMAIL_IT,
  templateIdGeneric: process.env.TEMPLATE_ID_GENERIC,
});
