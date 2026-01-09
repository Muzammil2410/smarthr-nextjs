import type { Metadata } from "next"
import Script from "next/script"
import "./globals.css"

export const metadata: Metadata = {
  title: "SmartHR - Advanced Bootstrap 5 Multipurpose Admin Dashboard Template",
  description: "SmartHR - An advanced Bootstrap 5 admin dashboard template for HRM and CRM",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        {/* Favicon */}
        <link rel="icon" href="/assets/img/favicon.png" type="image/x-icon" />
        <link rel="shortcut icon" href="/assets/img/favicon.png" type="image/x-icon" />
        <link rel="apple-touch-icon" sizes="180x180" href="/assets/img/apple-touch-icon.png" />
        
        {/* Original CSS Files - Loaded in order to preserve exact styling */}
        <link rel="stylesheet" href="/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/plugins/icons/feather/feather.css" />
        <link rel="stylesheet" href="/assets/plugins/tabler-icons/tabler-icons.min.css" />
        <link rel="stylesheet" href="/assets/plugins/select2/css/select2.min.css" />
        <link rel="stylesheet" href="/assets/plugins/fontawesome/css/fontawesome.min.css" />
        <link rel="stylesheet" href="/assets/plugins/fontawesome/css/all.min.css" />
        <link rel="stylesheet" href="/assets/css/bootstrap-datetimepicker.min.css" />
        <link rel="stylesheet" href="/assets/plugins/bootstrap-tagsinput/bootstrap-tagsinput.css" />
        <link rel="stylesheet" href="/assets/plugins/summernote/summernote-lite.min.css" />
        <link rel="stylesheet" href="/assets/plugins/daterangepicker/daterangepicker.css" />
        <link rel="stylesheet" href="/assets/plugins/flatpickr/flatpickr.min.css" />
        <link rel="stylesheet" href="/assets/plugins/@simonwep/pickr/themes/nano.min.css" />
        <link rel="stylesheet" href="/assets/css/dataTables.bootstrap5.min.css" />
        <link rel="stylesheet" href="/assets/css/style.css" />
      </head>
      <body>
        {/* Theme Script - Load first */}
        <Script src="/assets/js/theme-script.js" strategy="beforeInteractive" />
        
        {/* Global Loader */}
        <div id="global-loader">
          <div className="page-loader"></div>
        </div>

        {children}

        {/* jQuery - Load before Bootstrap */}
        <Script src="/assets/js/jquery-3.7.1.min.js" strategy="beforeInteractive" />
        
        {/* Bootstrap JS */}
        <Script src="/assets/js/bootstrap.bundle.min.js" strategy="afterInteractive" />
        
        {/* Feather Icons */}
        <Script src="/assets/js/feather.min.js" strategy="afterInteractive" />
        
        {/* Slimscroll JS - Required for sidebar scrolling, must load before script.js */}
        <Script src="/assets/js/jquery.slimscroll.min.js" strategy="afterInteractive" />
        
        {/* Moment JS - Required for datetime picker */}
        <Script src="/assets/js/moment.min.js" strategy="afterInteractive" />
        
        {/* Bootstrap Datetimepicker */}
        <Script src="/assets/js/bootstrap-datetimepicker.min.js" strategy="afterInteractive" />
        
        {/* Select2 JS */}
        <Script src="/assets/plugins/select2/js/select2.min.js" strategy="afterInteractive" />
        
        {/* Main Script - Must be loaded last, after all dependencies */}
        <Script src="/assets/js/script.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}

