import { ConfidentialClientApplication } from "@azure/msal-node";

// Azure AD App Credentials
const clientId = process.env.GRAPH_CLIENT_ID;
const clientSecret = process.env.GRAPH_SECRET;
const tenantId = process.env.GRAPH_TENANT_ID;
const graphEndpoint = "https://graph.microsoft.com";

export async function sendEmail(
  to: string,
  subject: string,
  text: string,
  html: string
) {
  // Configure MSAL for OAuth2
  const msalConfig = {
    auth: {
      clientId: clientId!,
      clientSecret: clientSecret!,
      authority: `https://login.microsoftonline.com/${tenantId}`,
    },
  };

  const cca = new ConfidentialClientApplication(msalConfig);

  // Acquire Token
  const tokenResponse = await cca.acquireTokenByClientCredential({
    scopes: [`${graphEndpoint}/.default`],
  });
  const accessToken = tokenResponse?.accessToken;

  // Email Payload
  const emailPayload = {
    message: {
      subject,
      body: {
        contentType: "HTML",
        content: html,
      },
      toRecipients: [
        {
          emailAddress: { address: to },
        },
      ],
    },
    saveToSentItems: false,
  };

  // Send Email via Microsoft Graph API
  const response = await fetch(
    `${graphEndpoint}/v1.0/users/${process.env.OUTLOOK_EMAIL}/sendMail`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(emailPayload),
    }
  );

  return response
}
