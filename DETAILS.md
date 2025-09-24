# FEASTO - Food Delivery Platform
## Complete Technical Documentation & Database Schema

### 🏗️ Project Overview
FEASTO is a comprehensive food delivery platform built with Next.js 14, TypeScript, and modern web technologies. It provides a seamless experience for customers, restaurants, and delivery partners.

---

## 📊 Database Schema (MongoDB)

### 1. Users Collection
\`\`\`javascript
{
  _id: ObjectId,
  email: String,  // unique, indexed
  phone: String,  // unique, indexed
  password_hash: String,
  first_name: String,
  last_name: String,
  avatar_url: String,
  date_of_birth: Date,
  gender: String,  // enum: ['male', 'female', 'other']
  email_verified: Boolean,
  phone_verified: Boolean,
  role: String, // enum: ['customer', 'restaurant_owner', 'delivery_partner', 'admin', 'super_admin']
  status: String,  // enum: ['active', 'inactive', 'suspended', 'pending_verification']
  loyalty_points: Number,
  membership_level: String,  // enum: ['bronze', 'silver', 'gold', 'platinum']
  total_orders: Number,
  total_spent: Number,
  addresses: [
    {
      _id: ObjectId,
      type: String,  // enum: ['home', 'work', 'other']
      title: String,
      address_line_1: String,
      address_line_2: String,
      landmark: String,
      city: String,
      state: String,
      postal_code: String,
      country: String,
      latitude: Number,
      longitude: Number,
      is_default: Boolean
    }
  ],
  favorites: [ObjectId],  // References to restaurant_id
  device_tokens: [String], // For push notifications
  preferences: {
    notifications: {
      email: Boolean,
      sms: Boolean,
      push: Boolean
    },
    dietary: [String], // ['veg', 'non-veg', 'vegan', 'gluten-free']
    language: String
  },
  created_at: Date,
  updated_at: Date
}
\`\`\`

### 2. OTP Verification Collection
\`\`\`javascript
{
  _id: ObjectId,
  identifier: String, // email or phone
  identifier_type: String, // enum: ['email', 'phone']
  otp: String,
  otp_type: String, // enum: ['registration', 'login', 'password_reset', 'email_verification', 'phone_verification']
  user_data: Object, // Temporary storage for registration data
  expires_at: Date, // Typically 10-15 minutes from creation
  verified: Boolean,
  attempts: Number, // Track failed attempts
  max_attempts: Number, // Default 3
  created_at: Date
}
\`\`\`
### 3. Restaurants Collection
\`\`\`javascript
{
  _id: ObjectId,
  owner_id: ObjectId,  // Reference to users collection
  name: String,
  slug: String,  // unique, indexed
  description: String,
  phone: String,
  email: String,
  logo_url: String,
  banner_url: String,
  gallery_images: [String], // Array of image URLs
  address: {
    address_line_1: String,
    address_line_2: String,
    city: String,
    state: String,
    postal_code: String,
    country: String,
    latitude: Number,
    longitude: Number
  },
  cuisine_types: [String],
  price_range: String,  // enum: ['$', '$$', '$$$', '$$$$']
  rating: Number,
  total_reviews: Number,
  delivery_time_min: Number,
  delivery_time_max: Number,
  delivery_fee: Number,
  minimum_order: Number,
  service_area_radius: Number, // in kilometers
  is_pure_veg: Boolean,
  is_featured: Boolean,
  is_promoted: Boolean,
  has_delivery: Boolean,
  has_takeaway: Boolean,
  commission_rate: Number, // Platform commission percentage
  bank_details: {
    account_holder: String,
    account_number: String,
    bank_name: String,
    ifsc_code: String,
    upi_id: String
  },
  tax_info: {
    gstin: String,
    pan: String,
    business_registration_number: String
  },
  documents: {
    business_license: String,
    food_license: String,
    pan_card: String,
    bank_proof: String
  },
  status: String,  // enum: ['active', 'inactive', 'suspended', 'pending_approval', 'rejected']
  rejection_reason: String,
  opening_hours: {
    monday: [{ open: String, close: String }], // Array for multiple time slots
    tuesday: [{ open: String, close: String }],
    wednesday: [{ open: String, close: String }],
    thursday: [{ open: String, close: String }],
    friday: [{ open: String, close: String }],
    saturday: [{ open: String, close: String }],
    sunday: [{ open: String, close: String }]
  },
  settings: {
    auto_accept_orders: Boolean,
    preparation_time: Number, // in minutes
    max_orders_per_hour: Number
  },
  created_at: Date,
  updated_at: Date
}
\`\`\`
### 4. Restaurant Categories Collection
\`\`\`Javascript
{
  _id: ObjectId,
  restaurant_id: ObjectId, // Reference to restaurants collection
  name: String,
  description: String,
  image_url: String,
  is_active: Boolean,
  sort_order: Number,
  created_at: Date,
  updated_at: Date
}
\`\`\`
### 5. Food Categories Collection (Global)
\`\`\`Javascript
{
  _id: ObjectId,
  name: String,
  slug: String,  // unique, indexed
  description: String,
  image_url: String,
  icon: String,
  is_active: Boolean,
  sort_order: Number,
  created_at: Date,
  updated_at: Date
}
\`\`\`
### 6. Menu Items Collection
\`\`\`Javascript
{
  _id: ObjectId,
  restaurant_id: ObjectId,  // Reference to restaurants collection
  category_id: ObjectId,  // Reference to restaurant_categories collection
  food_category_id: ObjectId, // Reference to food_categories collection
  name: String,
  description: String,
  price: Number,
  discounted_price: Number,
  image_url: String,
  gallery_images: [String],
  is_veg: Boolean,
  is_bestseller: Boolean,
  is_spicy: Boolean,
  spice_level: String,  // enum: ['mild', 'medium', 'hot', 'very_hot']
  allergens: [String],
  nutritional_info: {
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number,
    fiber: Number,
    sugar: Number
  },
  preparation_time: Number, // in minutes
  is_available: Boolean,
  is_featured: Boolean,
  sort_order: Number,
  customization_groups: [
    {
      name: String, // e.g., "Size", "Toppings", "Spice Level"
      required: Boolean,
      multiple_selection: Boolean,
      min_selections: Number,
      max_selections: Number,
      options: [
        {
          name: String,
          price: Number,
          is_default: Boolean
        }
      ]
    }
  ],
  tags: [String], // ['popular', 'new', 'chef-special']
  created_at: Date,
  updated_at: Date
}
\`\`\`
### 7. Orders Collection
\`\`\`javascript
{
  _id: ObjectId,
  order_number: String,  // unique, indexed
  user_id: ObjectId,  // Reference to users collection
  restaurant_id: ObjectId,  // Reference to restaurants collection
  delivery_address: {
    address_line_1: String,
    address_line_2: String,
    landmark: String,
    city: String,
    state: String,
    postal_code: String,
    country: String,
    latitude: Number,
    longitude: Number
  },
  items: [
    {
      menu_item_id: ObjectId,  // Reference to menu_items collection
      name: String,
      quantity: Number,
      unit_price: Number,
      total_price: Number,
      special_instructions: String,
      customizations: [
        {
          group_name: String,
          options: [
            {
              name: String,
              price: Number
            }
          ]
        }
      ]
    }
  ],
  status: String,  // enum: ['pending', 'confirmed', 'preparing', 'ready', 'picked_up', 'out_for_delivery', 'delivered', 'cancelled']
  status_history: [
    {
      status: String,
      timestamp: Date,
      updated_by: ObjectId, // Reference to users collection
      notes: String
    }
  ],
  cancellation_reason: String,
  cancelled_by: String, // enum: ['user', 'restaurant', 'delivery_partner', 'admin', 'system']
  payment_status: String,  // enum: ['pending', 'paid', 'failed', 'refunded', 'partially_refunded']
  payment_method: String,  // enum: ['cash', 'card', 'upi', 'wallet', 'net_banking']
  subtotal: Number,
  delivery_fee: Number,
  packaging_fee: Number,
  tax_amount: Number,
  discount_amount: Number,
  coupon_code: String,
  total_amount: Number,
  estimated_delivery_time: Date,
  actual_delivery_time: Date,
  order_placed_time: Date,
  order_accepted_time: Date,
  order_prepared_time: Date,
  order_picked_time: Date,
  special_instructions: String,
  delivery_partner_id: ObjectId,  // Reference to delivery_partners collection
  payment_details: {
    transaction_id: String,
    payment_gateway: String,
    gateway_response: Object
  },
  refund_details: {
    amount: Number,
    reason: String,
    status: String, // enum: ['pending', 'processed', 'failed']
    transaction_id: String,
    processed_at: Date
  },
  restaurant_commission: Number,
  delivery_partner_fee: Number,
  platform_fee: Number,
  created_at: Date,
  updated_at: Date
}
\`\`\`
### 8. Delivery Partners Collection
\`\`\`javascript
{
  _id: ObjectId,
  user_id: ObjectId,  // Reference to users collection
  first_name: String,
  last_name: String,
  email: String,
  phone: String,
  profile_image: String,
  identity_proof: {
    type: String, // enum: ['aadhar', 'pan', 'driving_license', 'voter_id', 'passport']
    number: String,
    front_image: String,
    back_image: String,
    verified: Boolean
  },
  address: {
    address_line_1: String,
    address_line_2: String,
    city: String,
    state: String,
    postal_code: String,
    country: String
  },
  vehicle_details: {
    type: String,  // enum: ['bike', 'scooter', 'bicycle', 'car']
    model: String,
    color: String,
    registration_number: String,
    insurance_number: String,
    insurance_expiry: Date,
    rc_image: String,
    insurance_image: String
  },
  bank_details: {
    account_holder: String,
    account_number: String,
    bank_name: String,
    ifsc_code: String,
    upi_id: String
  },
  is_verified: Boolean,
  verification_status: String, // enum: ['pending', 'in_review', 'approved', 'rejected']
  rejection_reason: String,
  is_available: Boolean,
  current_location: {
    latitude: Number,
    longitude: Number,
    last_updated: Date
  },
  service_areas: [String], // Array of city/area codes
  rating: Number,
  total_deliveries: Number,
  earnings: {
    today: Number,
    weekly: Number,
    monthly: Number,
    total: Number
  },
  performance_metrics: {
    acceptance_rate: Number,
    completion_rate: Number,
    on_time_rate: Number,
    average_delivery_time: Number
  },
  status: String,  // enum: ['active', 'inactive', 'suspended']
  created_at: Date,
  updated_at: Date
}
\`\`\`
### 9. Delivery Partner Applications Collection
\`\`\`javascript
{
  _id: ObjectId,
  first_name: String,
  last_name: String,
  email: String,
  phone: String,
  city: String,
  vehicle_type: String,
  experience: String,
  referral_code: String,
  application_data: Object, // Complete application form data
  status: String, // enum: ['pending', 'reviewing', 'approved', 'rejected']
  reviewed_by: ObjectId, // Reference to admin user
  review_notes: String,
  created_at: Date,
  updated_at: Date
}
\`\`\`
### 10. Reviews Collection
\`\`\`javascript
{
  _id: ObjectId,
  order_id: ObjectId,  // Reference to orders collection
  user_id: ObjectId,  // Reference to users collection
  restaurant_id: ObjectId,  // Reference to restaurants collection
  delivery_partner_id: ObjectId,  // Reference to delivery_partners collection
  food_rating: Number,  // 1-5
  delivery_rating: Number,  // 1-5
  overall_rating: Number,  // 1-5
  comment: String,
  images: [String],  // Array of image URLs
  restaurant_reply: {
    comment: String,
    replied_by: ObjectId, // Reference to users collection
    created_at: Date
  },
  is_verified: Boolean,
  status: String, // enum: ['published', 'hidden', 'flagged']
  helpful_count: Number,
  created_at: Date,
  updated_at: Date
}
\`\`\`
### 11. Coupons Collection
\`\`\`javascript
{
  _id: ObjectId,
  code: String,  // unique, indexed
  title: String,
  description: String,
  type: String,  // enum: ['percentage', 'flat', 'free_delivery']
  value: Number,
  minimum_order: Number,
  maximum_discount: Number,
  usage_limit: Number,
  used_count: Number,
  user_limit: Number, // Per user usage limit
  applicable_categories: [ObjectId],  // References to food_categories collection
  applicable_restaurants: [ObjectId],  // References to restaurants collection
  excluded_restaurants: [ObjectId], // References to restaurants collection
  applicable_payment_methods: [String],
  applicable_user_types: [String], // enum: ['new', 'existing', 'all']
  applicable_cities: [String],
  start_date: Date,
  end_date: Date,
  is_active: Boolean,
  created_by: ObjectId, // Reference to users collection (admin)
  created_at: Date,
  updated_at: Date
}
\`\`\`
### 12. Coupon Usage Collection
\`\`\`javascript
{
  _id: ObjectId,
  coupon_id: ObjectId, // Reference to coupons collection
  user_id: ObjectId, // Reference to users collection
  order_id: ObjectId, // Reference to orders collection
  discount_amount: Number,
  used_at: Date
}
\`\`\`
### 13. Notifications Collection
\`\`\`javascript
{
  _id: ObjectId,
  user_id: ObjectId,  // Reference to users collection
  title: String,
  message: String,
  type: String,  // enum: ['order', 'promotion', 'system', 'delivery', 'payment']
  reference_id: ObjectId, // Optional reference to related entity (order, etc.)
  reference_type: String, // enum: ['order', 'restaurant', 'payment', etc.]
  is_read: Boolean,
  action_url: String,
  image_url: String,
  created_at: Date
}
\`\`\`
### 14. Contact Form Submissions Collection
\`\`\`javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  subject: String,
  message: String,
  status: String, // enum: ['new', 'in_progress', 'resolved', 'spam']
  priority: String, // enum: ['low', 'medium', 'high', 'urgent']
  assigned_to: ObjectId, // Reference to users collection (admin)
  response: String,
  responded_at: Date,
  tags: [String],
  created_at: Date,
  updated_at: Date
}
\`\`\`
### 15. Banners Collection
\`\`\`javascript
{
  _id: ObjectId,
  title: String,
  subtitle: String,
  image_url: String,
  mobile_image_url: String,
  link_type: String, // enum: ['restaurant', 'category', 'coupon', 'external', 'none']
  link_value: String, // restaurant_id, category_id, coupon_code, or URL
  start_date: Date,
  end_date: Date,
  is_active: Boolean,
  position: String, // enum: ['home_top', 'home_middle', 'restaurant_page', 'checkout']
  sort_order: Number,
  target_audience: String, // enum: ['all', 'new_users', 'existing_users']
  created_at: Date,
  updated_at: Date
}
\`\`\`
### 16. Payments Collection
\`\`\`javascript
{
  _id: ObjectId,
  order_id: ObjectId, // Reference to orders collection
  user_id: ObjectId, // Reference to users collection
  amount: Number,
  currency: String,
  payment_method: String,
  payment_gateway: String, // e.g., 'razorpay', 'stripe'
  transaction_id: String,
  gateway_order_id: String,
  status: String, // enum: ['initiated', 'processing', 'successful', 'failed', 'refunded']
  gateway_response: Object,
  error_message: String,
  refund_details: {
    refund_id: String,
    amount: Number,
    status: String,
    reason: String,
    processed_at: Date
  },
  created_at: Date,
  updated_at: Date
}
\`\`\`
### 17. Restaurant Payouts Collection
\`\`\`javascript
{
  _id: ObjectId,
  restaurant_id: ObjectId, // Reference to restaurants collection
  amount: Number,
  orders: [ObjectId], // References to orders collection
  period_start: Date,
  period_end: Date,
  transaction_id: String,
  status: String, // enum: ['pending', 'processing', 'completed', 'failed']
  payment_method: String,
  notes: String,
  created_by: ObjectId, // Reference to users collection (admin)
  processed_at: Date,
  created_at: Date,
  updated_at: Date
}
\`\`\`
### 18. Delivery Partner Payouts Collection
\`\`\`javascript
{
  _id: ObjectId,
  delivery_partner_id: ObjectId, // Reference to delivery_partners collection
  amount: Number,
  orders: [ObjectId], // References to orders collection
  period_start: Date,
  period_end: Date,
  transaction_id: String,
  status: String, // enum: ['pending', 'processing', 'completed', 'failed']
  payment_method: String,
  notes: String,
  created_by: ObjectId, // Reference to users collection (admin)
  processed_at: Date,
  created_at: Date,
  updated_at: Date
}
\`\`\`
### 19. Analytics Collection
\`\`\`javascript
{
  _id: ObjectId,
  date: Date, // Daily aggregation
  metrics: {
    total_orders: Number,
    total_revenue: Number,
    new_users: Number,
    active_restaurants: Number,
    active_delivery_partners: Number,
    average_order_value: Number,
    average_delivery_time: Number,
    cancellation_rate: Number
  },
  restaurant_metrics: [
    {
      restaurant_id: ObjectId,
      orders: Number,
      revenue: Number,
      rating: Number
    }
  ],
  category_metrics: [
    {
      category_id: ObjectId,
      orders: Number,
      revenue: Number
    }
  ],
  created_at: Date
}
\`\`\`
### 20. App Settings Collection
\`\`\`javascript
{
  _id: ObjectId,
  key: String, // unique, indexed
  value: Object,
  description: String,
  type: String, // enum: ['string', 'number', 'boolean', 'object', 'array']
  is_public: Boolean, // Whether this setting can be accessed by frontend
  updated_by: ObjectId, // Reference to users collection (admin)
  updated_at: Date,
  created_at: Date
}
\`\`\`

---

## 🎯 API Endpoints Structure

### Authentication APIs
\`\`\`
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/refresh-token
POST /api/auth/forgot-password
POST /api/auth/reset-password
POST /api/auth/send-otp
POST /api/auth/verify-otp
POST /api/auth/verify-email
POST /api/auth/verify-phone
GET /api/auth/me
PUT /api/auth/change-password
\`\`\`

### User Management APIs
\`\`\`
GET /api/users/profile
PUT /api/users/profile
DELETE /api/users/account
GET /api/users/addresses
POST /api/users/addresses
PUT /api/users/addresses/:id
DELETE /api/users/addresses/:id
GET /api/users/orders
GET /api/users/orders/:id
POST /api/users/orders/:id/cancel
GET /api/users/favorites
POST /api/users/favorites/:restaurantId
DELETE /api/users/favorites/:restaurantId
GET /api/users/notifications
PUT /api/users/notifications/:id/read
DELETE /api/users/notifications/:id
POST /api/users/device-token
PUT /api/users/preferences
\`\`\`

### Restaurant Discovery APIs
\`\`\`
GET /api/restaurants
GET /api/restaurants/featured
GET /api/restaurants/nearby
GET /api/restaurants/search
GET /api/restaurants/categories
GET /api/restaurants/:id
GET /api/restaurants/:id/menu
GET /api/restaurants/:id/reviews
GET /api/restaurants/:id/availability
\`\`\`

### Restaurant Owner APIs
\`\`\`
POST /api/restaurant-owner/register
GET /api/restaurant-owner/profile
PUT /api/restaurant-owner/profile
GET /api/restaurant-owner/restaurant
PUT /api/restaurant-owner/restaurant
PUT /api/restaurant-owner/restaurant/status
PUT /api/restaurant-owner/restaurant/hours
GET /api/restaurant-owner/menu-categories
POST /api/restaurant-owner/menu-categories
PUT /api/restaurant-owner/menu-categories/:id
DELETE /api/restaurant-owner/menu-categories/:id
GET /api/restaurant-owner/menu-items
POST /api/restaurant-owner/menu-items
PUT /api/restaurant-owner/menu-items/:id
DELETE /api/restaurant-owner/menu-items/:id
PUT /api/restaurant-owner/menu-items/:id/availability
GET /api/restaurant-owner/orders
GET /api/restaurant-owner/orders/:id
PUT /api/restaurant-owner/orders/:id/status
PUT /api/restaurant-owner/orders/:id/accept
PUT /api/restaurant-owner/orders/:id/reject
GET /api/restaurant-owner/reviews
POST /api/restaurant-owner/reviews/:id/reply
GET /api/restaurant-owner/analytics
GET /api/restaurant-owner/earnings
GET /api/restaurant-owner/payouts
PUT /api/restaurant-owner/settings
\`\`\`

### Order Management APIs
\`\`\`
POST /api/orders
GET /api/orders/:id
PUT /api/orders/:id/status
POST /api/orders/:id/cancel
POST /api/orders/:id/review
GET /api/orders/:id/tracking
PUT /api/orders/:id/rating
\`\`\`

### Cart Management APIs
\`\`\`
GET /api/cart
POST /api/cart/items
PUT /api/cart/items/:id
DELETE /api/cart/items/:id
DELETE /api/cart/clear
POST /api/cart/apply-coupon
DELETE /api/cart/remove-coupon
GET /api/cart/validate
POST /api/cart/checkout
\`\`\`
### Payment APIs
\`\`\`
POST /api/payments/create-order
POST /api/payments/verify
POST /api/payments/webhook
GET /api/payments/:id
POST /api/payments/:id/refund
GET /api/payments/methods
\`\`\`
### Delivery Partner APIs
\`\`\`
POST /api/delivery-partner/register
GET /api/delivery-partner/profile
PUT /api/delivery-partner/profile
PUT /api/delivery-partner/availability
PUT /api/delivery-partner/location
GET /api/delivery-partner/orders/available
GET /api/delivery-partner/orders/active
GET /api/delivery-partner/orders/:id
PUT /api/delivery-partner/orders/:id/accept
PUT /api/delivery-partner/orders/:id/reject
PUT /api/delivery-partner/orders/:id/status
GET /api/delivery-partner/earnings
GET /api/delivery-partner/analytics
GET /api/delivery-partner/payouts
\`\`\`
### Delivery Partner Management
\`\`\`
GET /api/admin/delivery-partners
GET /api/admin/delivery-partners/:id
PUT /api/admin/delivery-partners/:id
PUT /api/admin/delivery-partners/:id/status
DELETE /api/admin/delivery-partners/:id
GET /api/admin/delivery-partner-applications
PUT /api/admin/delivery-partner-applications/:id/approve
PUT /api/admin/delivery-partner-applications/:id/reject
GET /api/admin/delivery-partners/:id/orders
GET /api/admin/delivery-partners/:id/analytics
\`\`\`
### GET /api/admin/orders
\`\`\`
GET /api/admin/orders/:id
PUT /api/admin/orders/:id/status
PUT /api/admin/orders/:id/assign-delivery-partner
POST /api/admin/orders/:id/refund
GET /api/admin/orders/analytics
\`\`\`
### Content Management
\`\`\`
GET /api/admin/food-categories
POST /api/admin/food-categories
PUT /api/admin/food-categories/:id
DELETE /api/admin/food-categories/:id

GET /api/admin/banners
POST /api/admin/banners
PUT /api/admin/banners/:id
DELETE /api/admin/banners/:id
\`\`\`
### Payment & Payout Management
\`\`\`
GET /api/admin/payments
GET /api/admin/payments/:id
POST /api/admin/payments/:id/refund

GET /api/admin/restaurant-payouts
POST /api/admin/restaurant-payouts
PUT /api/admin/restaurant-payouts/:id
GET /api/admin/delivery-partner-payouts
POST /api/admin/delivery-partner-payouts
PUT /api/admin/delivery-partner-payouts/:id
\`\`\`
### Contact & Support Management
\`\`\`
GET /api/admin/contact-submissions
GET /api/admin/contact-submissions/:id
PUT /api/admin/contact-submissions/:id
DELETE /api/admin/contact-submissions/:id
POST /api/admin/contact-submissions/:id/respond
\`\`\`
### Settings Management
\`\`\`
GET /api/admin/settings
PUT /api/admin/settings/:key
GET /api/admin/settings/public
\`\`\`
### File Upload APIs
\`\`\`
POST /api/upload/avatar
POST /api/upload/restaurant-logo
POST /api/upload/restaurant-banner
POST /api/upload/restaurant-gallery
POST /api/upload/menu-item
POST /api/upload/review-image
POST /api/upload/category-image
POST /api/upload/banner-image
POST /api/upload/delivery-partner-documents
POST /api/upload/delivery-partner-vehicle
\`\`\`
---

## 🏢 Business Logic & Features

### User Features
- **Registration/Login**: Email/Phone based authentication
- **Profile Management**: Personal info, addresses, preferences
- **Restaurant Discovery**: Search, filter, nearby restaurants
- **Menu Browsing**: Categories, items, customizations
- **Cart Management**: Add/remove items, apply coupons
- **Order Placement**: Multiple payment options
- **Order Tracking**: Real-time status updates
- **Reviews & Ratings**: Rate food and delivery
- **Loyalty Program**: Points, membership levels
- **Favorites**: Save favorite restaurants
- **Notifications**: Order updates, promotions

### Restaurant Features
- **Restaurant Dashboard**: Orders, menu, analytics
- **Menu Management**: Add/edit items, categories
- **Order Management**: Accept/reject, update status
- **Analytics**: Sales, popular items, ratings
- **Profile Management**: Restaurant info, timings
- **Promotions**: Create offers and discounts

### Delivery Partner Features
- **Partner Dashboard**: Earnings, deliveries, ratings
- **Order Assignment**: Accept/reject delivery requests
- **Navigation**: GPS integration for delivery
- **Earnings Tracking**: Daily/weekly/monthly earnings
- **Profile Management**: Vehicle info, documents

### Admin Features
- **Super Dashboard**: Complete platform overview
- **User Management**: View, suspend, manage users
- **Restaurant Management**: Approve, manage restaurants
- **Order Management**: Monitor all orders
- **Analytics**: Revenue, growth, performance metrics
- **Content Management**: Banners, promotions, categories
- **Support**: Handle customer queries and issues

---

## 🔧 Technical Stack

### Frontend
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: React Context/Zustand
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **Maps**: Google Maps API / Mapbox

### Backend
- **Runtime**: Node.js
- **Framework**: Next.js API Routes / Express.js
- **Database**: MongoDB
- **ODM**: Mongoose
- **Authentication**: NextAuth.js / JWT
- **File Storage**: Cloudinary
- **File Upload**: Multer
- **Email**: Resend / SendGrid
- **SMS**: Twilio / AWS SNS

### DevOps & Deployment
- **Hosting**: Vercel / AWS
- **Database**: MongoDB Atlas
- **CDN**: Cloudflare
- **Monitoring**: Sentry
- **Analytics**: Google Analytics / Mixpanel

---

## 📸 Image Upload System

### Cloudinary & Multer Integration

#### Setup
\`\`\`javascript
// File Upload Configuration
const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('cloudinary').v2;

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Configure storage
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'feasto',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation: [{ width: 1000, height: 1000, crop: 'limit' }]
  }
});

// Create multer upload middleware
const upload = multer({ storage: storage });
\`\`\`

#### Image Upload Categories
- **User Avatars**: `/uploads/avatars`
- **Restaurant Logos**: `/uploads/restaurants/logos`
- **Restaurant Banners**: `/uploads/restaurants/banners`
- **Menu Items**: `/uploads/menu-items`
- **Review Images**: `/uploads/reviews`
- **Category Images**: `/uploads/categories`

#### API Endpoints for Image Upload
\`\`\`
POST /api/upload/avatar
POST /api/upload/restaurant-logo
POST /api/upload/restaurant-banner
POST /api/upload/menu-item
POST /api/upload/review-image
POST /api/upload/category-image
\`\`\`

#### Example Implementation
\`\`\`javascript
// Example route for uploading user avatar
router.post('/upload/avatar', upload.single('avatar'), async (req, res) => {
  try {
    const result = req.file;
    
    // Update user profile with new avatar URL
    await User.findByIdAndUpdate(req.user._id, {
      avatar_url: result.path
    });
    
    res.status(200).json({
      success: true,
      url: result.path
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error uploading image',
      error: error.message
    });
  }
});
\`\`\`

#### Image Transformations
Cloudinary allows for on-the-fly image transformations:

- **Thumbnails**: `c_thumb,g_face,h_200,w_200`
- **Responsive Images**: `c_scale,w_auto`
- **Background Removal**: `e_background_removal`
- **Format Conversion**: `f_auto`
- **Quality Optimization**: `q_auto`

#### Example Usage in Frontend
\`\`\`jsx
import Image from 'next/image';

function RestaurantCard({ restaurant }) {
  // Using Cloudinary URL with transformations
  const optimizedLogoUrl = `${restaurant.logo_url.replace('/upload/', '/upload/c_scale,w_200,q_auto/')}`;
  
  return (
    <div className="restaurant-card">
      <Image 
        src={optimizedLogoUrl || "/placeholder.svg"}
        alt={restaurant.name}
        width={200}
        height={200}
        className="rounded-full"
      />
      <h3>{restaurant.name}</h3>
    </div>
  );
}
\`\`\`

---

## 📱 Mobile App Structure (React Native)

### Core Screens
\`\`\`
src/
├── screens/
│   ├── auth/
│   │   ├── LoginScreen.tsx
│   │   ├── RegisterScreen.tsx
│   │   └── ForgotPasswordScreen.tsx
│   ├── home/
│   │   ├── HomeScreen.tsx
│   │   ├── SearchScreen.tsx
│   │   └── LocationScreen.tsx
│   ├── restaurant/
│   │   ├── RestaurantListScreen.tsx
│   │   ├── RestaurantDetailScreen.tsx
│   │   └── MenuScreen.tsx
│   ├── cart/
│   │   ├── CartScreen.tsx
│   │   └── CheckoutScreen.tsx
│   ├── orders/
│   │   ├── OrdersScreen.tsx
│   │   ├── OrderDetailScreen.tsx
│   │   └── TrackingScreen.tsx
│   └── profile/
│       ├── ProfileScreen.tsx
│       ├── AddressScreen.tsx
│       └── SettingsScreen.tsx
\`\`\`

---

## 🎨 Design System

### Color Palette
\`\`\`css
:root {
  --primary: #f97316; /* Orange 500 */
  --primary-dark: #ea580c; /* Orange 600 */
  --secondary: #ef4444; /* Red 500 */
  --success: #22c55e; /* Green 500 */
  --warning: #f59e0b; /* Amber 500 */
  --error: #ef4444; /* Red 500 */
  --info: #3b82f6; /* Blue 500 */
}
\`\`\`

### Typography
- **Primary Font**: Inter
- **Headings**: 700 weight
- **Body**: 400 weight
- **Captions**: 300 weight

### Component Library
- Buttons (Primary, Secondary, Outline, Ghost)
- Cards (Restaurant, Menu Item, Order)
- Forms (Input, Select, Checkbox, Radio)
- Navigation (Header, Sidebar, Bottom Tab)
- Modals (Confirmation, Info, Error)
- Loading States (Skeleton, Spinner)

---

## 🔐 Security Considerations

### Authentication & Authorization
- JWT tokens with refresh mechanism
- Role-based access control (User, Restaurant, Delivery, Admin)
- Password hashing with bcrypt
- Rate limiting on sensitive endpoints
- CSRF protection

### Data Protection
- Input validation and sanitization
- SQL injection prevention
- XSS protection
- HTTPS enforcement
- Data encryption at rest

### Payment Security
- PCI DSS compliance
- Secure payment gateway integration
- No storage of sensitive payment data
- Transaction logging and monitoring

---

## 📊 Analytics & Monitoring

### Key Metrics
- **User Metrics**: Registration, retention, lifetime value
- **Order Metrics**: Conversion rate, average order value, frequency
- **Restaurant Metrics**: Performance, ratings, revenue
- **Delivery Metrics**: Time, success rate, partner performance

### Monitoring Tools
- Application performance monitoring
- Error tracking and logging
- Database performance monitoring
- Real-time alerts and notifications

---

## 🚀 Deployment Strategy

### Environment Setup
\`\`\`
Development → Staging → Production
\`\`\`

### CI/CD Pipeline
1. Code commit triggers build
2. Automated testing (unit, integration)
3. Security scanning
4. Deployment to staging
5. Manual approval for production
6. Blue-green deployment
7. Health checks and monitoring

### Scaling Considerations
- Horizontal scaling with load balancers
- Database read replicas
- CDN for static assets
- Caching strategies (Redis)
- Microservices architecture for future growth

---

## 📋 Development Roadmap

### Phase 1 (MVP) - 3 months
- User authentication and profiles
- Restaurant listing and menu
- Basic ordering system
- Payment integration
- Admin dashboard

### Phase 2 (Enhanced Features) - 2 months
- Real-time order tracking
- Delivery partner app
- Advanced search and filters
- Loyalty program
- Mobile app (React Native)

### Phase 3 (Advanced Features) - 3 months
- AI-powered recommendations
- Advanced analytics
- Multi-language support
- Voice ordering
- AR menu visualization

### Phase 4 (Scale & Optimize) - Ongoing
- Performance optimization
- Advanced security features
- International expansion
- Third-party integrations
- Machine learning features

---

This comprehensive documentation provides the foundation for building a complete food delivery platform. Each component can be developed incrementally, allowing for rapid iteration and deployment.
\`\`\`

Yeh complete documentation aur updated code aapko backend, admin dashboard, restaurant dashboard, aur mobile app banane mein help karega. Saare database schemas, API endpoints, aur technical details included hain.
