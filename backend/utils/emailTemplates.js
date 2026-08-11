const wrapper = (title, bodyHtml) => `
<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background-color:#0f0f13;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#0f0f13;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="480" cellpadding="0" cellspacing="0" style="background-color:#17171d;border-radius:12px;overflow:hidden;border:1px solid #262631;">
          <tr>
            <td style="background:linear-gradient(90deg,#6366f1,#8b5cf6);padding:24px 32px;">
              <h1 style="margin:0;color:#fff;font-size:20px;letter-spacing:0.5px;">📚 Knowledge Vault</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;color:#d4d4d8;">
              <h2 style="color:#fff;font-size:18px;margin-top:0;">${title}</h2>
              ${bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px;background-color:#111115;color:#71717a;font-size:12px;">
              © ${new Date().getFullYear()} Knowledge Vault — AI-Powered Smart Digital Library
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

const verifyEmailTemplate = (name, link) =>
  wrapper(
    "Verify your email address",
    `<p>Hi ${name},</p>
     <p>Thanks for joining Knowledge Vault. Please confirm your email address to activate your account.</p>
     <p style="text-align:center;margin:28px 0;">
       <a href="${link}" style="background:#6366f1;color:#fff;padding:12px 28px;border-radius:8px;text-decoration:none;font-weight:600;">Verify Email</a>
     </p>
     <p style="font-size:13px;color:#a1a1aa;">If the button doesn't work, copy this link: <br/>${link}</p>
     <p style="font-size:13px;color:#a1a1aa;">This link expires in 24 hours.</p>`
  );

const resetPasswordTemplate = (name, link) =>
  wrapper(
    "Reset your password",
    `<p>Hi ${name},</p>
     <p>We received a request to reset your password. Click below to set a new one.</p>
     <p style="text-align:center;margin:28px 0;">
       <a href="${link}" style="background:#8b5cf6;color:#fff;padding:12px 28px;border-radius:8px;text-decoration:none;font-weight:600;">Reset Password</a>
     </p>
     <p style="font-size:13px;color:#a1a1aa;">If the button doesn't work, copy this link: <br/>${link}</p>
     <p style="font-size:13px;color:#a1a1aa;">This link expires in 1 hour. If you didn't request this, ignore this email.</p>`
  );

module.exports = { verifyEmailTemplate, resetPasswordTemplate };
