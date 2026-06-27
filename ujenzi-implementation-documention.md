For your requirements, a **static website (HTML, CSS & JavaScript)** is actually a very good choice because:

* It is fast.
* It can be hosted cheaply (GitHub Pages, Namecheap, Netlify, Vercel, etc.).
* There is no database to maintain.
* Products can be stored in a JSON file.
* The "admin panel" can simply generate/update the JSON and website files locally rather than requiring a server.

However, since you specifically asked for an **admin side**, there is an important limitation:

> A **pure static website (HTML + CSS + JavaScript only)** cannot have a real online admin panel that saves changes permanently because there is no backend or database.

Instead, I recommend this architecture.

---

# Project Name

**Ujenzi Solving Company Limited**

**Tagline**

*"Quality Building Materials at Affordable Prices."*

---

# Website Structure

```
Ujenzi-Solving/
│
├── index.html
├── products.html
├── about.html
├── contact.html
│
├── css/
│      style.css
│      responsive.css
│
├── js/
│      app.js
│      products.js
│      search.js
│
├── data/
│      products.json
│      settings.json
│
├── images/
│      logo.png
│      banner.jpg
│      products/
│
└── admin/
       index.html
       admin.css
       admin.js
```

---

# Frontend Pages

## 1. Home

Contains

* Hero Section
* Company Introduction
* Featured Products
* Categories
* Why Choose Us
* Call To Action
* Contact Information
* Footer

---

## 2. Products Page

Contains

✔ Search Bar

✔ Category Filter

Example

```
All

Cement

Paints

Steel

Roofing

Tiles

Electrical

Plumbing

Tools

Water Tanks

Doors

Windows
```

---

Each product card

```
+--------------------------------+
| IMAGE                          |
|                                |
| Hammer                         |
|                                |
| Heavy duty steel hammer.       |
|                                |
| Price: TZS 18,000              |
|                                |
| Category: Tools                |
|                                |
| [Order on WhatsApp]            |
+--------------------------------+
```

---

When clicking

```
Order on WhatsApp
```

It opens

```
https://wa.me/2557XXXXXXXX?text=Hello,%20I%20want%20to%20order%20Hammer
```

The message is automatically generated.

---

## 3. About Page

Contains

* Company History
* Mission
* Vision
* Objectives
* Core Values
* Why Customers Trust Us

---

## 4. Contact Page

Contains

* Google Map
* Contact Form (can use Formspree)
* Phone
* Email
* WhatsApp
* Physical Address
* Opening Hours

---

# Product Information

Each product contains

```
Image

Product Name

Description

Price

Category

Availability

WhatsApp Number
```

Example JSON

```json
{
  "id": 1,
  "name": "Dangote Cement",
  "description": "50kg Portland Cement",
  "price": "18,500",
  "category": "Cement",
  "image": "images/products/dangote.jpg",
  "whatsapp": "255758123456"
}
```

---

# Search Feature

Live Search

```
Search products...
```

Typing

```
cement
```

Shows

```
Dangote Cement

Twiga Cement

Tembo Cement
```

---

# Filter Feature

Buttons

```
All

Cement

Paint

Roofing

Steel

Electrical

Tools

Tiles

Doors

Windows
```

---

# Product Details Popup

Clicking a product opens

Large Image

Description

Price

Category

Availability

WhatsApp Order Button

---

# Company Information

Store in

```
settings.json
```

Example

```json
{
    "companyName":"Ujenzi Solving Company Limited",
    "phone":"+255758123456",
    "email":"info@ujenzisolving.co.tz",
    "address":"Dar es Salaam, Tanzania",
    "facebook":"...",
    "instagram":"...",
    "whatsapp":"255758123456"
}
```

Everything in the footer is loaded dynamically.

---

# Footer

Professional Footer

```
----------------------------------

Ujenzi Solving Company Limited

Quality Building Materials

Address

Phone

WhatsApp

Email

Business Hours

Quick Links

Products

About

Contact

Facebook

Instagram

LinkedIn

Google Maps

Copyright © 2026

----------------------------------
```

