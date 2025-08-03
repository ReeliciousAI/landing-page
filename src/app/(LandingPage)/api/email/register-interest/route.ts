import sql from "@/db/supabase";
import { sendEmail } from "@/lib/emailer";
import { NextRequest, NextResponse } from "next/server";

const HTML = (unsubscribe:string) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank You for Your Interest in ReeliciousAI</title>
  <style>
    /* Base styles */
    body, html {
      margin: 0;
      padding: 0;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      background-color: #f7f9fc;
      color: #333;
      line-height: 1.6;
    }
    
    .email-container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #ffffff;
    }
    
    /* Header with gradient */
    .email-header {
      background: linear-gradient(90deg, #6f4cff, #3a86ff);
      padding: 40px 20px;
      text-align: center;
      border-radius: 0 0 20px 20px;
    }
    
    .logo {
      font-size: 32px;
      font-weight: 800;
      color: white;
      text-shadow: 0 0 15px rgba(0,0,0,0.2);
      margin-bottom: 10px;
      letter-spacing: 0.5px;
    }
    
    .logo span {
      background: linear-gradient(90deg, #ffffff, #e0f7ff);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    
    /* Content styles */
    .email-content {
      padding: 40px 30px;
      color: #444;
    }
    
    .email-heading {
      font-size: 26px;
      font-weight: 700;
      margin-bottom: 25px;
      background: linear-gradient(90deg, #6f4cff, #3a86ff);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    
    .cta-button {
      display: inline-block;
      background: linear-gradient(90deg, #6f4cff, #3a86ff);
      color: white !important;
      text-decoration: none;
      padding: 14px 35px;
      border-radius: 50px;
      font-weight: 600;
      margin: 25px 0;
      text-align: center;
      box-shadow: 0 4px 15px rgba(111, 76, 255, 0.3);
      transition: all 0.3s ease;
    }
    
    .cta-button:hover {
      transform: translateY(-3px);
      box-shadow: 0 7px 20px rgba(111, 76, 255, 0.4);
    }
    
    /* Features section */
    .features {
      display: flex;
      flex-wrap: wrap;
      margin: 30px 0;
      gap: 20px;
    }
    
    .feature {
      flex: 1;
      min-width: 200px;
      background: #f8f9ff;
      border-radius: 12px;
      padding: 20px;
      border-left: 4px solid #6f4cff;
    }
    
    .feature-icon {
      font-size: 24px;
      margin-bottom: 15px;
      color: #6f4cff;
    }
    
    .feature-title {
      font-weight: 600;
      margin-bottom: 8px;
      color: #2a2a2a;
    }
    
    /* Footer */
    .email-footer {
      background: #0a0a0a;
      color: #a0a0a0;
      padding: 30px 20px;
      text-align: center;
      border-radius: 20px 20px 0 0;
    }
    
    .social-links {
      margin: 20px 0;
    }
    
    .social-link {
      display: inline-block;
      width: 40px;
      height: 40px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      margin: 0 8px;
      color: white;
      text-align: center;
      line-height: 40px;
      transition: all 0.3s ease;
    }
    
    .social-link:hover {
      background: linear-gradient(90deg, #6f4cff, #3a86ff);
      transform: translateY(-3px);
    }
    
    .unsubscribe {
      margin-top: 25px;
      font-size: 12px;
      color: #666;
    }
    
    /* Responsive adjustments */
    @media (max-width: 600px) {
      .email-content {
        padding: 30px 20px;
      }
      
      .email-heading {
        font-size: 22px;
      }
      
      .feature {
        min-width: 100%;
      }
    }
  </style>
</head>
<body>
  <div class="email-container">
    <header class="email-header">
      <div class="logo"><span>ReeliciousAI</span></div>
      <h1 style="color: white; font-size: 24px; margin-top: 10px; font-weight: 500;">The Future of Video Content Creation</h1>
    </header>
    
    <div class="email-content">
      <h2 class="email-heading">Thank You for Registering Your Interest!</h2>
      
      <p>Hello</p>
      
      <p>Thank you for joining the ReeliciousAI community! We're thrilled to have you on board as we prepare to revolutionize video content creation with artificial intelligence.</p>
      
      <p>At ReeliciousAI, we're building cutting-edge tools that transform how videos are created, edited, and personalized. You're now part of an exclusive group that will get:</p>
      
      <div class="features">
        <div class="feature">
          <div class="feature-icon">🚀</div>
          <h3 class="feature-title">Early Access</h3>
          <p>Be among the first to experience our platform before public launch</p>
        </div>
        
        <div class="feature">
          <div class="feature-icon">💡</div>
          <h3 class="feature-title">Exclusive Insights</h3>
          <p>Get behind-the-scenes updates on our development progress</p>
        </div>
        
        <div class="feature">
          <div class="feature-icon">🎁</div>
          <h3 class="feature-title">Special Offers</h3>
          <p>Receive launch discounts and special promotions</p>
        </div>
      </div>
      
      <p>We're currently in the final stages of development and expect to launch in early 2025. In the meantime, you can help shape our product by sharing your thoughts on what features you'd like to see.</p>
      
      <div style="text-align: center;">
        <a href="https://reelicious.ai/survey" class="cta-button">Share Your Feedback</a>
      </div>
      
      <p>We'll be in touch soon with more updates. If you have any questions in the meantime, simply reply to this email - we'd love to hear from you!</p>
      
      <p>Best regards,<br>
      <strong>The ReeliciousAI Team</strong></p>
    </div>
    
    <footer class="email-footer">
      <div class="social-links">
        <a href="https://twitter.com/reeliciousai" class="social-link">🐦</a>
        <a href="https://instagram.com/reeliciousai" class="social-link">📸</a>
        <a href="https://linkedin.com/company/reeliciousai" class="social-link">💼</a>
        <a href="https://youtube.com/reeliciousai" class="social-link">▶️</a>
      </div>
      
      <p>ReeliciousAI - Transforming Video Content with AI</p>
      <p>123 Innovation Drive, San Francisco, CA 94107</p>
      
      <div class="unsubscribe">
        <p>You received this email because you registered interest at ReeliciousAI.</p>
        <p><a href="${unsubscribe}" style="color: #a0a0a0;">Unsubscribe</a></p>
        <p>© 2025 ReeliciousAI. All rights reserved.</p>
      </div>
    </footer>
  </div>
</body>
</html>
`;

const TEXT = () => `Thank You for Registering Your Interest in ReeliciousAI!

Hello [First Name],

Thank you for joining the ReeliciousAI community! We're thrilled to have you on board as we prepare to revolutionize video content creation with artificial intelligence.

At ReeliciousAI, we're building cutting-edge tools that transform how videos are created, edited, and personalized. You're now part of an exclusive group that will get:

- Early Access: Be among the first to experience our platform before public launch
- Exclusive Insights: Get behind-the-scenes updates on our development progress
- Special Offers: Receive launch discounts and special promotions

We're currently in the final stages of development and expect to launch in early 2025. In the meantime, you can help shape our product by sharing your thoughts:

Share Your Feedback: https://reelicious.ai/survey

We'll be in touch soon with more updates. If you have any questions in the meantime, simply reply to this email - we'd love to hear from you!

Best regards,
The ReeliciousAI Team

-------------------------
Follow us:
Twitter: https://twitter.com/reeliciousai
Instagram: https://instagram.com/reeliciousai
LinkedIn: https://linkedin.com/company/reeliciousai
YouTube: https://youtube.com/reeliciousai

ReeliciousAI - Transforming Video Content with AI
123 Innovation Drive, San Francisco, CA 94107

You received this email because you registered interest at ReeliciousAI.
Unsubscribe: [UNSUBSCRIBE_LINK]
Update Preferences: [PREFERENCES_LINK]

© 2025 ReeliciousAI. All rights reserved.`;




export async function POST(req: NextRequest) {
  try {
    const {origin} = req.nextUrl
    const body = await req.json();
    const { email } = body;
    try {

      await sql`
        INSERT INTO "public"."Interests" (email) VALUES (${email});
    `;
    } catch {
      return NextResponse.json({
        message:"Email already registered"
      }, {status:200})
    }
    const params = new URLSearchParams([["email",email]])
    const info = await sendEmail(
      email,
      "Thank you for registering your interest",
      TEXT(),
      HTML(origin+"/email-unsubscribe?"+params.toString())
    );
    return NextResponse.json({
      message: "Email registered"
    }, { status: 200 });
  } catch (e){
    console.log(e)
    return new Response(null, { status: 500 });
  }
}
