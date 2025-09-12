# Liberty Limo Rentals - Formspree Integration Setup

## 🚀 Formspree Setup Instructions

To complete the form integration, you need to set up Formspree:

### 1. Create Formspree Account
1. Go to [formspree.io](https://formspree.io)
2. Sign up for a free account
3. Create a new form project

### 2. Get Your Form Endpoint
1. In your Formspree dashboard, create a new form
2. Copy your form ID (looks like: `xpwzgkqw`)
3. Replace `"xpwzgkqw"` in the following files with your actual form ID:
   - `src/pages/QuotePage.tsx` (line 8)
   - `src/pages/ContactPage.tsx` (line 6)
   - `src/pages/VehicleDetailPage.tsx` (line 11)
   - `src/components/MobileWidgets.tsx` (line 9)

### 3. Configure Form Settings
In your Formspree dashboard:
- Set the form name to "Liberty Limo Rentals Contact Forms"
- Enable email notifications to `libertylimorental@gmail.com`
- Set up custom reply-to using the customer's email
- Enable spam protection

### 4. Test the Forms
1. Submit a test quote request
2. Check your email for the notification
3. Verify all form fields are captured correctly

## 📧 Email Configuration

The forms will send structured emails with:
- **Quote Form**: Detailed customer info, event details, vehicle preferences
- **Contact Form**: General inquiries with subject categorization
- **Vehicle Booking**: Specific vehicle booking requests
- **Quick Quote**: Mobile widget quick quotes

## 🎨 Form Features

- **Multi-step Quote Form**: Professional 4-step quote process
- **Real-time Validation**: Instant field validation with error messages
- **Success States**: Beautiful success animations and confirmations
- **Mobile Optimized**: Touch-friendly forms for mobile devices
- **Spam Protection**: Built-in Formspree spam filtering

## 🔧 Customization

You can customize:
- Form field requirements
- Email templates
- Success messages
- Validation rules
- Styling and animations

All forms are fully integrated and will automatically send emails to your specified address once Formspree is configured!