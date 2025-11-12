export const getOtpHtml = ({ email, otp }) => {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Authentication App Verification Code</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f6f7fb;
      color: #111;
      padding: 20px;
      text-align: center;
    }
    .box {
      background: #fff;
      max-width: 500px;
      margin: 0 auto;
      padding: 30px;
      border-radius: 8px;
      border: 1px solid #e5e7eb;
    }
    h1 { font-size: 20px; margin-bottom: 10px; }
    p { color: #444; font-size: 14px; line-height: 1.5; }
    .otp {
      display: inline-block;
      background: #f3f4f6;
      border: 1px solid #e5e7eb;
      border-radius: 6px;
      padding: 10px 16px;
      font-size: 28px;
      font-weight: bold;
      letter-spacing: 6px;
      margin: 16px 0;
    }
    small { color: #666; display: block; margin-top: 8px; }
  </style>
</head>
<body>
  <div class="box">
    <h1>Verify your email - ${email}</h1>
    <p>Use the code below to complete your sign-in to Authentication App:</p>
    <div class="otp">${otp}</div>
    <small>This code will expire in <strong>5 minutes</strong>.</small>
    <small>If you didn't request this, please ignore this email.</small>
  </div>
</body>
</html>`;
};


export const getVerifyEmailHtml = ({ email, token }) => {
  const appName = process.env.APP_NAME || "Authentication App";
  const baseUrl = process.env.FRONTEND_URL || "http://localhost:5173";
  const verifyUrl = `${baseUrl.replace(/\/+$/, "")}/token/${encodeURIComponent(token)}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${appName} Email Verification</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f6f7fb;
      color: #111;
      padding: 20px;
      text-align: center;
    }
    .box {
      background: #fff;
      max-width: 500px;
      margin: 0 auto;
      padding: 30px;
      border-radius: 8px;
      border: 1px solid #e5e7eb;
    }
    h1 { font-size: 20px; margin-bottom: 10px; }
    p { color: #444; font-size: 14px; line-height: 1.5; }
    a.btn {
      display: inline-block;
      background: #111827;
      color: #fff;
      text-decoration: none;
      padding: 10px 18px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 600;
      margin: 16px 0;
    }
    small { color: #666; display: block; margin-top: 8px; }
    a.link { color: #111827; word-break: break-all; }
  </style>
</head>
<body>
  <div class="box">
    <h1>Verify your account - ${email}</h1>
    <p>Thanks for registering with ${appName}. Click the button below to verify your account.</p>
    <a href="${verifyUrl}" class="btn" target="_blank">Verify Account</a>
    <p>If the button doesn't work, use this link:</p>
    <a href="${verifyUrl}" class="link" target="_blank">${verifyUrl}</a>
    <small>If you didn't request this, please ignore this email.</small>
    <small>© ${new Date().getFullYear()} ${appName}. All rights reserved.</small>
  </div>
</body>
</html>`;
};
