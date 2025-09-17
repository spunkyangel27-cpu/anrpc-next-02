
import "./globals.css";
import ReduxProvider from "@/lib/provider/reduxprovider";


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>
          {children}
        </ReduxProvider>

      </body>
    </html>
  );
}