---

# Admin Side

Since there is no backend, the admin works locally.

The admin page allows editing

✅ Company Name

✅ Logo

✅ Address

✅ Phone

✅ Email

✅ WhatsApp Number

✅ Social Media Links

✅ Products

---

## Product Management

Add Product

Edit Product

Delete Product

---

Fields

```
Product Name

Description

Price

Category

Image

WhatsApp Number
```

---

Buttons

```
Save

Update

Delete

Preview
```

---

When clicking Save

It updates

```
products.json
```

or exports a new JSON file that replaces the old one.

No database required.

---

# Admin Dashboard

```
Dashboard

Products

Categories

Company Info

Social Links

Settings
```

---

Dashboard

```
Products : 153

Categories : 12

WhatsApp : +255758....

Last Update

Company Information
```

---

# Categories

Examples

```
Cement

Steel

Paint

Roofing

Doors

Windows

Tiles

Electrical

Plumbing

Water Tanks

Pipes

Blocks

Aggregates

Tools

Safety Equipment
```

---

# Homepage Sections

```
Hero

Popular Categories

Featured Products

Why Choose Us

Brands We Sell

Customer Testimonials

Call To Action

Footer
```

---

# Professional Features

✔ Responsive

✔ Mobile First

✔ Sticky Navigation

✔ Search

✔ Filter

✔ Product Cards

✔ WhatsApp Ordering

✔ Smooth Animations

✔ Lazy Loading Images

✔ Back To Top

✔ Dark Overlay Hero

✔ Professional Footer

✔ Professional Navbar

✔ Product Grid

✔ Loading Animation

✔ Modern Cards

✔ Hover Effects

✔ Responsive Gallery

✔ Contact Form

✔ Embedded Google Maps

---

# Color Palette

Primary

```
#D32F2F
```

Dark

```
#333333
```

Secondary

```
#FF9800
```

Background

```
#F8F8F8
```

White

```
#FFFFFF
```

WhatsApp

```
#25D366
```

---

# Fonts

```
Poppins

Roboto

Open Sans
```

---

# Icons

* Font Awesome
* Material Icons

---

# Recommended Improvement

Although you requested HTML, CSS, and JavaScript only, I recommend enhancing the project slightly while keeping it fully static:

* **Frontend:** HTML5, CSS3, JavaScript (ES6 Modules)
* **Data Storage:** JSON files (`products.json`, `settings.json`)
* **Product Rendering:** Dynamic loading from JSON with JavaScript
* **Image Organization:** `/images/products/`
* **Admin Utility:** A local HTML/JavaScript management page that imports and exports JSON files, allowing non-technical staff to update products and company information without editing code.
* **Hosting:** GitHub Pages, Netlify, Vercel, or standard shared hosting such as Namecheap.

This approach preserves the simplicity and low cost of a static website while making product and company updates much easier than manually editing HTML pages. It also provides a clean path to migrate to a backend-powered system in the future without redesigning the frontend.
# **Ujenzi Solving Company Limited**

## **Static Product Showcase Website**

### **Software Requirements & Implementation Documentation (Version 2.0)**

---

# 1. Project Overview

## Project Name

**Ujenzi Solving Company Limited Website**

## Project Type

Static Product Showcase Website

## Purpose

The purpose of this website is to provide a **professional online catalogue** of building materials available at Ujenzi Solving Company Limited. Rather than functioning as an e-commerce store, the website serves as a **digital showroom** where customers can browse products, view prices, and instantly communicate with the sales team through WhatsApp to place orders or make inquiries.

The website is designed to minimize the time between a customer discovering a product and contacting the company, thereby increasing sales opportunities and improving customer service.

---

# 2. Business Objectives

The website aims to:

* Showcase all hardware products professionally.
* Display product prices clearly.
* Organize products into categories.
* Allow customers to contact the company directly through WhatsApp.
* Reduce the time required to place orders.
* Increase product visibility.
* Build customer trust through a professional company profile.
* Make updating products simple without requiring programming knowledge.

