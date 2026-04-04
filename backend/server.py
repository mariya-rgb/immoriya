from fastapi import FastAPI, APIRouter, HTTPException, BackgroundTasks
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Company email mapping
COMPANY_EMAILS = {
    "immoriya": "mariya@immoriya.de",
    "energiya": "energiya@immoriya.de",
    "mynah": "mynah@immoriya.de",
    "mk": "buchung@mkimmobilienverwaltung.de",
    "sanierung": "energiya@immoriya.de",
    "projektentwicklung": "mariya@immoriya.de",
    "verkauf": "mynah@immoriya.de",
    "partnerschaft": "mariya@immoriya.de",
    "monteurvermietung": "buchung@mkimmobilienverwaltung.de",
    "sonstiges": "mariya@immoriya.de"
}

# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class ContactFormRequest(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    subject: str
    message: str
    company_id: Optional[str] = None


class ContactFormResponse(BaseModel):
    id: str
    status: str
    message: str
    email_sent: bool = False


class ContactInquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: Optional[str] = None
    subject: str
    message: str
    company_id: Optional[str] = None
    recipient_email: str
    status: str = "pending"
    email_sent: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str


# Email sending function (with SendGrid support when API key is available)
async def send_contact_email(inquiry: ContactInquiry):
    """
    Attempts to send email via SendGrid if API key is configured.
    Otherwise, logs the inquiry for manual follow-up.
    """
    sendgrid_api_key = os.environ.get('SENDGRID_API_KEY')
    sender_email = os.environ.get('SENDER_EMAIL', 'noreply@immoriya.de')
    
    if sendgrid_api_key:
        try:
            from sendgrid import SendGridAPIClient
            from sendgrid.helpers.mail import Mail
            
            html_content = f"""
            <html>
                <body style="font-family: Arial, sans-serif; line-height: 1.6;">
                    <h2 style="color: #3B82F6;">Neue Kontaktanfrage - immoriya</h2>
                    <hr style="border-color: #e5e7eb;">
                    <p><strong>Von:</strong> {inquiry.name}</p>
                    <p><strong>E-Mail:</strong> <a href="mailto:{inquiry.email}">{inquiry.email}</a></p>
                    <p><strong>Telefon:</strong> {inquiry.phone or 'Nicht angegeben'}</p>
                    <p><strong>Betreff:</strong> {inquiry.subject}</p>
                    <hr style="border-color: #e5e7eb;">
                    <h3>Nachricht:</h3>
                    <div style="background: #f9fafb; padding: 15px; border-radius: 8px;">
                        <p>{inquiry.message}</p>
                    </div>
                    <hr style="border-color: #e5e7eb;">
                    <p style="color: #6b7280; font-size: 12px;">
                        Diese Anfrage wurde über die immoriya Website gesendet.<br>
                        Anfrage-ID: {inquiry.id}
                    </p>
                </body>
            </html>
            """
            
            message = Mail(
                from_email=sender_email,
                to_emails=inquiry.recipient_email,
                subject=f"Neue Anfrage: {inquiry.subject} von {inquiry.name}",
                html_content=html_content
            )
            
            sg = SendGridAPIClient(sendgrid_api_key)
            response = sg.send(message)
            
            if response.status_code == 202:
                logger.info(f"Email sent successfully to {inquiry.recipient_email}")
                return True
            else:
                logger.warning(f"Email sending returned status {response.status_code}")
                return False
                
        except Exception as e:
            logger.error(f"Failed to send email: {str(e)}")
            return False
    else:
        logger.info(f"SendGrid not configured. Inquiry {inquiry.id} saved to database for manual follow-up.")
        return False

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks


# Contact Form Endpoint
@api_router.post("/contact", response_model=ContactFormResponse)
async def submit_contact_form(request: ContactFormRequest, background_tasks: BackgroundTasks):
    """
    Submit a contact form inquiry.
    - Saves the inquiry to the database
    - Attempts to send email notification if SendGrid is configured
    - Routes to appropriate company email based on subject/company
    """
    try:
        # Determine recipient email based on subject or company_id
        recipient_email = COMPANY_EMAILS.get(
            request.company_id, 
            COMPANY_EMAILS.get(request.subject, COMPANY_EMAILS["sonstiges"])
        )
        
        # Create inquiry object
        inquiry = ContactInquiry(
            name=request.name,
            email=request.email,
            phone=request.phone,
            subject=request.subject,
            message=request.message,
            company_id=request.company_id,
            recipient_email=recipient_email
        )
        
        # Save to database
        doc = inquiry.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        await db.contact_inquiries.insert_one(doc)
        
        # Attempt to send email in background
        email_sent = await send_contact_email(inquiry)
        
        # Update email_sent status in database
        await db.contact_inquiries.update_one(
            {"id": inquiry.id},
            {"$set": {"email_sent": email_sent, "status": "sent" if email_sent else "saved"}}
        )
        
        return ContactFormResponse(
            id=inquiry.id,
            status="success",
            message="Ihre Anfrage wurde erfolgreich übermittelt. Wir melden uns in Kürze bei Ihnen.",
            email_sent=email_sent
        )
        
    except Exception as e:
        logger.error(f"Error processing contact form: {str(e)}")
        raise HTTPException(status_code=500, detail="Fehler beim Verarbeiten Ihrer Anfrage. Bitte versuchen Sie es erneut.")


@api_router.get("/contact/inquiries")
async def get_contact_inquiries():
    """
    Get all contact inquiries (admin endpoint).
    """
    inquiries = await db.contact_inquiries.find({}, {"_id": 0}).to_list(1000)
    return inquiries

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()