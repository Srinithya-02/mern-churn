# # import smtplib
# # from email.mime.text import MIMEText
# # from email.mime.multipart import MIMEMultipart

# # EMAIL = "ramyavuppala2006@gmail.com"
# # PASSWORD = "perhcpwhbfhvhfzr"


# # def send_offer_email(to_email, offer_title, description):

# #     subject = "🎁 New Special Offer Available!"

# #     body = f"""
# # Hello,

# # A new special offer is available for you!

# # Offer: {offer_title}

# # Details:
# # {description}

# # Login to your account to redeem it.

# # Best regards,
# # OTT Platform
# # """

# #     msg = MIMEMultipart()
# #     msg["From"] = EMAIL
# #     msg["To"] = to_email
# #     msg["Subject"] = subject

# #     msg.attach(MIMEText(body, "plain"))

# #     try:
# #         server = smtplib.SMTP("smtp.gmail.com", 587)
# #         server.starttls()
# #         server.login(EMAIL, PASSWORD)
# #         server.sendmail(EMAIL, to_email, msg.as_string())
# #         server.quit()
# #     except Exception as e:
# #         print("Email error:", e)





# import smtplib
# from email.mime.text import MIMEText
# from email.mime.multipart import MIMEMultipart

# EMAIL = "ramyavuppala2006@gmail.com"
# PASSWORD = "perhcpwhbfhvhfzr"


# def send_offer_email(to_email, offer_title, description):

#     subject = "🎁 New Special Offer Available!"

#     html_body = f"""
#     <html>
#     <body style="font-family: Arial; background:#f5f5f5; padding:30px;">
    
#         <div style="max-width:600px;margin:auto;background:white;padding:30px;border-radius:10px;">
        
#             <h2 style="color:#0f172a;">🎬 OTT Platform</h2>

#             <h3 style="color:#16a34a;">
#                 A New Offer Just For You!
#             </h3>

#             <p>
#                 Hello,
#             </p>

#             <p>
#                 We are excited to bring you a special offer.
#             </p>

#             <div style="background:#f1f5f9;padding:15px;border-radius:8px;margin:20px 0;">
#                 <strong>{offer_title}</strong>
#                 <p>{description}</p>
#             </div>

#             <a href="http://localhost:5173/offers"
#                style="display:inline-block;padding:12px 20px;background:#16a34a;color:white;text-decoration:none;border-radius:6px;">
#                Redeem Offer
#             </a>

#             <p style="margin-top:30px;color:#64748b;font-size:14px;">
#                 Thank you for using our platform.
#             </p>

#         </div>

#     </body>
#     </html>
#     """

#     msg = MIMEMultipart("alternative")
#     msg["From"] = EMAIL
#     msg["To"] = to_email
#     msg["Subject"] = subject

#     msg.attach(MIMEText(html_body, "html"))

#     try:
#         server = smtplib.SMTP("smtp.gmail.com", 587)
#         server.starttls()
#         server.login(EMAIL, PASSWORD)

#         server.sendmail(
#             EMAIL,
#             to_email,
#             msg.as_string()
#         )

#         server.quit()

#         print("Email sent to:", to_email)

#     except Exception as e:
#         print("Email error:", e)



import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart


EMAIL = "ramyavuppala2006@gmail.com"
PASSWORD = "sxqmbslcscbyetan"


def send_offer_email(to_email, offer_title, description):

    subject = "🎁 New OTT Offer Available!"

    html_body = f"""
    <html>
    <body style="font-family:Arial;background:#f4f6f9;padding:30px;">

        <div style="max-width:600px;margin:auto;background:white;padding:30px;border-radius:10px;">

            <h2 style="color:#0f172a;">🎬 OTT Platform</h2>

            <h3 style="color:#16a34a;">
                Exclusive Offer For You!
            </h3>

            <p>Hello,</p>

            <p>We have a special offer waiting for you.</p>

            <div style="background:#f1f5f9;padding:15px;border-radius:8px;margin:20px 0;">
                <strong>{offer_title}</strong>
                <p>{description}</p>
            </div>

            <a href="http://localhost:5173/offers"
               style="display:inline-block;padding:12px 22px;background:#16a34a;color:white;text-decoration:none;border-radius:6px;">
               Redeem Offer
            </a>

            <p style="margin-top:30px;color:#64748b;font-size:14px;">
                Thank you for using our platform.
            </p>

        </div>

    </body>
    </html>
    """

    msg = MIMEMultipart("alternative")
    msg["From"] = EMAIL
    msg["To"] = to_email
    msg["Subject"] = subject

    msg.attach(MIMEText(html_body, "html"))

    try:
        server = smtplib.SMTP("smtp.gmail.com", 587, timeout=10)
        server.starttls()
        server.login(EMAIL, PASSWORD)

        server.sendmail(EMAIL, to_email, msg.as_string())

        server.quit()

        print(f"✅ Offer email sent to {to_email}")

    except Exception as e:
        print(f"❌ Email error for {to_email}:", e)