---

# 3. Technology Stack

Since the project is intended to be lightweight, fast, and inexpensive to host, the following technologies will be used.

### Frontend

* HTML5
* CSS3
* JavaScript (ES6)

### Data Storage

* JSON Files

### Hosting

* Namecheap Shared Hosting
* GitHub Pages
* Netlify

No backend server is required.

---

# 4. Website Structure

```
Home
Products
Contact
```

Unlike a traditional company website where "About Us" is the focus, this website is **product-centered**.

Approximately **85% of the homepage is dedicated to displaying products.**

---

# 5. Navigation Bar

The navigation bar should remain fixed at the top while scrolling.

### Left

Company Logo

```
Ujenzi Solving Company Limited
```

### Right

```
Home

Products

Contact
```

Search icon

---

# 6. Homepage Layout

The homepage is designed to prioritize products rather than company information.

---

## Section 1

### Hero Banner

Large banner

Headline

```
Quality Building Materials at Affordable Prices
```

Subtitle

```
Browse hundreds of building materials available at Ujenzi Solving Company Limited.
```

Buttons

```
Browse Products

Contact Us
```

---

## Section 2

# Product Categories

Large category cards

Example

```
Cement

Steel

Paint

Roofing

Tiles

Electrical

Plumbing

Tools

Water Tanks

Doors

Windows

Aggregates
```

Clicking a category automatically scrolls to that category.

---

## Section 3

# Featured Products

This is the largest section on the homepage.

Products are displayed immediately after the categories.

Grid Layout

```
□□□□□□□□□□□□□□□□

□□□□□□□□□□□□□□□□

□□□□□□□□□□□□□□□□

□□□□□□□□□□□□□□□□
```

Each row

4 Products (Desktop)

2 Products (Tablet)

1 Product (Mobile)

---

# Product Card

Each product card contains only the most important information.

```
+--------------------------------------+

            Product Image

---------------------------------------

Dangote Cement

50kg Portland Cement suitable
for construction.

TZS 18,500

[ WhatsApp Order ]

+--------------------------------------+
```

Each product card contains

✅ Product Image

✅ Product Name

✅ Product Description

✅ Product Price

✅ WhatsApp Order Button

No unnecessary information is displayed.

---

# WhatsApp Button

The most important feature.

Each product has its own WhatsApp button.

Example

```
Order on WhatsApp
```

When clicked

It automatically opens

```
https://wa.me/255758123456
```

with the message

```
Hello,

I would like to order:

Product:
Dangote Cement

Price:
TZS 18,500

Please assist me.
```

The sales representative immediately knows which product the customer selected.

This significantly reduces communication time.

---

# Product Categories Display

Products are displayed according to categories.

Example

```
==================

CEMENT

□□□□□□□□□□□□

View All

==================
```

Next

```
STEEL

□□□□□□□□□□□□
```

Next

```
PAINTS

□□□□□□□□□□□□
```

Next

```
TOOLS

□□□□□□□□□□□□
```

Every category displays only the first 8 products.

Clicking

```
View All
```

opens the Products page filtered to that category.

---

# Products Page

Dedicated product catalogue.

Contains

Large Search Bar

Category Filter

Product Grid

Pagination (optional)

---

Search

```
Search products...
```

Typing

```
hammer
```

Immediately filters products.

---

Category Filter

```
All

Cement

Steel

Paint

Tiles

Electrical

Roofing

Tools

Doors

Windows

Plumbing

Water Tanks
```

Products update instantly.

---

# Product Details

Clicking a product opens

Large Product Image

Name

Description

Price

WhatsApp Button

No shopping cart.

No checkout.

No login.

The communication begins directly through WhatsApp.

---

# Contact Page

The contact page is intentionally simple.

---

## Company Information

Contains

Company Name

Address

Phone Number

WhatsApp Number

Email

Business Hours

Google Maps

---

## WhatsApp Contact Form

Instead of sending emails, messages are sent directly to WhatsApp.

