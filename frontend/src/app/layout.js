// app/layout.js
import "./globals.css";
import LearningButton from "@/components/LearningButton";

export const metadata = {
  title: "The Bot",
  description: "Your Brand. Our Strategy. Global Impact.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <LearningButton /> {/* Pulsing Learning Button above phone button */}
      </body>
    </html>
  );
}
