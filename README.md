# Tattoo Booking Website

A modern, responsive single-page website for tattoo appointment booking with image upload functionality. Built with HTML, CSS, and JavaScript.

## Features

### 🎨 **Hero Section**
- Full-width gradient background with subtle texture
- Bold headline: "Booking made simple for tattoo clients"
- Call-to-action button that smoothly scrolls to the scheduler

### 📅 **Appointment Scheduler**
- Clean, minimalist booking form
- Date picker with minimum date validation (today and future dates only)
- Time slot selector with business hours
- Form fields: name, email, date, time, and optional description
- Real-time appointment list display
- Local storage persistence (appointments saved in browser)

### 🖼️ **Image Upload Section**
- Drag-and-drop file upload area
- Click to upload functionality
- Image preview with remove option
- File validation (image types only, 10MB size limit)
- Error handling for invalid files

### 🎯 **Design & UX**
- Modern, clean design inspired by tattooschedule.com
- Muted monochrome palette with teal accent color (#20c997)
- Responsive layout that works on all devices
- Smooth animations and transitions
- Success notifications
- Intersection Observer animations for cards

## File Structure

```
├── index.html          # Main HTML structure
├── style.css           # All styling and responsive design
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## How to Use

1. **Open the website**: Simply open `index.html` in any modern web browser
2. **Book an appointment**: 
   - Fill out the booking form with your details
   - Select a date (today or future)
   - Choose a time slot
   - Add optional description
   - Click "Book Appointment"
3. **Upload tattoo design**:
   - Click the upload area or drag and drop an image
   - Preview your uploaded image
   - Remove image if needed

## Technical Details

### **HTML Structure**
- Semantic HTML5 elements
- Accessible form labels and structure
- Google Fonts integration (Inter font family)

### **CSS Features**
- CSS Grid and Flexbox for layouts
- CSS Custom Properties for consistent theming
- Responsive design with mobile-first approach
- Smooth transitions and hover effects
- Box shadows and subtle animations

### **JavaScript Functionality**
- **Appointment Management**:
  - Form validation and submission
  - Local storage for data persistence
  - Dynamic appointment list rendering
  - Date formatting and sorting

- **Image Upload**:
  - File type validation
  - File size validation (10MB limit)
  - Drag and drop support
  - Image preview functionality
  - Error handling

- **User Experience**:
  - Smooth scrolling navigation
  - Success notifications
  - Loading states
  - Intersection Observer animations

## Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## Local Storage

The website uses browser localStorage to persist appointment data. Appointments are stored as JSON and will persist between browser sessions.

## Customization

### **Colors**
The main accent color can be changed by updating the CSS custom property:
```css
:root {
    --accent-color: #20c997; /* Change this to your preferred color */
}
```

### **Time Slots**
Edit the time options in `index.html`:
```html
<select id="time" name="time" required>
    <option value="">Select a time</option>
    <option value="10:00">10:00 AM</option>
    <!-- Add or modify time slots here -->
</select>
```

### **File Size Limit**
Modify the file size validation in `script.js`:
```javascript
if (file.size > 10 * 1024 * 1024) { // 10MB limit
    showUploadError('File size must be less than 10MB.');
    return;
}
```

## Future Enhancements

- [ ] Email confirmation system
- [ ] Artist selection
- [ ] Payment integration
- [ ] Admin dashboard
- [ ] Calendar view of appointments
- [ ] Multiple image upload
- [ ] Design consultation booking

## License

This project is open source and available under the MIT License.

---

**Built with ❤️ for tattoo artists and clients**