Fields

```
Full Name

Phone Number

Message
```

Button

```
Send via WhatsApp
```

Generated Message

```
Hello,

My name is John.

Phone:
0712345678

Message:

I would like to inquire about your products.

Thank you.
```

This opens WhatsApp automatically.

No email server required.

---

# Footer

Professional footer containing

Company Logo

Quick Links

```
Home

Products

Contact
```

Categories

Contact Information

Business Hours

Google Maps

WhatsApp

Phone

Email

Copyright

```
© 2026 Ujenzi Solving Company Limited.

All Rights Reserved.
```

---

# Product Information

Each product contains

```
ID

Name

Description

Price

Category

Image

WhatsApp Number
```

Example

```json
{
"id":1,
"name":"Dangote Cement",
"description":"50kg Portland Cement",
"price":"18,500",
"category":"Cement",
"image":"images/products/dangote.jpg",
"whatsapp":"255758123456"
}
```

---

# Company Information

Stored separately

```json
{
"company":"Ujenzi Solving Company Limited",
"phone":"+255758123456",
"email":"info@ujenzisolving.co.tz",
"address":"Dar es Salaam, Tanzania",
"whatsapp":"255758123456",
"facebook":"",
"instagram":"",
"googleMaps":""
}
```

---

# Admin Panel

The admin panel is a **local management interface** that updates the JSON files powering the static website.

## Dashboard

Displays

```
Total Products

Total Categories

WhatsApp Number

Company Details
```

---

## Product Management

Administrator can

Add Product

Edit Product

Delete Product

Duplicate Product

Preview Product

---

Product Form

```
Product Name

Description

Price

Category

Upload Image

WhatsApp Number
```

Buttons

```
Save

Update

Delete
```

---

## Category Management

Administrator can

Create Category

Edit Category

Delete Category

Change Display Order

Enable/Disable Category

---

## Company Settings

Editable fields

Company Name

Logo

Address

Phone

Email

WhatsApp Number

Business Hours

Google Maps Link

Facebook

Instagram

LinkedIn

Footer Copyright

Updating the company WhatsApp number automatically updates the default contact destination used throughout the site. Individual products can optionally override this if a dedicated salesperson is assigned.

---

# User Experience

The website is designed around one primary customer journey:

1. The visitor lands on the homepage.
2. They immediately see featured products and categories without unnecessary introductory content.
3. They browse products by category or use the search feature.
4. They find a product of interest and tap **"Order on WhatsApp."**
5. WhatsApp opens with a pre-filled message containing the product name and price.
6. The sales representative receives the inquiry instantly and continues the conversation.

For general inquiries, visitors use the **Contact** page, where the message form also launches WhatsApp with the customer's details and message pre-filled.

This streamlined flow removes unnecessary steps such as account creation, shopping carts, and checkout, making communication fast and convenient.

---

# Design Guidelines

### Color Palette

Primary

```
#D32F2F
```

Secondary

```
#F59E0B
```

Dark

```
#1F2937
```

Background

```
#F8F9FA
```

White

```
#FFFFFF
```

WhatsApp

```
#25D366
```

---

# Typography

* Poppins (Headings)
* Inter (Body)
* Font Awesome (Icons)

---

# Responsive Design

* Mobile First
* Sticky Navigation
* Responsive Product Grid
* Touch-friendly Buttons
* Optimized Images
* Smooth Scrolling
* Lazy Loading
* Fast Page Load
* Search-as-you-type
* Category Filtering
* Back-to-Top Button
* SEO-friendly HTML structure

---

# Future Scalability

Although this implementation is fully static, its use of structured JSON files for products and settings makes it easy to migrate to a backend framework such as Laravel or another CMS in the future without redesigning the user interface. This ensures that Ujenzi Solving Company Limited can start with a fast, low-cost solution today while remaining ready for future growth. The overall design philosophy is **"Products First"**—customers should be able to discover products and contact the sales team within seconds, with WhatsApp serving as the primary communication channel for both product orders and general inquiries.
