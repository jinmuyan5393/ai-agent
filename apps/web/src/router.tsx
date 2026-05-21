import { createBrowserRouter } from "react-router-dom";

import { ChatPage } from "./pages/chat-page";
import { SupportPage } from "./pages/support-page";

export const router = createBrowserRouter([
  { path: "/", element: <ChatPage /> },
  { path: "/chat", element: <ChatPage /> },
  { path: "/support", element: <SupportPage /> },
]);
