# Cozy Couple Aesthetics Affiliate Website

A premium, mobile-first Pinterest-style affiliate website built with Next.js + Tailwind CSS.

## What is included

- Dynamic CSV product database
- Homepage
- Category pages
- Search bar
- Product cards
- Affiliate buttons
- Amazon affiliate disclosure
- SEO metadata
- Mobile-first responsive design
- Image placeholders
- Vercel-ready setup

## How to run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## How to edit products

Open:

```bash
data/products.csv
```

Use these exact columns:

```csv
Category,Country,Product Name,Description,Affiliate Link,Image,Button Text
```

If the Image column is blank, the website shows a premium cozy placeholder.

## How to add real product images

Put an image URL in the `Image` column, or use your own hosted image link.

Example:

```csv
Lighting and Lamps,India,"Mushroom Lamp","Warm cozy bedside lamp","https://amzn.to/example","https://example.com/image.jpg","View on Amazon"
```

## Deploy on Vercel

1. Create a free GitHub account if you do not have one.
2. Upload this folder to a new GitHub repository.
3. Go to Vercel.
4. Click `Add New Project`.
5. Import your GitHub repo.
6. Click `Deploy`.

No special settings are needed.
