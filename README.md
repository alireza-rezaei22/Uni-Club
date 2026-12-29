# Uni Club

![Version](https://img.shields.io/badge/version-1.3.0-blue)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat&logo=nextdotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-8.18.1-880000?style=flat&logo=mongoose&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-Styling-06B6D4?logo=tailwindcss&logoColor=white)
![bcryptjs](https://img.shields.io/badge/bcryptjs-3.0.2-003A70?style=flat&logo=npm&logoColor=white)
![jsonwebtoken](https://img.shields.io/badge/jsonwebtoken-9.0.2-000000?style=flat&logo=jsonwebtokens&logoColor=white)
![Lucide React](https://img.shields.io/badge/Lucide_React-0.542.0-F56565?style=flat&logo=lucide&logoColor=white)
![React Hot Toast](https://img.shields.io/badge/React_Hot_Toast-2.6.0-FF6B6B?style=flat&logo=react&logoColor=white)
![React Snowfall](https://img.shields.io/badge/React_Snowfall-2.4.0-87CEEB?style=flat&logo=react&logoColor=black)
![Zod](https://img.shields.io/badge/Zod-4.4.3-3E67B1?style=flat&logo=zod&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-5.0.8-443E38?style=flat&logo=react&logoColor=white)

A project where students can see their class timetable, know professors more and rate them and trade goods built with Next.js. It uses MongoDB for the main database and Supabase specifically to handle real-time features for the chat section.

## 🛠️ Tech Stack

- **Core**: Next.js
- **UI**: `@mui/material` & `Tailwind CSS`
- **Database**: `Mongoose` (MongoDB) for all primary data storage
- **Real-time Chat**: `@supabase/supabase-js` (used for the chat feature's real-time updates)
- **Auth**: `jsonwebtoken` & `bcryptjs`
- **Image Hosting**: `ImgBB` (for storing images)
- **State Management**: `Zustand`
- **Validation**: `Zod`
- **Others**: `lucide-react`, `react-hot-toast` and `react-snowfall`.

## 🚀 How to Run

Make sure you have Node.js (v18+) installed.

1. **Clone the repo**
   ```bash
   git clone https://github.com/alireza-rezaei22/Uni-Club.git
   cd Uni-Club
   ```
2. **Install dependencies**
   ```bash
   npm install
   ```
4. **Set up environment variables**
   Create a .env.local file in the root:
   ```bash
   ACCESSTOKEN_SECRETKEY = value
   NEXT_PUBLIC_SITE_URL= value
   MONGODB_URI= value
   NEXT_PUBLIC_IMG_HOST_URL= value
   NEXT_PUBLIC_IMG_API_KEY= value
   NEXT_PUBLIC_SUPABASE_URL= value
   NEXT_PUBLIC_SUPABASE_ANON_KEY= value
   ```
5. **Run development server**
   ```bash
   npm run dev
   ```
## 🖥️ Self-Hosting
If you want to host it yourself instead of Vercel, you can use these simple commands:
```bash
npm run build
npm start
```
## 📝 Notes
- The main data is stored in MongoDB.
- Supabase is only used to make the chat section real-time.
- ImgBB is used for storing images.
- Don't forget to set up your `.env.local` file before running.

## Version
Current version: `1.3.0`