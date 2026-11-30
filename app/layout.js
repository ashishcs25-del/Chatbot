import "./globals.css";

export const metadata = { title: "AI Chatbot", description: "Chatbot built with LangChain.js and Groq" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">{children}</body>
    </html>
  );
}
