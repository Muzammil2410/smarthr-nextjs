import { MainWrapper } from "@/components/layout/main-wrapper";

export default function UiCardsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          	<div className="main-wrapper">
          
          		
          		<div className="header">
          			<div className="main-header">
          
          				<div className="header-left">
          					<a href="/dashboard" className="logo">
          						<img src="/assets/img/logo.svg" alt="Logo" />
          					</a>
          					<a href="/dashboard" className="dark-logo">
          						<img src="/assets/img/logo-white.svg" alt="Logo" />
          					</a>
          				</div>
          
          				<a id="mobile_btn" className="mobile_btn" href="#sidebar">
          					<span className="bar-icon">
          						<span></span>
          						<span></span>
          						<span></span>
          					</span>
          				</a>
          
          				<div className="header-user">
          					<div className="nav user-menu nav-list">
          
          						<div className="flex items-center me-auto" id="header-search">
          							<a id="toggle_btn" href="javascript:void(0);" className="me-1 btn btn-menubar">
          								<i className="ti ti-arrow-bar-to-left"></i>
          							</a>
          							
          							<div className="me-1 inline-flex input-group input-group-flat">
          								<span className="input-icon-addon">
          									<i className="ti ti-search"></i>
          								</span>
          								<input type="text" className="form-control" placeholder="Search in HRMS" />
          								<span className="input-group-text">
          									<kbd>CTRL + / </kbd>
          								</span>
          							</div>
          							
          							<div className="dropdown crm-dropdown">
          								<a href="#" className="me-1 btn btn-menubar" data-bs-toggle="dropdown">
          									<i className="ti ti-layout-grid"></i>
          								</a>
          								<div className="dropdown-menu dropdown-lg dropdown-menu-start">
          									<div className="mb-0 border-0 card shadow-none">
          										<div className="card-header">
          											<h4>CRM</h4>
          										</div>
          										<div className="pb-1 card-body">		
          											<div className="row">
          												<div className="col-sm-6">							
          													<a href="/contacts" className="p-2 mb-3 flex items-center justify-between crm-link">
          														<span className="me-3 flex items-center">
          															<i className="me-2 ti ti-user-shield text-default"></i>Contacts
          														</span>
          														<i className="ti ti-arrow-right"></i>
          													</a>							
          													<a href="/deals-grid" className="p-2 mb-3 flex items-center justify-between crm-link">
          														<span className="me-3 flex items-center">
          															<i className="me-2 ti ti-heart-handshake text-default"></i>Deals
          														</span>
          														<i className="ti ti-arrow-right"></i>
          													</a>								
          													<a href="/pipeline" className="p-2 mb-3 flex items-center justify-between crm-link">
          														<span className="me-3 flex items-center">
          															<i className="me-2 ti ti-timeline-event-text text-default"></i>Pipeline
          														</span>
          														<i className="ti ti-arrow-right"></i>
          													</a>		
          												</div>
          												<div className="col-sm-6">							
          													<a href="/companies-grid" className="p-2 mb-3 flex items-center justify-between crm-link">
          														<span className="me-3 flex items-center">
          															<i className="me-2 ti ti-building text-default"></i>Companies
          														</span>
          														<i className="ti ti-arrow-right"></i>
          													</a>								
          													<a href="/leads-grid" className="p-2 mb-3 flex items-center justify-between crm-link">
          														<span className="me-3 flex items-center">
          															<i className="me-2 ti ti-user-check text-default"></i>Leads
          														</span>
          														<i className="ti ti-arrow-right"></i>
          													</a>								
          													<a href="/activity" className="p-2 mb-3 flex items-center justify-between crm-link">
          														<span className="me-3 flex items-center">
          															<i className="me-2 ti ti-activity text-default"></i>Activities
          														</span>
          														<i className="ti ti-arrow-right"></i>
          													</a>		
          												</div>
          											</div>		
          										</div>
          									</div>
          								</div>
          							</div>
          							<a href="/profile-settings" className="btn btn-menubar">
          								<i className="ti ti-settings-cog"></i>
          							</a>	
          						</div>
          
          						
          						<div className="sidebar sidebar-horizontal" id="horizontal-single">
          							<div className="sidebar-menu">
          								<div className="main-menu">
          									<ul className="nav-menu">
          										<li className="menu-title">
          											<span>Main</span>
          										</li>
          										<li className="submenu">
          											<a href="#">
          												<i className="ti ti-smart-home"></i><span>Dashboard</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/dashboard">Admin Dashboard</a></li>
          												<li><a href="/employee-dashboard">Employee Dashboard</a></li>
          												<li><a href="/deals-dashboard">Deals Dashboard</a></li>
          												<li><a href="/leads-dashboard">Leads Dashboard</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="#">
          												<i className="ti ti-user-star"></i><span>Super Admin</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/dashboard">Dashboard</a></li>
          												<li><a href="/companies">Companies</a></li>
          												<li><a href="/subscription">Subscriptions</a></li>
          												<li><a href="/packages">Packages</a></li>
          												<li><a href="/domain">Domain</a></li>
          												<li><a href="/purchase-transaction">Purchase Transaction</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="#">
          												<i className="ti ti-layout-grid-add"></i><span>Applications</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/chat">Chat</a></li>
          												<li className="submenu submenu-two">
          													<a href="/call">Calls<span
          															className="menu-arrow inside-submenu"></span></a>
          													<ul>
          														<li><a href="/video-call">Voice Call</a></li>
          														<li><a href="/video-call">Video Call</a></li>
          														<li><a href="/outgoing-call">Outgoing Call</a></li>
          														<li><a href="/incoming-call">Incoming Call</a></li>
          														<li><a href="/call-history">Call History</a></li>
          													</ul>
          												</li>
          												<li><a href="/calendar">Calendar</a></li>
          												<li><a href="/email">Email</a></li>
          												<li><a href="/todo">To Do</a></li>
          												<li><a href="/notes">Notes</a></li>
          												<li><a href="/file-manager">File Manager</a></li>
          												<li><a href="/kanban-view">Kanban</a></li>
          												<li><a href="/invoices">Invoices</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="#">
          												<i className="ti ti-layout-board-split"></i><span>Layouts</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li>
          													<a href="/layout-horizontal">
          														<span>Horizontal</span>
          													</a>
          												</li>
          												<li>
          													<a href="/layout-detached">
          														<span>Detached</span>
          													</a>
          												</li>
          												<li>
          													<a href="/layout-modern">
          														<span>Modern</span>
          													</a>
          												</li>
          												<li>
          													<a href="/layout-two-column">
          														<span>Two Column </span>
          													</a>
          												</li>
          												<li>
          													<a href="/layout-hovered">
          														<span>Hovered</span>
          													</a>
          												</li>
          												<li>
          													<a href="/layout-box">
          														<span>Boxed</span>
          													</a>
          												</li>
          												<li>
          													<a href="/layout-horizontal-single">
          														<span>Horizontal Single</span>
          													</a>
          												</li>
          												<li>
          													<a href="/layout-horizontal-overlay">
          														<span>Horizontal Overlay</span>
          													</a>
          												</li>
          												<li>
          													<a href="/layout-horizontal-box">
          														<span>Horizontal Box</span>
          													</a>
          												</li>
          												<li>
          													<a href="/layout-horizontal-sidemenu">
          														<span>Menu Aside</span>
          													</a>
          												</li>
          												<li>
          													<a href="/layout-vertical-transparent">
          														<span>Transparent</span>
          													</a>
          												</li>
          												<li>
          													<a href="/layout-without-header">
          														<span>Without Header</span>
          													</a>
          												</li>
          												<li>
          													<a href="/layout-rtl">
          														<span>RTL</span>
          													</a>
          												</li>
          												<li>
          													<a href="/layout-dark">
          														<span>Dark</span>
          													</a>
          												</li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="#">
          												<i className="ti ti-user-star"></i><span>Projects</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li>
          													<a href="/clients-grid"><span>Clients</span>
          													</a>
          												</li>
          												<li className="submenu">
          													<a href="javascript:void(0);"><span>Projects</span>
          														<span className="menu-arrow"></span>
          													</a>
          													<ul>
          														<li><a href="/projects-grid">Projects</a></li>
          														<li><a href="/tasks">Tasks</a></li>
          														<li><a href="/task-board">Task Board</a></li>
          													</ul>
          												</li>		
          												<li className="submenu">
          													<a href="/call">Crm<span
          															className="menu-arrow"></span></a>
          													<ul>
          														<li><a href="/contacts-grid"><span>Contacts</span></a></li>
          														<li><a href="/companies-grid"><span>Companies</span></a></li>
          														<li><a href="/deals-grid"><span>Deals</span></a></li>
          														<li><a href="/leads-grid"><span>Leads</span></a></li>
          														<li><a href="/pipeline"><span>Pipeline</span></a></li>
          														<li><a href="/analytics"><span>Analytics</span></a></li>
          														<li><a href="/activity"><span>Activities</span></a></li>
          													</ul>
          												</li>
          												<li className="submenu">
          													<a href="javascript:void(0);"><span>Employees</span>
          														<span className="menu-arrow"></span>
          													</a>
          													<ul>
          														<li><a href="/employees">Employee Lists</a></li>
          														<li><a href="/employees-grid">Employee Grid</a></li>
          														<li><a href="/employee-details">Employee Details</a></li>
          														<li><a href="/departments">Departments</a></li>
          														<li><a href="/designations">Designations</a></li>
          														<li><a href="/policy">Policies</a></li>
          													</ul>
          												</li>
          												<li className="submenu">
          													<a href="javascript:void(0);"><span>Tickets</span>
          														<span className="menu-arrow"></span>
          													</a>
          													<ul>
          														<li><a href="/tickets-grid">Tickets</a></li>
          														<li><a href="/ticket-details">Ticket Details</a></li>
          													</ul>
          												</li>
          												<li><a href="/holidays"><span>Holidays</span></a></li>
          												<li className="submenu">
          													<a href="javascript:void(0);"><span>Attendance</span>
          														<span className="menu-arrow"></span>
          													</a>
          													<ul>
          														<li className="submenu">
          															<a href="javascript:void(0);">Leaves<span
          																	className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/leaves">Leaves (Admin)</a></li>
          																<li><a href="/leaves-employee">Leave (Employee)</a></li>
          																<li><a href="/leave-settings">Leave Settings</a></li>												
          															</ul>												
          														</li>
          														<li><a href="/attendance-admin">Attendance (Admin)</a></li>
          														<li><a href="/attendance-employee">Attendance (Employee)</a></li>
          														<li><a href="/timesheets">Timesheets</a></li>
          														<li><a href="/schedule-timing">Shift & Schedule</a></li>
          														<li><a href="/overtime">Overtime</a></li>
          													</ul>
          												</li>
          												<li className="submenu">
          													<a href="javascript:void(0);"><span>Performance</span>
          														<span className="menu-arrow"></span>
          													</a>
          													<ul>
          														<li><a href="/performance-indicator">Performance Indicator</a></li>
          														<li><a href="/performance-review">Performance Review</a></li>
          														<li><a href="/performance-appraisal">Performance Appraisal</a></li>
          														<li><a href="/goal-tracking">Goal List</a></li>
          														<li><a href="/goal-type">Goal Type</a></li>
          													</ul>
          												</li>
          												<li className="submenu">
          													<a href="javascript:void(0);"><span>Training</span>
          														<span className="menu-arrow"></span>
          													</a>
          													<ul>
          														<li><a href="/training">Training List</a></li>
          														<li><a href="/trainers">Trainers</a></li>
          														<li><a href="/training-type">Training Type</a></li>
          													</ul>
          												</li>
          												<li><a href="/promotion"><span>Promotion</span></a></li>
          												<li><a href="/resignation"><span>Resignation</span></a></li>
          												<li><a href="/termination"><span>Termination</span></a></li>														
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="#">
          												<i className="ti ti-user-star"></i><span>Administration</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li className="submenu">
          													<a href="javascript:void(0);"><span>Sales</span>
          														<span className="menu-arrow"></span>
          													</a>
          													<ul>
          														<li><a href="/estimates">Estimates</a></li>
          														<li><a href="/invoices">Invoices</a></li>
          														<li><a href="/payments">Payments</a></li>
          														<li><a href="/expenses">Expenses</a></li>
          														<li><a href="/provident-fund">Provident Fund</a></li>
          														<li><a href="/taxes">Taxes</a></li>
          													</ul>
          												</li>
          												<li className="submenu">
          													<a href="javascript:void(0);"><span>Accounting</span>
          														<span className="menu-arrow"></span>
          													</a>
          													<ul>
          														<li><a href="/categories">Categories</a></li>
          														<li><a href="/budgets">Budgets</a></li>
          														<li><a href="/budget-expenses">Budget Expenses</a></li>
          														<li><a href="/budget-revenues">Budget Revenues</a></li>
          													</ul>
          												</li>
          												<li className="submenu">
          													<a href="javascript:void(0);"><span>Payroll</span>
          														<span className="menu-arrow"></span>
          													</a>
          													<ul>
          														<li><a href="/employee-salary">Employee Salary</a></li>
          														<li><a href="/payslip">Payslip</a></li>
          														<li><a href="/payroll">Payroll Items</a></li>
          													</ul>
          												</li>
          												<li className="submenu">
          													<a href="javascript:void(0);"><span>Assets</span>
          														<span className="menu-arrow"></span>
          													</a>
          													<ul>
          														<li><a href="/assets">Assets</a></li>
          														<li><a href="/asset-categories">Asset Categories</a></li>
          													</ul>
          												</li>
          												<li className="submenu">
          													<a href="javascript:void(0);"><span>Help & Supports</span>
          														<span className="menu-arrow"></span>
          													</a>
          													<ul>
          														<li><a href="/knowledgebase">Knowledge Base</a></li>
          														<li><a href="/activity">Activities</a></li>
          													</ul>
          												</li>
          												<li className="submenu">
          													<a href="javascript:void(0);"><span>User Management</span>
          														<span className="menu-arrow"></span>
          													</a>
          													<ul>
          														<li><a href="/users">Users</a></li>
          														<li><a href="/roles-permissions">Roles & Permissions</a></li>
          													</ul>
          												</li>
          												<li className="submenu">
          													<a href="javascript:void(0);"><span>Reports</span>
          														<span className="menu-arrow"></span>
          													</a>
          													<ul>
          														<li><a href="/expenses-report">Expense Report</a></li>
          														<li><a href="/invoice-report">Invoice Report</a></li>
          														<li><a href="/payment-report">Payment Report</a></li>
          														<li><a href="/project-report">Project Report</a></li>
          														<li><a href="/task-report">Task Report</a></li>
          														<li><a href="/user-report">User Report</a></li>
          														<li><a href="/employee-report">Employee Report</a></li>
          														<li><a href="/payslip-report">Payslip Report</a></li>
          														<li><a href="/attendance-report">Attendance Report</a></li>
          														<li><a href="/leave-report">Leave Report</a></li>
          														<li><a href="/daily-report">Daily Report</a></li>
          													</ul>
          												</li>
          												<li className="submenu">
          													<a href="javascript:void(0);"><span>Settings</span>
          														<span className="menu-arrow"></span>
          													</a>
          													<ul>
          														<li className="submenu">
          															<a href="javascript:void(0);">General Settings<span
          																	className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/profile-settings">Profile</a></li>
          																<li><a href="/security-settings">Security</a></li>
          																<li><a href="/notification-settings">Notifications</a></li>
          																<li><a href="/connected-apps">Connected Apps</a></li>
          															</ul>
          														</li>
          														<li className="submenu">
          															<a href="javascript:void(0);">Website Settings<span
          																	className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/bussiness-settings">Business Settings</a></li>
          																<li><a href="/seo-settings">SEO Settings</a></li>
          																<li><a href="/localization-settings">Localization</a></li>
          																<li><a href="/prefixes">Prefixes</a></li>
          																<li><a href="/preferences">Preferences</a></li>
          																<li><a href="/performance-appraisal">Appearance</a></li>
          																<li><a href="/language">Language</a></li>
          																<li><a href="/authentication-settings">Authentication</a></li>
          																<li><a href="/ai-settings">AI Settings</a></li>
          															</ul>
          														</li>
          														<li className="submenu">
          															<a href="javascript:void(0);">App Settings<span
          																	className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/salary-settings">Salary Settings</a></li>
          																<li><a href="/approval-settings">Approval Settings</a></li>
          																<li><a href="/invoice-settings">Invoice Settings</a></li>
          																<li><a href="/leave-type">Leave Type</a></li>
          																<li><a href="/custom-fields">Custom Fields</a></li>
          															</ul>
          														</li>
          														<li className="submenu">
          															<a href="javascript:void(0);">System Settings<span
          																	className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/email-settings">Email Settings</a></li>
          																<li><a href="/email-template">Email Templates</a></li>
          																<li><a href="/sms-settings">SMS Settings</a></li>
          																<li><a href="/sms-template">SMS Templates</a></li>
          																<li><a href="/otp-settings">OTP</a></li>
          																<li><a href="/gdpr">GDPR Cookies</a></li>
          																<li><a href="/maintenance-mode">Maintenance Mode</a></li>
          															</ul>
          														</li>
          														<li className="submenu">
          															<a href="javascript:void(0);">Financial Settings<span
          																	className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/payment-gateways">Payment Gateways</a></li>
          																<li><a href="/tax-rates">Tax Rate</a></li>
          																<li><a href="/currencies">Currencies</a></li>
          															</ul>
          														</li>
          														<li className="submenu">
          															<a href="javascript:void(0);">Other Settings<span
          																	className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/custom-css">Custom CSS</a></li>
          																<li><a href="/custom-js">Custom JS</a></li>
          																<li><a href="/cronjob">Cronjob</a></li>
          																<li><a href="/storage-settings">Storage</a></li>
          																<li><a href="/ban-ip-address">Ban IP Address</a></li>
          																<li><a href="/backup">Backup</a></li>
          																<li><a href="/clear-cache">Clear Cache</a></li>
          															</ul>
          														</li>
          													</ul>
          												</li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="#" className="active">
          												<i className="ti ti-page-break"></i><span>Pages</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/starter"><span>Starter</span></a></li>
          												<li><a href="/profile"><span>Profile</span></a></li>
          												<li><a href="/gallery"><span>Gallery</span></a></li>
          												<li><a href="/search-result"><span>Search Results</span></a></li>
          												<li><a href="/timeline"><span>Timeline</span></a></li>
          												<li><a href="/pricing"><span>Pricing</span></a></li>
          												<li><a href="/coming-soon"><span>Coming Soon</span></a></li>
          												<li><a href="/under-maintenance"><span>Under Maintenance</span></a></li>
          												<li><a href="/under-construction"><span>Under Construction</span></a></li>
          												<li><a href="/api-keys"><span>API Keys</span></a></li>
          												<li><a href="/privacy-policy"><span>Privacy Policy</span></a></li>
          												<li><a href="/terms-condition"><span>Terms & Conditions</span></a></li>
          												<li className="submenu">
          													<a href="#"><span>Content</span> <span className="menu-arrow"></span></a>
          													<ul>
          														<li><a href="/pages">Pages</a></li>
          														<li className="submenu">
          															<a href="javascript:void(0);">Blogs<span className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/blogs">All Blogs</a></li>
          																<li><a href="/blog-categories">Categories</a></li>
          																<li><a href="/blog-comments">Comments</a></li>
          																<li><a href="/blog-tags">Tags</a></li>
          															</ul>
          														</li>
          														<li className="submenu">
          															<a href="javascript:void(0);">Locations<span className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/countries">Countries</a></li>
          																<li><a href="/states">States</a></li>
          																<li><a href="/cities">Cities</a></li>
          															</ul>
          														</li>
          														<li><a href="/testimonials">Testimonials</a></li>
          														<li><a href="/faq">FAQ’S</a></li>
          													</ul>
          												</li>
          												<li className="submenu">
          													<a href="#">
          														<span>Authentication</span>
          														<span className="menu-arrow"></span>
          													</a>
          													<ul>
          														<li className="submenu">
          															<a href="javascript:void(0);" className="">Login<span className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/login">Cover</a></li>
          																<li><a href="/login-2">Illustration</a></li>
          																<li><a href="/login-3">Basic</a></li>
          															</ul>
          														</li>
          														<li className="submenu">
          															<a href="javascript:void(0);" className="">Register<span className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/register">Cover</a></li>
          																<li><a href="/register-2">Illustration</a></li>
          																<li><a href="/register-3">Basic</a></li>
          															</ul>
          														</li>
          														<li className="submenu"><a href="javascript:void(0);">Forgot Password<span className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/forgot-password">Cover</a></li>
          																<li><a href="/forgot-password-2">Illustration</a></li>
          																<li><a href="/forgot-password-3">Basic</a></li>
          															</ul>
          														</li>
          														<li className="submenu">
          															<a href="javascript:void(0);">Reset Password<span className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/reset-password">Cover</a></li>
          																<li><a href="/reset-password-2">Illustration</a></li>
          																<li><a href="/reset-password-3">Basic</a></li>
          															</ul>
          														</li>
          														<li className="submenu">
          															<a href="javascript:void(0);">Email Verification<span className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/email-verification">Cover</a></li>
          																<li><a href="/email-verification-2">Illustration</a></li>
          																<li><a href="/email-verification-3">Basic</a></li>
          															</ul>
          														</li>
          														<li className="submenu">
          															<a href="javascript:void(0);">2 Step Verification<span className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/two-step-verification">Cover</a></li>
          																<li><a href="/two-step-verification-2">Illustration</a></li>
          																<li><a href="/two-step-verification-3">Basic</a></li>
          															</ul>
          														</li>
          														<li><a href="/lock-screen">Lock Screen</a></li>
          														<li><a href="/error-404">404 Error</a></li>
          														<li><a href="/error-500">500 Error</a></li>
          													</ul>
          												</li>
          												<li className="submenu">
          													<a href="#" className="active">
          														<span>UI Interface</span>
          														<span className="menu-arrow"></span>
          													</a>
          													<ul>
          														<li className="submenu">
          															<a href="javascript:void(0);" className="active">Base UI<span className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/ui-alerts" >Alerts</a></li>
          																<li><a href="/ui-accordion">Accordion</a></li>
          																<li><a href="/ui-avatar">Avatar</a></li>
          																<li><a href="/ui-badges">Badges</a></li>
          																<li><a href="/ui-borders">Border</a></li>
          																<li><a href="/ui-buttons">Buttons</a></li>
          																<li><a href="/ui-buttons-group">Button Group</a></li>
          																<li><a href="/ui-breadcrumb">Breadcrumb</a></li>
          																<li><a href="/ui-cards" className="active">Card</a></li>
          																<li><a href="/ui-carousel">Carousel</a></li>
          																<li><a href="/ui-colors">Colors</a></li>
          																<li><a href="/ui-dropdowns">Dropdowns</a></li>
          																<li><a href="/ui-grid">Grid</a></li>
          																<li><a href="/ui-images">Images</a></li>
          																<li><a href="/ui-lightbox">Lightbox</a></li>
          																<li><a href="/ui-media">Media</a></li>
          																<li><a href="/ui-modals">Modals</a></li>
          																<li><a href="/ui-offcanvas">Offcanvas</a></li>
          																<li><a href="/ui-pagination">Pagination</a></li>
          																<li><a href="/ui-popovers">Popovers</a></li>
          																<li><a href="/ui-progress">Progress</a></li>
          																<li><a href="/ui-placeholders">Placeholders</a></li>
          																<li><a href="/ui-spinner">Spinner</a></li>
          																<li><a href="/ui-sweetalerts">Sweet Alerts</a></li>
          																<li><a href="/ui-nav-tabs">Tabs</a></li>
          																<li><a href="/ui-toasts">Toasts</a></li>
          																<li><a href="/ui-tooltips">Tooltips</a></li>
          																<li><a href="/ui-typography">Typography</a></li>
          																<li><a href="/ui-video">Video</a></li>
          											<li><a href="/ui-sortable">Sortable</a></li>
          											<li><a href="/ui-swiperjs">Swiperjs</a></li>
          															</ul>
          														</li>
          														<li className="submenu">
          															<a href="javascript:void(0);"> Advanced UI<span className="menu-arrow"></span>
          															</a>
          															<ul>
          																<li><a href="/ui-ribbon">Ribbon</a></li>
          																<li><a href="/ui-clipboard">Clipboard</a></li>
          																<li><a href="/ui-drag-drop">Drag & Drop</a></li>
          																<li><a href="/ui-rangeslider">Range Slider</a></li>
          																<li><a href="/ui-rating">Rating</a></li>
          																<li><a href="/ui-text-editor">Text Editor</a></li>
          																<li><a href="/ui-counter">Counter</a></li>
          																<li><a href="/ui-scrollbar">Scrollbar</a></li>
          																<li><a href="/ui-stickynote">Sticky Note</a></li>
          																<li><a href="/ui-timeline">Timeline</a></li>
          															</ul>
          														</li>
          														<li className="submenu">
          															<a href="javascript:void(0);">Forms<span className="menu-arrow"></span> </a>
          															<ul>
          																<li className="submenu submenu-two">
          																	<a href="javascript:void(0);">Form Elements<span className="menu-arrow inside-submenu"></span></a>
          																	<ul>
          																		<li><a href="/form-basic-inputs">Basic Inputs</a></li>
          																		<li><a href="/form-checkbox-radios">Checkbox & Radios</a>
          																		</li>
          																		<li><a href="/form-input-groups">Input Groups</a></li>
          																		<li><a href="/form-grid-gutters">Grid & Gutters</a></li>
          																		<li><a href="/form-select">Form Select</a></li>
          																		<li><a href="/form-mask">Input Masks</a></li>
          																		<li><a href="/form-fileupload">File Uploads</a></li>
          																	</ul>
          																</li>
          																<li className="submenu submenu-two">
          																	<a href="javascript:void(0);">Layouts<span
          																			className="menu-arrow inside-submenu"></span></a>
          																	<ul>
          																<li><a href="/form-horizontal">Horizontal Form</a></li>
          																		<li><a href="/form-vertical">Vertical Form</a></li>
          																		<li><a href="/form-floating-labels">Floating Labels</a></li>
          																	</ul>
          																</li>
          																<li><a href="/form-validation">Form Validation</a></li>
          																<li><a href="/form-select2">Select2</a></li>
          																<li><a href="/form-wizard">Form Wizard</a></li>
          										<li><a href="/form-pickers">Form Picker</a></li>
          																<li><a href="/form-pickers">Form Picker</a></li>
          															</ul>
          														</li>
          														<li className="submenu">
          															<a href="javascript:void(0);">Tables<span className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/tables-basic">Basic Tables </a></li>
          																<li><a href="/data-tables">Data Table </a></li>
          															</ul>
          														</li>
          														<li className="submenu">
          															<a href="javascript:void(0);">Charts<span className="menu-arrow"></span>
          															</a>
          															<ul>
          																<li><a href="/chart-apex">Apex Charts</a></li>
          																<li><a href="/chart-c3">Chart C3</a></li>
          																<li><a href="/chart-js">Chart Js</a></li>
          																<li><a href="/chart-morris">Morris Charts</a></li>
          																<li><a href="/chart-flot">Flot Charts</a></li>
          																<li><a href="/chart-peity">Peity Charts</a></li>
          															</ul>
          														</li>
          														<li className="submenu">
          															<a href="javascript:void(0);">Icons<span className="menu-arrow"></span>
          															</a>
          															<ul>
          																<li><a href="/icon-fontawesome">Fontawesome Icons</a></li>
          																<li><a href="/icon-tabler">Tabler Icons</a></li>
          																<li><a href="/icon-bootstrap">Bootstrap Icons</a></li>
          																<li><a href="/icon-remix">Remix Icons</a></li>
          																<li><a href="/icon-feather">Feather Icons</a></li>
          																<li><a href="/icon-ionic">Ionic Icons</a></li>
          																<li><a href="/icon-material">Material Icons</a></li>
          																<li><a href="/icon-pe7">Pe7 Icons</a></li>
          																<li><a href="/icon-simpleline">Simpleline Icons</a></li>
          																<li><a href="/icon-themify">Themify Icons</a></li>
          																<li><a href="/icon-weather">Weather Icons</a></li>
          																<li><a href="/icon-typicon">Typicon Icons</a></li>
          																<li><a href="/icon-flag">Flag Icons</a></li>
          															</ul>
          														</li>
          														<li className="submenu">
          															<a href="javascript:void(0);">
          																<span>Maps</span>
          																<span className="menu-arrow"></span>
          															</a>
          															<ul>
          																<li>
          																	<a href="/maps-vector">Vector</a>
          																</li>
          																<li>
          																	<a href="/maps-leaflet">Leaflet</a>
          																</li>
          															</ul>
          														</li>
          													</ul>
          												</li>
          												<li><a href="#">Documentation</a></li>
          												<li><a href="#">Change Log</a></li>
          												<li className="submenu">
          													<a href="javascript:void(0);"><span>Multi Level</span><span className="menu-arrow"></span></a>
          													<ul>
          														<li><a href="javascript:void(0);">Multilevel 1</a></li>
          														<li className="submenu submenu-two">
          															<a href="javascript:void(0);">Multilevel 2<span
          																	className="menu-arrow inside-submenu"></span></a>
          															<ul>
          																<li><a href="javascript:void(0);">Multilevel 2.1</a></li>
          																<li className="submenu submenu-two submenu-three">
          																	<a href="javascript:void(0);">Multilevel 2.2<span
          																			className="menu-arrow inside-submenu inside-submenu-two"></span></a>
          																	<ul>
          																		<li><a href="javascript:void(0);">Multilevel 2.2.1</a></li>
          																		<li><a href="javascript:void(0);">Multilevel 2.2.2</a></li>
          																	</ul>
          																</li>
          															</ul>
          														</li>
          														<li><a href="javascript:void(0);">Multilevel 3</a></li>
          													</ul>
          												</li>
          											</ul>
          										</li>
          									</ul>
          								</div>
          							</div>
          						</div>
          						
          
          						<div className="flex items-center">
          							<div className="me-1">
          								<a href="#" className="btn btn-menubar btnFullscreen">
          									<i className="ti ti-maximize"></i>
          								</a>
          							</div>
          							<div className="me-1 dropdown">
          								<a href="#" className="btn btn-menubar" data-bs-toggle="dropdown">
          									<i className="ti ti-layout-grid-remove"></i>
          								</a>
          								<div className="dropdown-menu dropdown-menu-end">
          									<div className="mb-0 border-0 card shadow-none">
          										<div className="card-header">
          											<h4>Applications</h4>
          										</div>
          										<div className="card-body">											
          											<a href="/calendar" className="pb-2 block">
          												<span className="me-2 avatar avatar-md bg-transparent-dark"><i className="ti ti-calendar text-gray-9"></i></span>Calendar
          											</a>										
          											<a href="/todo" className="py-2 block">
          												<span className="me-2 avatar avatar-md bg-transparent-dark"><i className="ti ti-subtask text-gray-9"></i></span>To Do
          											</a>										
          											<a href="/notes" className="py-2 block">
          												<span className="me-2 avatar avatar-md bg-transparent-dark"><i className="ti ti-notes text-gray-9"></i></span>Notes
          											</a>										
          											<a href="/file-manager" className="py-2 block">
          												<span className="me-2 avatar avatar-md bg-transparent-dark"><i className="ti ti-folder text-gray-9"></i></span>File Manager
          											</a>								
          											<a href="/kanban-view" className="py-2 block">
          												<span className="me-2 avatar avatar-md bg-transparent-dark"><i className="ti ti-layout-kanban text-gray-9"></i></span>Kanban
          											</a>								
          											<a href="/invoices" className="py-2 pb-0 block">
          												<span className="me-2 avatar avatar-md bg-transparent-dark"><i className="ti ti-file-invoice text-gray-9"></i></span>Invoices
          											</a>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="me-1">
          								<a href="/chat" className="relative btn btn-menubar">
          									<i className="ti ti-brand-hipchat"></i>
          									<span className="bg-blue-600 flex items-center justify-center badge rounded-pill header-badge">5</span>
          								</a>
          							</div>
          							<div className="me-1">
          								<a href="/email" className="btn btn-menubar" data-bs-toggle="dropdown" aria-expanded="false">
          									<i className="ti ti-message"></i>
          								</a>
          							</div>
          							<div className="me-1 notification_item">
          								<a href="#" className="me-1 relative btn btn-menubar" id="notification_popup"
          									data-bs-toggle="dropdown">
          									<i className="ti ti-bell"></i>
          									<span className="notification-status-dot"></span>
          								</a>
          								<div className="p-4 dropdown-menu dropdown-menu-end notification-dropdown">
          									<div className="p-0 pb-3 mb-3 flex items-center justify-between border-b">
          										<h4 className="notification-title">Notifications (2)</h4>
          										<div className="flex items-center">
          											<a href="#" className="me-3 text-primary text-base lh-1">Mark all as read</a>
          											<div className="dropdown">
          												<a href="javascript:void(0);" className="bg-white dropdown-toggle"
          													data-bs-toggle="dropdown">
          													<i className="me-1 ti ti-calendar-due"></i>Today
          												</a>
          												<ul className="mt-2 p-3 dropdown-menu">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item">
          															This Week
          														</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item">
          															Last Week
          														</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item">
          															Last Month
          														</a>
          													</li>
          												</ul>
          											</div>
          										</div>
          									</div>
          									<div className="noti-content">
          										<div className="flex flex-col">
          											<div className="mb-3 pb-3 border-b">
          												<a href="/activity">
          													<div className="flex">
          														<span className="me-2 flex-shrink-0 avatar avatar-lg">
          															<img src="/assets/img/profiles/avatar-27.jpg" alt="Profile" />
          														</span>
          														<div className="flex-grow-1">
          															<p className="mb-1"><span
          																	className="font-semibold text-gray-900">Shawn</span>
          																performance in Math is below the threshold.</p>
          															<span>Just Now</span>
          														</div>
          													</div>
          												</a>
          											</div>
          											<div className="mb-3 pb-3 border-b">
          												<a href="/activity" className="pb-0">
          													<div className="flex">
          														<span className="me-2 flex-shrink-0 avatar avatar-lg">
          															<img src="/assets/img/profiles/avatar-23.jpg" alt="Profile" />
          														</span>
          														<div className="flex-grow-1">
          															<p className="mb-1"><span
          																	className="font-semibold text-gray-900">Sylvia</span> added
          																appointment on 02:00 PM</p>
          															<span>10 mins ago</span>
          															<div
          																className="mt-1 flex justify-start items-center">
          																<span className="me-2 btn btn-light btn-sm">Deny</span>
          																<span className="btn btn-primary btn-sm">Approve</span>
          															</div>
          														</div>
          													</div>
          												</a>
          											</div>
          											<div className="mb-3 pb-3 border-b">
          												<a href="/activity">
          													<div className="flex">
          														<span className="me-2 flex-shrink-0 avatar avatar-lg">
          															<img src="/assets/img/profiles/avatar-25.jpg" alt="Profile" />
          														</span>
          														<div className="flex-grow-1">
          															<p className="mb-1">New student record <span className="font-semibold text-gray-900"> George</span> 
          																is created by <span className="font-semibold text-gray-900">Teressa</span>
          															</p>
          															<span>2 hrs ago</span>
          														</div>
          													</div>
          												</a>
          											</div>
          											<div className="border-0 mb-3 pb-0">
          												<a href="/activity">
          													<div className="flex">
          														<span className="me-2 flex-shrink-0 avatar avatar-lg">
          															<img src="/assets/img/profiles/avatar-01.jpg" alt="Profile" />
          														</span>
          														<div className="flex-grow-1">
          															<p className="mb-1">A new teacher record for <span className="font-semibold text-gray-900">Elisa</span> </p>
          															<span>09:45 AM</span>
          														</div>
          													</div>
          												</a>
          											</div>
          										</div>
          									</div>
          									<div className="p-0 flex">
          										<a href="#" className="me-2 w-full btn btn-light">Cancel</a>
          										<a href="/activity" className="w-full btn btn-primary">View All</a>
          									</div>
          								</div>
          							</div>
          							<div className="dropdown profile-dropdown">
          								<a href="javascript:void(0);" className="flex items-center dropdown-toggle" data-bs-toggle="dropdown">
          									<span className="avatar avatar-sm online">
          										<img src="/assets/img/profiles/avatar-12.jpg" alt="Img" className="rounded-full img-fluid" />
          									</span>
          								</a>
          								<div className="dropdown-menu shadow-none">
          									<div className="mb-0 card">
          										<div className="card-header">
          											<div className="flex items-center">
          												<span className="me-2 avatar avatar-lg avatar-rounded">
          													<img src="/assets/img/profiles/avatar-12.jpg" alt="img" />
          												</span>
          												<div>
          													<h5 className="mb-0">Kevin Larry</h5>
          													<p className="mb-0 text-xs font-medium">warren@example.com</p>
          												</div>
          											</div>
          										</div>
          										<div className="card-body">
          											<a className="p-0 py-2 inline-flex items-center dropdown-item" href="/profile">
          												<i className="me-1 ti ti-user-circle"></i>My Profile
          											</a>
          											<a className="p-0 py-2 inline-flex items-center dropdown-item" href="/bussiness-settings">
          												<i className="me-1 ti ti-settings"></i>Settings
          											</a>
          											
          											<a className="p-0 py-2 inline-flex items-center dropdown-item" href="/profile-settings">
          												<i className="me-1 ti ti-circle-arrow-up"></i>My Account
          											</a>
          											<a className="p-0 py-2 inline-flex items-center dropdown-item" href="/knowledgebase">
          												<i className="me-1 ti ti-question-mark"></i>Knowledge Base
          											</a>
          										</div>
          										<div className="py-1 card-footer">
          											<a className="p-0 py-2 inline-flex items-center dropdown-item" href="/login"><i className="me-2 ti ti-login"></i>Logout</a>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          
          				
          				<div className="dropdown mobile-user-menu">
          					<a href="javascript:void(0);" className="nav-link dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
          						<i className="fa fa-ellipsis-v"></i>
          					</a>
          					<div className="dropdown-menu dropdown-menu-end">
          						<a className="dropdown-item" href="/profile">My Profile</a>
          						<a className="dropdown-item" href="/profile-settings">Settings</a>
          						<a className="dropdown-item" href="/login">Logout</a>
          					</div>
          				</div>
          				
          
          			</div>
          
          		</div>
          		
          
          		
          		<div className="sidebar" id="sidebar">
          			
          			<div className="sidebar-logo">
          				<a href="/dashboard" className="logo logo-normal">
          					<img src="/assets/img/logo.svg" alt="Logo" />
          				</a>
          				<a href="/dashboard" className="logo-small">
          					<img src="/assets/img/logo-small.svg" alt="Logo" />
          				</a>
          				<a href="/dashboard" className="dark-logo">
          					<img src="/assets/img/logo-white.svg" alt="Logo" />
          				</a>
          			</div>
          			
          			<div className="p-3 pb-0 modern-profile">
          				<div className="text-center rounded p-3 mb-4 bg-gray-100 user-profile">
          					<div className="mb-3 avatar avatar-lg online">
          						<img src="/assets/img/profiles/avatar-02.jpg" alt="Img" className="rounded-full img-fluid" />
          					</div>
          					<h6 className="mb-1 text-xs font-normal">Adrian Herman</h6>
          					<p className="text-xs">System Admin</p>
          				</div>
          				<div className="mb-3 sidebar-nav">
          					<ul className="nav nav-tabs nav-tabs-solid nav-tabs-rounded nav-justified bg-transparent"
          						role="tablist">
          						<li className="nav-item"><a className="border-0 nav-link active" href="#">Menu</a></li>
          						<li className="nav-item"><a className="border-0 nav-link" href="/chat">Chats</a></li>
          						<li className="nav-item"><a className="border-0 nav-link" href="/email">Inbox</a></li>
          					</ul>
          				</div>
          			</div>
          			<div className="p-3 pb-0 pt-2 sidebar-header">
          				<div className="text-center rounded p-2 mb-4 bg-gray-100 flex items-center sidebar-profile">
          					<div className="avatar avatar-md onlin">
          						<img src="/assets/img/profiles/avatar-02.jpg" alt="Img" className="rounded-full img-fluid" />
          					</div>
          					<div className="ms-2 text-left sidebar-profile-info">
          						<h6 className="mb-1 text-xs font-normal">Adrian Herman</h6>
          						<p className="text-xs">System Admin</p>
          					</div>
          				</div>
          				<div className="mb-4 inline-flex input-group input-group-flat">
          					<span className="input-icon-addon">
          						<i className="ti ti-search"></i>
          					</span>
          					<input type="text" className="form-control" placeholder="Search in HRMS" />
          					<span className="input-group-text">
          						<kbd>CTRL + / </kbd>
          					</span>
          				</div>
          				<div className="mb-3 flex items-center justify-between menu-item">
          					<div className="me-3">
          						<a href="/calendar" className="btn btn-menubar">
          							<i className="ti ti-layout-grid-remove"></i>
          						</a>
          					</div>
          					<div className="me-3">
          						<a href="/chat" className="relative btn btn-menubar">
          							<i className="ti ti-brand-hipchat"></i>
          							<span className="bg-blue-600 flex items-center justify-center badge rounded-pill header-badge">5</span>
          						</a>
          					</div>
          					<div className="me-3 notification-item">
          						<a href="/activity" className="me-1 relative btn btn-menubar">
          							<i className="ti ti-bell"></i>
          							<span className="notification-status-dot"></span>
          						</a>
          					</div>
          					<div className="me-0">
          						<a href="/email" className="btn btn-menubar">
          							<i className="ti ti-message"></i>
          						</a>
          					</div>
          				</div>
          			</div>
          			<div className="sidebar-inner slimscroll">
          				<div id="sidebar-menu" className="sidebar-menu">
          					<ul>
          						<li className="menu-title"><span>MAIN MENU</span></li>
          						<li>
          							<ul>
          								<li className="submenu">
          									<a href="javascript:void(0);" >
          										<i className="ti ti-smart-home"></i><span>Dashboard</span><span
          											className="text-white p-1 text-xs font-medium badge badge-danger">Hot</span><span
          											className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/dashboard">Admin Dashboard</a></li>
          										<li><a href="/employee-dashboard">Employee Dashboard</a></li>
          										<li><a href="/deals-dashboard">Deals Dashboard</a></li>
          										<li><a href="/leads-dashboard">Leads Dashboard</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-layout-grid-add"></i><span>Applications</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/chat">Chat</a></li>
          										<li className="submenu submenu-two">
          											<a href="/call">Calls<span
          													className="menu-arrow inside-submenu"></span></a>
          											<ul>
          												<li><a href="/voice-call">Voice Call</a></li>
          												<li><a href="/video-call">Video Call</a></li>
          												<li><a href="/outgoing-call">Outgoing Call</a></li>
          												<li><a href="/incoming-call">Incoming Call</a></li>
          												<li><a href="/call-history">Call History</a></li>
          											</ul>
          										</li>
          										<li><a href="/calendar">Calendar</a></li>
          										<li><a href="/email">Email</a></li>
          										<li><a href="/todo">To Do</a></li>
          										<li><a href="/notes">Notes</a></li>
          										<li><a href="/social-feed">Social Feed</a></li>
          										<li><a href="/file-manager">File Manager</a></li>
          										<li><a href="/kanban-view">Kanban</a></li>
          										<li><a href="/invoices">Invoices</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="#">
          										<i className="ti ti-user-star"></i><span>Super Admin</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/dashboard">Dashboard</a></li>
          										<li><a href="/companies">Companies</a></li>
          										<li><a href="/subscription">Subscriptions</a></li>
          										<li><a href="/packages">Packages</a></li>
          										<li><a href="/domain">Domain</a></li>
          										<li><a href="/purchase-transaction">Purchase Transaction</a></li>
          									</ul>
          								</li>
          							</ul>
          						</li>
          						<li className="menu-title"><span>LAYOUT</span></li>
          						<li>
          							<ul>
          								<li>
          									<a href="/layout-horizontal">
          										<i className="ti ti-layout-navbar"></i><span>Horizontal</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-detached">
          										<i className="ti ti-details"></i><span>Detached</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-modern">
          										<i className="ti ti-layout-board-split"></i><span>Modern</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-two-column">
          										<i className="ti ti-columns-2"></i><span>Two Column </span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-hovered">
          										<i className="ti ti-column-insert-left"></i><span>Hovered</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-box">
          										<i className="ti ti-layout-align-middle"></i><span>Boxed</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-horizontal-single">
          										<i className="ti ti-layout-navbar-inactive"></i><span>Horizontal Single</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-horizontal-overlay">
          										<i className="ti ti-layout-collage"></i><span>Horizontal Overlay</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-horizontal-box">
          										<i className="ti ti-layout-board"></i><span>Horizontal Box</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-horizontal-sidemenu">
          										<i className="ti ti-table"></i><span>Menu Aside</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-vertical-transparent">
          										<i className="ti ti-layout"></i><span>Transparent</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-without-header">
          										<i className="ti ti-layout-sidebar"></i><span>Without Header</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-rtl">
          										<i className="ti ti-text-direction-rtl"></i><span>RTL</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-dark">
          										<i className="ti ti-moon"></i><span>Dark</span>
          									</a>
          								</li>
          							</ul>
          						</li>
          						<li className="menu-title"><span>PROJECTS</span></li>
          						<li>
          							<ul>
          								<li>
          									<a href="/clients-grid">
          										<i className="ti ti-users-group"></i><span>Clients</span>
          									</a>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-box"></i><span>Projects</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/projects-grid">Projects</a></li>
          										<li><a href="/tasks">Tasks</a></li>
          										<li><a href="/task-board">Task Board</a></li>
          									</ul>
          								</li>								
          							</ul>
          						</li>
          						<li className="menu-title"><span>CRM</span></li>
          						<li>
          							<ul>
          								<li>
          									<a href="/contacts-grid">
          										<i className="ti ti-user-shield"></i><span>Contacts</span>
          									</a>
          								</li>
          								<li>
          									<a href="/companies-grid">
          										<i className="ti ti-building"></i><span>Companies</span>
          									</a>
          								</li>
          								<li>
          									<a href="/deals-grid">
          										<i className="ti ti-heart-handshake"></i><span>Deals</span>
          									</a>
          								</li>
          								<li>
          									<a href="/leads-grid">
          										<i className="ti ti-user-check"></i><span>Leads</span>
          									</a>
          								</li>
          								<li>
          									<a href="/pipeline">
          										<i className="ti ti-timeline-event-text"></i><span>Pipeline</span>
          									</a>
          								</li>
          								<li>
          									<a href="/analytics">
          										<i className="ti ti-graph"></i><span>Analytics</span>
          									</a>
          								</li>
          								<li>
          									<a href="/activity">
          										<i className="ti ti-activity"></i><span>Activities</span>
          									</a>
          								</li>
          							</ul>							
          						</li>
          						<li className="menu-title"><span>HRM</span></li>
          						<li>
          							<ul>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-users"></i><span>Employees</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/employees">Employee Lists</a></li>
          										<li><a href="/employees-grid">Employee Grid</a></li>
          										<li><a href="/employee-details">Employee Details</a></li>
          										<li><a href="/departments">Departments</a></li>
          										<li><a href="/designations">Designations</a></li>
          										<li><a href="/policy">Policies</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-ticket"></i><span>Tickets</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/tickets-grid">Tickets</a></li>
          										<li><a href="/ticket-details">Ticket Details</a></li>
          									</ul>
          								</li>
          								<li>
          									<a href="/holidays">
          										<i className="ti ti-calendar-event"></i><span>Holidays</span>
          									</a>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-file-time"></i><span>Attendance</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li className="submenu submenu-two">
          											<a href="javascript:void(0);">Leaves<span
          													className="menu-arrow inside-submenu"></span></a>
          											<ul>
          												<li><a href="/leaves">Leaves (Admin)</a></li>
          												<li><a href="/leaves-employee">Leave (Employee)</a></li>
          												<li><a href="/leave-settings">Leave Settings</a></li>												
          											</ul>												
          										</li>
          										<li><a href="/attendance-admin">Attendance (Admin)</a></li>
          										<li><a href="/attendance-employee">Attendance (Employee)</a></li>
          										<li><a href="/timesheets">Timesheets</a></li>
          										<li><a href="/schedule-timing">Shift & Schedule</a></li>
          										<li><a href="/overtime">Overtime</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-school"></i><span>Performance</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/performance-indicator">Performance Indicator</a></li>
          										<li><a href="/performance-review">Performance Review</a></li>
          										<li><a href="/performance-appraisal">Performance Appraisal</a></li>
          										<li><a href="/goal-tracking">Goal List</a></li>
          										<li><a href="/goal-type">Goal Type</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-edit"></i><span>Training</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/training">Training List</a></li>
          										<li><a href="/trainers">Trainers</a></li>
          										<li><a href="/training-type">Training Type</a></li>
          									</ul>
          								</li>
          								<li>
          									<a href="/promotion">
          										<i className="ti ti-speakerphone"></i><span>Promotion</span>
          									</a>
          								</li>
          								<li>
          									<a href="/resignation">
          										<i className="ti ti-external-link"></i><span>Resignation</span>
          									</a>
          								</li>
          								<li>
          									<a href="/termination">
          										<i className="ti ti-circle-x"></i><span>Termination</span>
          									</a>
          								</li>
          							</ul>
          						</li>
          						<li className="menu-title"><span>RECRUITMENT</span></li>
          						<li>
          							<ul>
          								<li>
          									<a href="/job-grid">
          										<i className="ti ti-timeline"></i><span>Jobs</span>
          									</a>
          								</li>
          								<li>
          									<a href="/candidates-grid">
          										<i className="ti ti-user-shield"></i><span>Candidates</span>
          									</a>
          								</li>
          								<li>
          									<a href="/refferals">
          										<i className="ti ti-ux-circle"></i><span>Referrals</span>
          									</a>
          								</li>
          							</ul>
          						</li>
          						<li className="menu-title"><span>FINANCE & ACCOUNTS</span></li>
          						<li>
          							<ul>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-shopping-cart-dollar"></i><span>Sales</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/estimates">Estimates</a></li>
          										<li><a href="/invoice">Invoices</a></li>
          										<li><a href="/payments">Payments</a></li>
          										<li><a href="/expenses">Expenses</a></li>
          										<li><a href="/provident-fund">Provident Fund</a></li>
          										<li><a href="/taxes">Taxes</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-file-dollar"></i><span>Accounting</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/categories">Categories</a></li>
          										<li><a href="/budgets">Budgets</a></li>
          										<li><a href="/budget-expenses">Budget Expenses</a></li>
          										<li><a href="/budget-revenues">Budget Revenues</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-cash"></i><span>Payroll</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/employee-salary">Employee Salary</a></li>
          										<li><a href="/payslip">Payslip</a></li>
          										<li><a href="/payroll">Payroll Items</a></li>
          									</ul>
          								</li>
          							</ul>
          						</li>						
          						<li className="menu-title"><span>ADMINISTRATION</span></li>
          						<li>
          							<ul>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-cash"></i><span>Assets</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/assets">Assets</a></li>
          										<li><a href="/asset-categories">Asset Categories</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-headset"></i><span>Help & Supports</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/knowledgebase">Knowledge Base</a></li>
          										<li><a href="/activity">Activities</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-user-star"></i><span>User Management</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/users">Users</a></li>
          										<li><a href="/roles-permissions">Roles & Permissions</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-user-star"></i><span>Reports</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/expenses-report">Expense Report</a></li>
          										<li><a href="/invoice-report">Invoice Report</a></li>
          										<li><a href="/payment-report">Payment Report</a></li>
          										<li><a href="/project-report">Project Report</a></li>
          										<li><a href="/task-report">Task Report</a></li>
          										<li><a href="/user-report">User Report</a></li>
          										<li><a href="/employee-report">Employee Report</a></li>
          										<li><a href="/payslip-report">Payslip Report</a></li>
          										<li><a href="/attendance-report">Attendance Report</a></li>
          										<li><a href="/leave-report">Leave Report</a></li>
          										<li><a href="/daily-report">Daily Report</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-settings"></i><span>Settings</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li className="submenu submenu-two">
          											<a href="javascript:void(0);">General Settings<span
          													className="menu-arrow inside-submenu"></span></a>
          											<ul>
          												<li><a href="/profile-settings">Profile</a></li>
          												<li><a href="/security-settings">Security</a></li>
          												<li><a href="/notification-settings">Notifications</a></li>
          												<li><a href="/connected-apps">Connected Apps</a></li>
          											</ul>
          										</li>
          										<li className="submenu submenu-two">
          											<a href="javascript:void(0);">Website Settings<span
          													className="menu-arrow inside-submenu"></span></a>
          											<ul>
          												<li><a href="/bussiness-settings">Business Settings</a></li>
          												<li><a href="/seo-settings">SEO Settings</a></li>
          												<li><a href="/localization-settings">Localization</a></li>
          												<li><a href="/prefixes">Prefixes</a></li>
          												<li><a href="/preferences">Preferences</a></li>
          												<li><a href="/performance-appraisal">Appearance</a></li>
          												<li><a href="/language">Language</a></li>
          												<li><a href="/authentication-settings">Authentication</a></li>
          												<li><a href="/ai-settings">AI Settings</a></li>
          											</ul>
          										</li>
          										<li className="submenu submenu-two">
          											<a href="javascript:void(0);">App Settings<span
          													className="menu-arrow inside-submenu"></span></a>
          											<ul>
          												<li><a href="/salary-settings">Salary Settings</a></li>
          												<li><a href="/approval-settings">Approval Settings</a></li>
          												<li><a href="/invoice-settings">Invoice Settings</a></li>
          												<li><a href="/leave-type">Leave Type</a></li>
          												<li><a href="/custom-fields">Custom Fields</a></li>
          											</ul>
          										</li>
          										<li className="submenu submenu-two">
          											<a href="javascript:void(0);">System Settings<span
          													className="menu-arrow inside-submenu"></span></a>
          											<ul>
          												<li><a href="/email-settings">Email Settings</a></li>
          												<li><a href="/email-template">Email Templates</a></li>
          												<li><a href="/sms-settings">SMS Settings</a></li>
          												<li><a href="/sms-template">SMS Templates</a></li>
          												<li><a href="/otp-settings">OTP</a></li>
          												<li><a href="/gdpr">GDPR Cookies</a></li>
          												<li><a href="/maintenance-mode">Maintenance Mode</a></li>
          											</ul>
          										</li>
          										<li className="submenu submenu-two">
          											<a href="javascript:void(0);">Financial Settings<span
          													className="menu-arrow inside-submenu"></span></a>
          											<ul>
          												<li><a href="/payment-gateways">Payment Gateways</a></li>
          												<li><a href="/tax-rates">Tax Rate</a></li>
          												<li><a href="/currencies">Currencies</a></li>
          											</ul>
          										</li>
          										<li className="submenu submenu-two">
          											<a href="javascript:void(0);">Other Settings<span
          													className="menu-arrow inside-submenu"></span></a>
          											<ul>
          												<li><a href="/custom-css">Custom CSS</a></li>
          												<li><a href="/custom-js">Custom JS</a></li>
          												<li><a href="/cronjob">Cronjob</a></li>
          												<li><a href="/storage-settings">Storage</a></li>
          												<li><a href="/ban-ip-address">Ban IP Address</a></li>
          												<li><a href="/backup">Backup</a></li>
          												<li><a href="/clear-cache">Clear Cache</a></li>
          											</ul>
          										</li>
          									</ul>
          								</li>
          							</ul>
          						</li>
          						<li className="menu-title"><span>CONTENT</span></li>
          						<li>
          							<ul>
          								<li>
          									<a href="/pages">
          										<i className="ti ti-box-multiple"></i><span>Pages</span>
          									</a>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-brand-blogger"></i><span>Blogs</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/blogs">All Blogs</a></li>
          										<li><a href="/blog-categories">Categories</a></li>
          										<li><a href="/blog-comments">Comments</a></li>
          										<li><a href="/blog-tags">Blog Tags</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-map-pin-check"></i><span>Locations</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/countries">Countries</a></li>
          										<li><a href="/states">States</a></li>
          										<li><a href="/cities">Cities</a></li>
          									</ul>
          								</li>
          								<li>
          									<a href="/testimonials">
          										<i className="ti ti-message-2"></i><span>Testimonials</span>
          									</a>
          								</li>
          								<li>
          									<a href="/faq">
          										<i className="ti ti-question-mark"></i><span>FAQ’S</span>
          									</a>
          								</li>
          							</ul>
          						</li>
          						<li className="menu-title"><span>PAGES</span></li>
          						<li>
          							<ul>
          								<li>
          									<a href="/starter">
          										<i className="ti ti-layout-sidebar"></i><span>Starter</span>
          									</a>
          								</li>
          								<li>
          									<a href="/profile">
          										<i className="ti ti-user-circle"></i><span>Profile</span>
          									</a>
          								</li>
          								<li>
          									<a href="/gallery">
          										<i className="ti ti-photo"></i><span>Gallery</span>
          									</a>
          								</li>
          								<li>
          									<a href="/search-result">
          										<i className="ti ti-list-search"></i><span>Search Results</span>
          									</a>
          								</li>
          								<li>
          									<a href="/timeline">
          										<i className="ti ti-timeline"></i><span>Timeline</span>
          									</a>
          								</li>
          								<li>
          									<a href="/pricing">
          										<i className="ti ti-file-dollar"></i><span>Pricing</span>
          									</a>
          								</li>
          								<li>
          									<a href="/coming-soon">
          										<i className="ti ti-progress-bolt"></i><span>Coming Soon</span>
          									</a>
          								</li>
          								<li>
          									<a href="/under-maintenance">
          										<i className="ti ti-alert-octagon"></i><span>Under Maintenance</span>
          									</a>
          								</li>
          								<li>
          									<a href="/under-construction">
          										<i className="ti ti-barrier-block"></i><span>Under Construction</span>
          									</a>
          								</li>
          								<li>
          									<a href="/api-keys">
          										<i className="ti ti-api"></i><span>API Keys</span>
          									</a>
          								</li>
          								<li>
          									<a href="/privacy-policy">
          										<i className="ti ti-file-description"></i><span>Privacy Policy</span>
          									</a>
          								</li>
          								<li>
          									<a href="/terms-condition">
          										<i className="ti ti-file-check"></i><span>Terms & Conditions</span>
          									</a>
          								</li>
          							</ul>
          						</li>
          						<li className="menu-title"><span>AUTHENTICATION</span></li>
          						<li>
          							<ul>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-login"></i><span>Login</span><span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/login">Cover</a></li>
          										<li><a href="/login-2">Illustration</a></li>
          										<li><a href="/login-3">Basic</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-forms"></i><span>Register</span><span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/register">Cover</a></li>
          										<li><a href="/register-2">Illustration</a></li>
          										<li><a href="/register-3">Basic</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-help-triangle"></i><span>Forgot Password</span><span
          											className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/forgot-password">Cover</a></li>
          										<li><a href="/forgot-password-2">Illustration</a></li>
          										<li><a href="/forgot-password-3">Basic</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-restore"></i><span>Reset Password</span><span
          											className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/reset-password">Cover</a></li>
          										<li><a href="/reset-password-2">Illustration</a></li>
          										<li><a href="/reset-password-3">Basic</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-mail-exclamation"></i><span>Email Verification</span><span
          											className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/email-verification">Cover</a></li>
          										<li><a href="/email-verification-2">Illustration</a></li>
          										<li><a href="/email-verification-3">Basic</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-password"></i><span>2 Step Verification</span><span
          											className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/two-step-verification">Cover</a></li>
          										<li><a href="/two-step-verification-2">Illustration</a></li>
          										<li><a href="/two-step-verification-3">Basic</a></li>
          									</ul>
          								</li>
          								<li><a href="/lock-screen"><i className="ti ti-lock-square"></i><span>Lock
          											Screen</span></a></li>
          								<li><a href="/error-404"><i className="ti ti-error-404"></i><span>404 Error</span></a>
          								</li>
          								<li><a href="/error-500"><i className="ti ti-server"></i><span>500 Error</span></a></li>
          							</ul>
          						</li>
          						<li className="menu-title"><span>UI INTERFACE</span></li>
          						<li>
          							<ul>
          								<li className="submenu">
          									<a href="javascript:void(0);" className="subdrop active">
          										<i className="ti ti-hierarchy-2"></i><span>Base UI</span><span
          											className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/ui-alerts">Alerts</a></li>
          										<li><a href="/ui-accordion">Accordion</a></li>
          										<li><a href="/ui-avatar">Avatar</a></li>
          										<li><a href="/ui-badges">Badges</a></li>
          										<li><a href="/ui-borders" >Border</a></li>
          										<li><a href="/ui-buttons"  >Buttons</a></li>
          										<li><a href="/ui-buttons-group" >Button Group</a></li>
          										<li><a href="/ui-breadcrumb" >Breadcrumb</a></li>
          										<li><a href="/ui-cards" className="active">Card</a></li>
          										<li><a href="/ui-carousel">Carousel</a></li>
          										<li><a href="/ui-colors">Colors</a></li>
          										<li><a href="/ui-dropdowns">Dropdowns</a></li>
          										<li><a href="/ui-grid">Grid</a></li>
          										<li><a href="/ui-images">Images</a></li>
          										<li><a href="/ui-lightbox">Lightbox</a></li>
          										<li><a href="/ui-media">Media</a></li>
          										<li><a href="/ui-modals">Modals</a></li>
          										<li><a href="/ui-offcanvas">Offcanvas</a></li>
          										<li><a href="/ui-pagination">Pagination</a></li>
          										<li><a href="/ui-popovers">Popovers</a></li>
          										<li><a href="/ui-progress">Progress</a></li>
          										<li><a href="/ui-placeholders">Placeholders</a></li>
          										<li><a href="/ui-spinner">Spinner</a></li>
          										<li><a href="/ui-sweetalerts">Sweet Alerts</a></li>
          										<li><a href="/ui-nav-tabs">Tabs</a></li>
          										<li><a href="/ui-toasts">Toasts</a></li>
          										<li><a href="/ui-tooltips">Tooltips</a></li>
          										<li><a href="/ui-typography">Typography</a></li>
          										<li><a href="/ui-video">Video</a></li>
          											<li><a href="/ui-sortable">Sortable</a></li>
          											<li><a href="/ui-swiperjs">Swiperjs</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-hierarchy-3"></i><span>Advanced UI</span><span
          											className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/ui-ribbon">Ribbon</a></li>
          										<li><a href="/ui-clipboard">Clipboard</a></li>
          										<li><a href="/ui-drag-drop">Drag & Drop</a></li>
          										<li><a href="/ui-rangeslider">Range Slider</a></li>
          										<li><a href="/ui-rating">Rating</a></li>
          										<li><a href="/ui-text-editor">Text Editor</a></li>
          										<li><a href="/ui-counter">Counter</a></li>
          										<li><a href="/ui-scrollbar">Scrollbar</a></li>
          										<li><a href="/ui-stickynote">Sticky Note</a></li>
          										<li><a href="/ui-timeline">Timeline</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-input-search"></i><span>Forms</span><span
          											className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li className="submenu submenu-two">
          											<a href="javascript:void(0);">Form Elements<span
          													className="menu-arrow inside-submenu"></span></a>
          											<ul>
          												<li><a href="/form-basic-inputs">Basic Inputs</a></li>
          												<li><a href="/form-checkbox-radios">Checkbox & Radios</a></li>
          												<li><a href="/form-input-groups">Input Groups</a></li>
          												<li><a href="/form-grid-gutters">Grid & Gutters</a></li>
          												<li><a href="/form-select">Form Select</a></li>
          												<li><a href="/form-mask">Input Masks</a></li>
          												<li><a href="/form-fileupload">File Uploads</a></li>
          											</ul>
          										</li>
          										<li className="submenu submenu-two">
          											<a href="javascript:void(0);">Layouts<span
          													className="menu-arrow inside-submenu"></span></a>
          											<ul>
          												<li><a href="/form-horizontal">Horizontal Form</a></li>
          												<li><a href="/form-vertical">Vertical Form</a></li>
          												<li><a href="/form-floating-labels">Floating Labels</a></li>
          											</ul>
          										</li>
          										<li><a href="/form-validation">Form Validation</a></li>
          										<li><a href="/form-select2">Select2</a></li>
          										<li><a href="/form-wizard">Form Wizard</a></li>
          										<li><a href="/form-pickers">Form Picker</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-table-plus"></i><span>Tables</span><span
          											className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/tables-basic">Basic Tables </a></li>
          										<li><a href="/data-tables">Data Table </a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);" ><i className="ti ti-chart-line"></i>
          										<span>Charts</span><span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/chart-apex">Apex Charts</a></li>
          										<li><a href="/chart-c3">Chart C3</a></li>
          										<li><a href="/chart-js">Chart Js</a></li>
          										<li><a href="/chart-morris">Morris Charts</a></li>
          										<li><a href="/chart-flot">Flot Charts</a></li>
          										<li><a href="/chart-peity">Peity Charts</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);"><i className="ti ti-icons"></i>
          										<span>Icons</span><span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/icon-fontawesome">Fontawesome Icons</a></li>
          												<li><a href="/icon-tabler">Tabler Icons</a></li>
          												<li><a href="/icon-bootstrap">Bootstrap Icons</a></li>
          												<li><a href="/icon-remix">Remix Icons</a></li>
          										<li><a href="/icon-feather">Feather Icons</a></li>
          										<li><a href="/icon-ionic">Ionic Icons</a></li>
          										<li><a href="/icon-material">Material Icons</a></li>
          										<li><a href="/icon-pe7">Pe7 Icons</a></li>
          										<li><a href="/icon-simpleline">Simpleline Icons</a></li>
          										<li><a href="/icon-themify">Themify Icons</a></li>
          										<li><a href="/icon-weather">Weather Icons</a></li>
          										<li><a href="/icon-typicon">Typicon Icons</a></li>
          										<li><a href="/icon-flag">Flag Icons</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-table-plus"></i>
          										<span>Maps</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li>
          											<a href="/maps-vector">Vector</a>
          										</li>
          										<li>
          											<a href="/maps-leaflet">Leaflet</a>
          										</li>
          									</ul>
          								</li>
          							</ul>
          						</li>
          						<li className="menu-title"><span>Extras</span></li>
          						<li>
          							<ul>
          								<li>
          									<a href="javascript:void(0);"><i
          											className="ti ti-file-text"></i><span>Documentation</span></a>
          								</li>
          								<li>
          									<a href="/https://smarthr.co.in/demo/documentation/changelog">
          										<i className="ti ti-exchange"></i><span>Changelog</span>
          										<span className="text-white text-xs badge bg-pink badge-xs ms-s">v4.1.1</span>
          									</a>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);"><i className="ti ti-menu-2"></i><span>Multi
          											Level</span><span className="menu-arrow"></span></a>
          									<ul>
          										<li><a href="javascript:void(0);">Multilevel 1</a></li>
          										<li className="submenu submenu-two">
          											<a href="javascript:void(0);">Multilevel 2<span
          													className="menu-arrow inside-submenu"></span></a>
          											<ul>
          												<li><a href="javascript:void(0);">Multilevel 2.1</a></li>
          												<li className="submenu submenu-two submenu-three">
          													<a href="javascript:void(0);">Multilevel 2.2<span
          															className="menu-arrow inside-submenu inside-submenu-two"></span></a>
          													<ul>
          														<li><a href="javascript:void(0);">Multilevel 2.2.1</a></li>
          														<li><a href="javascript:void(0);">Multilevel 2.2.2</a></li>
          													</ul>
          												</li>
          											</ul>
          										</li>
          										<li><a href="javascript:void(0);">Multilevel 3</a></li>
          									</ul>
          								</li>
          							</ul>
          						</li>
          					</ul>
          				</div>
          			</div>
          		</div>
          		
          
          		
          		<div className="sidebar sidebar-horizontal" id="horizontal-menu">
          			<div className="sidebar-menu">
          				<div className="main-menu">
          					<ul className="nav-menu">
          						<li className="menu-title">
          							<span>Main</span>
          						</li>
          						<li className="submenu">
          							<a href="#" >
          								<i className="ti ti-smart-home"></i><span>Dashboard</span>
          								<span className="menu-arrow"></span>
          							</a>
          							<ul>
          								<li><a href="/dashboard" >Admin Dashboard</a></li>
          								<li><a href="/employee-dashboard">Employee Dashboard</a></li>
          								<li><a href="/deals-dashboard">Deals Dashboard</a></li>
          								<li><a href="/leads-dashboard">Leads Dashboard</a></li>
          							</ul>
          						</li>
          						<li className="submenu">
          							<a href="#">
          								<i className="ti ti-user-star"></i><span>Super Admin</span>
          								<span className="menu-arrow"></span>
          							</a>
          							<ul>
          								<li><a href="/dashboard">Dashboard</a></li>
          								<li><a href="/companies">Companies</a></li>
          								<li><a href="/subscription">Subscriptions</a></li>
          								<li><a href="/packages">Packages</a></li>
          								<li><a href="/domain">Domain</a></li>
          								<li><a href="/purchase-transaction">Purchase Transaction</a></li>
          							</ul>
          						</li>
          						<li className="submenu">
          							<a href="#">
          								<i className="ti ti-layout-grid-add"></i><span>Applications</span>
          								<span className="menu-arrow"></span>
          							</a>
          							<ul>
          								<li><a href="/chat">Chat</a></li>
          								<li className="submenu submenu-two">
          									<a href="/call">Calls<span
          											className="menu-arrow inside-submenu"></span></a>
          									<ul>
          										<li><a href="/voice-call">Voice Call</a></li>
          										<li><a href="/video-call">Video Call</a></li>
          										<li><a href="/outgoing-call">Outgoing Call</a></li>
          										<li><a href="/incoming-call">Incoming Call</a></li>
          										<li><a href="/call-history">Call History</a></li>
          									</ul>
          								</li>
          								<li><a href="/calendar">Calendar</a></li>
          								<li><a href="/email">Email</a></li>
          								<li><a href="/todo">To Do</a></li>
          								<li><a href="/notes">Notes</a></li>
          								<li><a href="/file-manager">File Manager</a></li>
          								<li><a href="/kanban-view">Kanban</a></li>
          								<li><a href="/invoices">Invoices</a></li>
          							</ul>
          						</li>
          						<li className="submenu">
          							<a href="#">
          								<i className="ti ti-layout-board-split"></i><span>Layouts</span>
          								<span className="menu-arrow"></span>
          							</a>
          							<ul>
          								<li>
          									<a href="/layout-horizontal">
          										<span>Horizontal</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-detached">
          										<span>Detached</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-modern">
          										<span>Modern</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-two-column">
          										<span>Two Column </span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-hovered">
          										<span>Hovered</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-box">
          										<span>Boxed</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-horizontal-single">
          										<span>Horizontal Single</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-horizontal-overlay">
          										<span>Horizontal Overlay</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-horizontal-box">
          										<span>Horizontal Box</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-horizontal-sidemenu">
          										<span>Menu Aside</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-vertical-transparent">
          										<span>Transparent</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-without-header">
          										<span>Without Header</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-rtl">
          										<span>RTL</span>
          									</a>
          								</li>
          								<li>
          									<a href="/layout-dark">
          										<span>Dark</span>
          									</a>
          								</li>
          							</ul>
          						</li>
          						<li className="submenu">
          							<a href="#">
          								<i className="ti ti-user-star"></i><span>Projects</span>
          								<span className="menu-arrow"></span>
          							</a>
          							<ul>
          								<li>
          									<a href="/clients-grid"><span>Clients</span>
          									</a>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);"><span>Projects</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/projects-grid">Projects</a></li>
          										<li><a href="/tasks">Tasks</a></li>
          										<li><a href="/task-board">Task Board</a></li>
          									</ul>
          								</li>		
          								<li className="submenu">
          									<a href="/call">Crm<span className="menu-arrow"></span></a>
          									<ul>
          										<li><a href="/contacts-grid"><span>Contacts</span></a></li>
          										<li><a href="/companies-grid"><span>Companies</span></a></li>
          										<li><a href="/deals-grid"><span>Deals</span></a></li>
          										<li><a href="/leads-grid"><span>Leads</span></a></li>
          										<li><a href="/pipeline"><span>Pipeline</span></a></li>
          										<li><a href="/analytics"><span>Analytics</span></a></li>
          										<li><a href="/activity"><span>Activities</span></a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);"><span>Employees</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/employees">Employee Lists</a></li>
          										<li><a href="/employees-grid">Employee Grid</a></li>
          										<li><a href="/employee-details">Employee Details</a></li>
          										<li><a href="/departments">Departments</a></li>
          										<li><a href="/designations">Designations</a></li>
          										<li><a href="/policy">Policies</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);"><span>Tickets</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/tickets-grid">Tickets</a></li>
          										<li><a href="/ticket-details">Ticket Details</a></li>
          									</ul>
          								</li>
          								<li><a href="/holidays"><span>Holidays</span></a></li>
          								<li className="submenu">
          									<a href="javascript:void(0);"><span>Attendance</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li className="submenu">
          											<a href="javascript:void(0);">Leaves<span
          													className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/leaves">Leaves (Admin)</a></li>
          												<li><a href="/leaves-employee">Leave (Employee)</a></li>
          												<li><a href="/leave-settings">Leave Settings</a></li>												
          											</ul>												
          										</li>
          										<li><a href="/attendance-admin">Attendance (Admin)</a></li>
          										<li><a href="/attendance-employee">Attendance (Employee)</a></li>
          										<li><a href="/timesheets">Timesheets</a></li>
          										<li><a href="/schedule-timing">Shift & Schedule</a></li>
          										<li><a href="/overtime">Overtime</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);"><span>Performance</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/performance-indicator">Performance Indicator</a></li>
          										<li><a href="/performance-review">Performance Review</a></li>
          										<li><a href="/performance-appraisal">Performance Appraisal</a></li>
          										<li><a href="/goal-tracking">Goal List</a></li>
          										<li><a href="/goal-type">Goal Type</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);"><span>Training</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/training">Training List</a></li>
          										<li><a href="/trainers">Trainers</a></li>
          										<li><a href="/training-type">Training Type</a></li>
          									</ul>
          								</li>
          								<li><a href="/promotion"><span>Promotion</span></a></li>
          								<li><a href="/resignation"><span>Resignation</span></a></li>
          								<li><a href="/termination"><span>Termination</span></a></li>														
          							</ul>
          						</li>
          						<li className="submenu">
          							<a href="#">
          								<i className="ti ti-user-star"></i><span>Administration</span>
          								<span className="menu-arrow"></span>
          							</a>
          							<ul>
          								<li className="submenu">
          									<a href="javascript:void(0);"><span>Sales</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/estimates">Estimates</a></li>
          										<li><a href="/invoice">Invoices</a></li>
          										<li><a href="/payments">Payments</a></li>
          										<li><a href="/expenses">Expenses</a></li>
          										<li><a href="/provident-fund">Provident Fund</a></li>
          										<li><a href="/taxes">Taxes</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);"><span>Accounting</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/categories">Categories</a></li>
          										<li><a href="/budgets">Budgets</a></li>
          										<li><a href="/budget-expenses">Budget Expenses</a></li>
          										<li><a href="/budget-revenues">Budget Revenues</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);"><span>Payroll</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/employee-salary">Employee Salary</a></li>
          										<li><a href="/payslip">Payslip</a></li>
          										<li><a href="/payroll">Payroll Items</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);"><span>Assets</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/assets">Assets</a></li>
          										<li><a href="/asset-categories">Asset Categories</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);"><span>Help & Supports</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/knowledgebase">Knowledge Base</a></li>
          										<li><a href="/activity">Activities</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);"><span>User Management</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/users">Users</a></li>
          										<li><a href="/roles-permissions">Roles & Permissions</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);"><span>Reports</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/expenses-report">Expense Report</a></li>
          										<li><a href="/invoice-report">Invoice Report</a></li>
          										<li><a href="/payment-report">Payment Report</a></li>
          										<li><a href="/project-report">Project Report</a></li>
          										<li><a href="/task-report">Task Report</a></li>
          										<li><a href="/user-report">User Report</a></li>
          										<li><a href="/employee-report">Employee Report</a></li>
          										<li><a href="/payslip-report">Payslip Report</a></li>
          										<li><a href="/attendance-report">Attendance Report</a></li>
          										<li><a href="/leave-report">Leave Report</a></li>
          										<li><a href="/daily-report">Daily Report</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);"><span>Settings</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li className="submenu">
          											<a href="javascript:void(0);">General Settings<span
          													className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/profile-settings">Profile</a></li>
          												<li><a href="/security-settings">Security</a></li>
          												<li><a href="/notification-settings">Notifications</a></li>
          												<li><a href="/connected-apps">Connected Apps</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">Website Settings<span
          													className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/bussiness-settings">Business Settings</a></li>
          												<li><a href="/seo-settings">SEO Settings</a></li>
          												<li><a href="/localization-settings">Localization</a></li>
          												<li><a href="/prefixes">Prefixes</a></li>
          												<li><a href="/preferences">Preferences</a></li>
          												<li><a href="/performance-appraisal">Appearance</a></li>
          												<li><a href="/language">Language</a></li>
          												<li><a href="/authentication-settings">Authentication</a></li>
          												<li><a href="/ai-settings">AI Settings</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">App Settings<span
          													className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/salary-settings">Salary Settings</a></li>
          												<li><a href="/approval-settings">Approval Settings</a></li>
          												<li><a href="/invoice-settings">Invoice Settings</a></li>
          												<li><a href="/leave-type">Leave Type</a></li>
          												<li><a href="/custom-fields">Custom Fields</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">System Settings<span
          													className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/email-settings">Email Settings</a></li>
          												<li><a href="/email-template">Email Templates</a></li>
          												<li><a href="/sms-settings">SMS Settings</a></li>
          												<li><a href="/sms-template">SMS Templates</a></li>
          												<li><a href="/otp-settings">OTP</a></li>
          												<li><a href="/gdpr">GDPR Cookies</a></li>
          												<li><a href="/maintenance-mode">Maintenance Mode</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">Financial Settings<span
          													className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/payment-gateways">Payment Gateways</a></li>
          												<li><a href="/tax-rates">Tax Rate</a></li>
          												<li><a href="/currencies">Currencies</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">Other Settings<span
          													className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/custom-css">Custom CSS</a></li>
          												<li><a href="/custom-js">Custom JS</a></li>
          												<li><a href="/cronjob">Cronjob</a></li>
          												<li><a href="/storage-settings">Storage</a></li>
          												<li><a href="/ban-ip-address">Ban IP Address</a></li>
          												<li><a href="/backup">Backup</a></li>
          												<li><a href="/clear-cache">Clear Cache</a></li>
          											</ul>
          										</li>
          									</ul>
          								</li>
          							</ul>
          						</li>
          						<li className="submenu">
          							<a href="#" className="active subdrop">
          								<i className="ti ti-page-break"></i><span>Pages</span>
          								<span className="menu-arrow"></span>
          							</a>
          							<ul>
          								<li><a href="/starter"><span>Starter</span></a></li>
          								<li><a href="/profile"><span>Profile</span></a></li>
          								<li><a href="/gallery"><span>Gallery</span></a></li>
          								<li><a href="/search-result"><span>Search Results</span></a></li>
          								<li><a href="/timeline"><span>Timeline</span></a></li>
          								<li><a href="/pricing"><span>Pricing</span></a></li>
          								<li><a href="/coming-soon"><span>Coming Soon</span></a></li>
          								<li><a href="/under-maintenance"><span>Under Maintenance</span></a></li>
          								<li><a href="/under-construction"><span>Under Construction</span></a></li>
          								<li><a href="/api-keys"><span>API Keys</span></a></li>
          								<li><a href="/privacy-policy"><span>Privacy Policy</span></a></li>
          								<li><a href="/terms-condition"><span>Terms & Conditions</span></a></li>
          								<li className="submenu">
          									<a href="#"><span>Content</span> <span className="menu-arrow"></span></a>
          									<ul>
          										<li><a href="/pages">Pages</a></li>
          										<li className="submenu">
          											<a href="javascript:void(0);">Blogs<span className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/blogs">All Blogs</a></li>
          												<li><a href="/blog-categories">Categories</a></li>
          												<li><a href="/blog-comments">Comments</a></li>
          												<li><a href="/blog-tags">Tags</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">Locations<span className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/countries">Countries</a></li>
          												<li><a href="/states">States</a></li>
          												<li><a href="/cities">Cities</a></li>
          											</ul>
          										</li>
          										<li><a href="/testimonials">Testimonials</a></li>
          										<li><a href="/faq">FAQ’S</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="#">
          										<span>Authentication</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li className="submenu">
          											<a href="javascript:void(0);" className="">Login<span className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/login">Cover</a></li>
          												<li><a href="/login-2">Illustration</a></li>
          												<li><a href="/login-3">Basic</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);" className="">Register<span className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/register">Cover</a></li>
          												<li><a href="/register-2">Illustration</a></li>
          												<li><a href="/register-3">Basic</a></li>
          											</ul>
          										</li>
          										<li className="submenu"><a href="javascript:void(0);">Forgot Password<span className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/forgot-password">Cover</a></li>
          												<li><a href="/forgot-password-2">Illustration</a></li>
          												<li><a href="/forgot-password-3">Basic</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">Reset Password<span className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/reset-password">Cover</a></li>
          												<li><a href="/reset-password-2">Illustration</a></li>
          												<li><a href="/reset-password-3">Basic</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">Email Verification<span className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/email-verification">Cover</a></li>
          												<li><a href="/email-verification-2">Illustration</a></li>
          												<li><a href="/email-verification-3">Basic</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">2 Step Verification<span className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/two-step-verification">Cover</a></li>
          												<li><a href="/two-step-verification-2">Illustration</a></li>
          												<li><a href="/two-step-verification-3">Basic</a></li>
          											</ul>
          										</li>
          										<li><a href="/lock-screen">Lock Screen</a></li>
          										<li><a href="/error-404">404 Error</a></li>
          										<li><a href="/error-500">500 Error</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="#" className="subdrop active">
          										<span>UI Interface</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li className="submenu">
          											<a href="javascript:void(0);" className="subdrop active">Base UI<span className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/ui-alerts">Alerts</a></li>
          												<li><a href="/ui-accordion" >Accordion</a></li>
          												<li><a href="/ui-avatar">Avatar</a></li>
          												<li><a href="/ui-badges">Badges</a></li>
          												<li><a href="/ui-borders">Border</a></li>
          												<li><a href="/ui-buttons"  >Buttons</a></li>
          												<li><a href="/ui-buttons-group" >Button Group</a></li>
          												<li><a href="/ui-breadcrumb" >Breadcrumb</a></li>
          												<li><a href="/ui-cards" className="active">Card</a></li>
          												<li><a href="/ui-carousel">Carousel</a></li>
          												<li><a href="/ui-colors">Colors</a></li>
          												<li><a href="/ui-dropdowns">Dropdowns</a></li>
          												<li><a href="/ui-grid">Grid</a></li>
          												<li><a href="/ui-images">Images</a></li>
          												<li><a href="/ui-lightbox">Lightbox</a></li>
          												<li><a href="/ui-media">Media</a></li>
          												<li><a href="/ui-modals">Modals</a></li>
          												<li><a href="/ui-offcanvas">Offcanvas</a></li>
          												<li><a href="/ui-pagination">Pagination</a></li>
          												<li><a href="/ui-popovers">Popovers</a></li>
          												<li><a href="/ui-progress">Progress</a></li>
          												<li><a href="/ui-placeholders">Placeholders</a></li>
          												<li><a href="/ui-spinner">Spinner</a></li>
          												<li><a href="/ui-sweetalerts">Sweet Alerts</a></li>
          												<li><a href="/ui-nav-tabs">Tabs</a></li>
          												<li><a href="/ui-toasts">Toasts</a></li>
          												<li><a href="/ui-tooltips">Tooltips</a></li>
          												<li><a href="/ui-typography">Typography</a></li>
          												<li><a href="/ui-video">Video</a></li>
          											<li><a href="/ui-sortable">Sortable</a></li>
          											<li><a href="/ui-swiperjs">Swiperjs</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);"> Advanced UI<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/ui-ribbon">Ribbon</a></li>
          												<li><a href="/ui-clipboard">Clipboard</a></li>
          												<li><a href="/ui-drag-drop">Drag & Drop</a></li>
          												<li><a href="/ui-rangeslider">Range Slider</a></li>
          												<li><a href="/ui-rating">Rating</a></li>
          												<li><a href="/ui-text-editor">Text Editor</a></li>
          												<li><a href="/ui-counter">Counter</a></li>
          												<li><a href="/ui-scrollbar">Scrollbar</a></li>
          												<li><a href="/ui-stickynote">Sticky Note</a></li>
          												<li><a href="/ui-timeline">Timeline</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">Forms<span className="menu-arrow"></span> </a>
          											<ul>
          												<li className="submenu submenu-two">
          													<a href="javascript:void(0);">Form Elements<span className="menu-arrow inside-submenu"></span></a>
          													<ul>
          														<li><a href="/form-basic-inputs">Basic Inputs</a></li>
          														<li><a href="/form-checkbox-radios">Checkbox & Radios</a>
          														</li>
          														<li><a href="/form-input-groups">Input Groups</a></li>
          														<li><a href="/form-grid-gutters">Grid & Gutters</a></li>
          														<li><a href="/form-select">Form Select</a></li>
          														<li><a href="/form-mask">Input Masks</a></li>
          														<li><a href="/form-fileupload">File Uploads</a></li>
          													</ul>
          												</li>
          												<li className="submenu submenu-two">
          													<a href="javascript:void(0);">Layouts<span
          															className="menu-arrow inside-submenu"></span></a>
          													<ul>
          														<li><a href="/form-horizontal">Horizontal Form</a></li>
          														<li><a href="/form-vertical">Vertical Form</a></li>
          														<li><a href="/form-floating-labels">Floating Labels</a></li>
          													</ul>
          												</li>
          												<li><a href="/form-validation">Form Validation</a></li>
          												<li><a href="/form-select2">Select2</a></li>
          												<li><a href="/form-wizard">Form Wizard</a></li>
          										<li><a href="/form-pickers">Form Picker</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">Tables<span className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/tables-basic">Basic Tables </a></li>
          												<li><a href="/data-tables">Data Table </a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);" >Charts<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/chart-apex">Apex Charts</a></li>
          												<li><a href="/chart-c3">Chart C3</a></li>
          												<li><a href="/chart-js">Chart Js</a></li>
          												<li><a href="/chart-morris">Morris Charts</a></li>
          												<li><a href="/chart-flot">Flot Charts</a></li>
          												<li><a href="/chart-peity">Peity Charts</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">Icons<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/icon-fontawesome">Fontawesome Icons</a></li>
          												<li><a href="/icon-tabler">Tabler Icons</a></li>
          												<li><a href="/icon-bootstrap">Bootstrap Icons</a></li>
          												<li><a href="/icon-remix">Remix Icons</a></li>
          												<li><a href="/icon-feather">Feather Icons</a></li>
          												<li><a href="/icon-ionic">Ionic Icons</a></li>
          												<li><a href="/icon-material">Material Icons</a></li>
          												<li><a href="/icon-pe7">Pe7 Icons</a></li>
          												<li><a href="/icon-simpleline">Simpleline Icons</a></li>
          												<li><a href="/icon-themify">Themify Icons</a></li>
          												<li><a href="/icon-weather">Weather Icons</a></li>
          												<li><a href="/icon-typicon">Typicon Icons</a></li>
          												<li><a href="/icon-flag">Flag Icons</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">
          												<span>Maps</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li>
          													<a href="/maps-vector">Vector</a>
          												</li>
          												<li>
          													<a href="/maps-leaflet">Leaflet</a>
          												</li>
          											</ul>
          										</li>
          									</ul>
          								</li>
          								<li><a href="#">Documentation</a></li>
          								<li><a href="#">Change Log</a></li>
          								<li className="submenu">
          									<a href="javascript:void(0);"><span>Multi Level</span><span className="menu-arrow"></span></a>
          									<ul>
          										<li><a href="javascript:void(0);">Multilevel 1</a></li>
          										<li className="submenu submenu-two">
          											<a href="javascript:void(0);">Multilevel 2<span
          													className="menu-arrow inside-submenu"></span></a>
          											<ul>
          												<li><a href="javascript:void(0);">Multilevel 2.1</a></li>
          												<li className="submenu submenu-two submenu-three">
          													<a href="javascript:void(0);">Multilevel 2.2<span
          															className="menu-arrow inside-submenu inside-submenu-two"></span></a>
          													<ul>
          														<li><a href="javascript:void(0);">Multilevel 2.2.1</a></li>
          														<li><a href="javascript:void(0);">Multilevel 2.2.2</a></li>
          													</ul>
          												</li>
          											</ul>
          										</li>
          										<li><a href="javascript:void(0);">Multilevel 3</a></li>
          									</ul>
          								</li>
          							</ul>
          						</li>
          					</ul>
          					<div className="hidden xl:flex items-center hidden">
          						<a href="#" className="me-3 avatar avatar-sm">
          							<img src="/assets/img/profiles/avatar-07.jpg" alt="profile" className="rounded-full" />
          						</a>
          						<a href="#" className="rounded-full btn btn-icon btn-sm mode-toggle">
          							<i className="ti ti-sun"></i>
          						</a>
          					</div>
          				</div>
          			</div>
          		</div>
          		
          
          		
          		<div className="two-col-sidebar" id="two-col-sidebar">
          			<div className="sidebar sidebar-twocol">
          				<div className="twocol-mini">
          					<a href="/dashboard" className="logo-small">
          						<img src="/assets/img/logo-small.svg" alt="Logo" />
          					</a>
          					<div className="sidebar-left slimscroll">
          						<div className="flex-col items-center nav nav-pills" id="sidebar-tabs" role="tablist"
          							aria-orientation="vertical">
          							<a href="#" className="nav-link" title="Dashboard" data-bs-toggle="tab" data-bs-target="#dashboard">
          								<i className="ti ti-smart-home"></i>
          							</a>
          							<a href="#" className="nav-link" title="Apps" data-bs-toggle="tab" data-bs-target="#application">
          								<i className="ti ti-layout-grid-add"></i>
          							</a>
          							<a href="#" className="nav-link" title="Super Admin" data-bs-toggle="tab" data-bs-target="#super-admin">
          								<i className="ti ti-user-star"></i>
          							</a>
          							<a href="#" className="nav-link" title="Layout" data-bs-toggle="tab" data-bs-target="#layout">
          								<i className="ti ti-layout-board-split"></i>
          							</a>
          							<a href="#" className="nav-link" title="Projects" data-bs-toggle="tab" data-bs-target="#projects">
          								<i className="ti ti-users-group"></i>
          							</a>
          							<a href="#" className="nav-link" title="Crm" data-bs-toggle="tab" data-bs-target="#crm">
          								<i className="ti ti-user-shield"></i>
          							</a>
          							<a href="#" className="nav-link" title="Hrm" data-bs-toggle="tab" data-bs-target="#hrm">
          								<i className="ti ti-user"></i>
          							</a>
          							<a href="#" className="nav-link" title="Finance" data-bs-toggle="tab" data-bs-target="#finance">
          								<i className="ti ti-shopping-cart-dollar"></i>
          							</a>
          							<a href="#" className="nav-link" title="Administration" data-bs-toggle="tab" data-bs-target="#administration">
          								<i className="ti ti-cash"></i>
          							</a>
          							<a href="#" className="nav-link" title="Content" data-bs-toggle="tab" data-bs-target="#content">
          								<i className="ti ti-license"></i>
          							</a>
          							<a href="#" className="nav-link" title="Pages" data-bs-toggle="tab" data-bs-target="#pages">
          								<i className="ti ti-page-break"></i>
          							</a>
          							<a href="#" className="nav-link" title="Authentication" data-bs-toggle="tab"
          								data-bs-target="#authentication">
          								<i className="ti ti-lock-check"></i>
          							</a>
          							<a href="#" className="nav-link active" title="UI Elements" data-bs-toggle="tab"
          								data-bs-target="#ui-elements">
          								<i className="ti ti-ux-circle"></i>
          							</a>
          							<a href="#" className="nav-link" title="Extras" data-bs-toggle="tab" data-bs-target="#extras">
          								<i className="ti ti-vector-triangle"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				<div className="sidebar-right">
          					<div className="mb-4 sidebar-logo">
          						<a href="/dashboard" className="logo logo-normal">
          							<img src="/assets/img/logo.svg" alt="Logo" />
          						</a>
          						<a href="/dashboard" className="dark-logo">
          							<img src="/assets/img/logo-white.svg" alt="Logo" />
          						</a>
          					</div>
          					<div className="sidebar-scroll">
          						<h6 className="mb-3">Welcome to SmartHR</h6>
          						<div className="text-center rounded p-3 mb-4 bg-gray-100">
          							<div className="mb-3 avatar avatar-lg online">
          								<img src="/assets/img/profiles/avatar-02.jpg" alt="Img" className="rounded-full img-fluid" />
          							</div>
          							<h6 className="mb-1 text-xs font-normal">Adrian Herman</h6>
          							<p className="text-xs">System Admin</p>
          						</div>
          						<div className="tab-content" id="v-pills-tabContent">
          							<div className="tab-pane fade" id="dashboard">
          								<ul>
          									<li className="menu-title"><span>MAIN MENU</span></li>
          									<li><a href="/dashboard" >Admin Dashboard</a></li>
          									<li><a href="/employee-dashboard">Employee Dashboard</a></li>
          									<li><a href="/deals-dashboard">Deals Dashboard</a></li>
          									<li><a href="/leads-dashboard">Leads Dashboard</a></li>
          								</ul>
          							</div>
          							<div className="tab-pane fade" id="application">
          								<ul>
          									<li className="menu-title"><span>APPLICATION</span></li>
          									<li><a href="/voice-call">Voice Call</a></li>
          									<li><a href="/video-call">Video Call</a></li>
          									<li><a href="/outgoing-call">Outgoing Call</a></li>
          									<li><a href="/incoming-call">Incoming Call</a></li>
          									<li><a href="/call-history">Call History</a></li>
          									<li><a href="/calendar">Calendar</a></li>
          									<li><a href="/email">Email</a></li>
          									<li><a href="/todo">To Do</a></li>
          									<li><a href="/notes">Notes</a></li>
          									<li><a href="/file-manager">File Manager</a></li>
          									<li><a href="/kanban-view">Kanban</a></li>
          									<li><a href="/invoices">Invoices</a></li>
          								</ul>
          							</div>
          							<div className="tab-pane fade" id="super-admin">
          								<ul>
          									<li className="menu-title"><span>SUPER ADMIN</span></li>
          									<li><a href="/dashboard">Dashboard</a></li>
          									<li><a href="/companies">Companies</a></li>
          									<li><a href="/subscription">Subscriptions</a></li>
          									<li><a href="/packages">Packages</a></li>
          									<li><a href="/domain">Domain</a></li>
          									<li><a href="/purchase-transaction">Purchase Transaction</a></li>
          								</ul>
          							</div>
          							<div className="tab-pane fade" id="layout">
          								<ul>
          									<li className="menu-title"><span>LAYOUT</span></li>
          									<li><a href="/layout-horizontal"><span>Horizontal</span></a></li>
          									<li><a href="/layout-detached"><span>Detached</span></a></li>
          									<li><a href="/layout-modern"><span>Modern</span></a></li>
          									<li><a href="/layout-two-column"><span>Two Column </span></a></li>
          									<li><a href="/layout-hovered"><span>Hovered</span></a></li>
          									<li><a href="/layout-box"><span>Boxed</span></a></li>
          									<li><a href="/layout-horizontal-single"><span>Horizontal Single</span></a></li>
          									<li><a href="/layout-horizontal-overlay"><span>Horizontal Overlay</span></a></li>
          									<li><a href="/layout-horizontal-box"><span>Horizontal Box</span></a></li>
          									<li><a href="/layout-horizontal-sidemenu"><span>Menu Aside</span></a></li>
          									<li><a href="/layout-vertical-transparent"><span>Transparent</span></a></li>
          									<li><a href="/layout-without-header"><span>Without Header</span></a></li>
          									<li><a href="/layout-rtl"><span>RTL</span></a></li>
          									<li><a href="/layout-dark"><span>Dark</span></a></li>
          								</ul>
          							</div>
          							<div className="tab-pane fade" id="projects">
          								<ul>
          									<li className="menu-title"><span>PROJECTS</span></li>
          									<li><a href="/clients-grid">Clients</a></li>
          									<li className="submenu">
          										<a href="javascript:void(0);"><span>Projects</span>
          											<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/projects-grid">Projects</a></li>
          											<li><a href="/tasks">Tasks</a></li>
          											<li><a href="/task-board">Task Board</a></li>
          										</ul>
          									</li>	
          								</ul>
          							</div>
          							<div className="tab-pane fade" id="crm">
          								<ul>
          									<li className="menu-title"><span>CRM</span></li>
          									<li><a href="/contacts-grid"><span>Contacts</span></a></li>
          									<li><a href="/companies-grid"><span>Companies</span></a></li>
          									<li><a href="/deals-grid"><span>Deals</span></a></li>
          									<li><a href="/leads-grid"><span>Leads</span></a></li>
          									<li><a href="/pipeline"><span>Pipeline</span></a></li>
          									<li><a href="/analytics"><span>Analytics</span></a></li>
          									<li><a href="/activity"><span>Activities</span></a></li>
          								</ul>
          							</div>
          							<div className="tab-pane fade" id="hrm">
          								<ul>
          									<li className="menu-title"><span>HRM</span></li>
          									<li className="submenu">
          										<a href="javascript:void(0);"><span>Employees</span>
          											<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/employees">Employee Lists</a></li>
          											<li><a href="/employees-grid">Employee Grid</a></li>
          											<li><a href="/employee-details">Employee Details</a></li>
          											<li><a href="/departments">Departments</a></li>
          											<li><a href="/designations">Designations</a></li>
          											<li><a href="/policy">Policies</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);"><span>Tickets</span>
          											<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/tickets-grid">Tickets</a></li>
          											<li><a href="/ticket-details">Ticket Details</a></li>
          										</ul>
          									</li>
          									<li><a href="/holidays"><span>Holidays</span></a></li>
          									<li className="submenu">
          										<a href="javascript:void(0);"><span>Attendance</span>
          											<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li className="submenu submenu-two">
          												<a href="javascript:void(0);">Leaves<span
          														className="menu-arrow inside-submenu"></span></a>
          												<ul>
          													<li><a href="/leaves">Leaves (Admin)</a></li>
          													<li><a href="/leaves-employee">Leave (Employee)</a></li>
          													<li><a href="/leave-settings">Leave Settings</a></li>												
          												</ul>												
          											</li>
          											<li><a href="/attendance-admin">Attendance (Admin)</a></li>
          											<li><a href="/attendance-employee">Attendance (Employee)</a></li>
          											<li><a href="/timesheets">Timesheets</a></li>
          											<li><a href="/schedule-timing">Shift & Schedule</a></li>
          											<li><a href="/overtime">Overtime</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);"><span>Performance</span>
          											<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/performance-indicator">Performance Indicator</a></li>
          											<li><a href="/performance-review">Performance Review</a></li>
          											<li><a href="/performance-appraisal">Performance Appraisal</a></li>
          											<li><a href="/goal-tracking">Goal List</a></li>
          											<li><a href="/goal-type">Goal Type</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);"><span>Training</span>
          											<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/training">Training List</a></li>
          											<li><a href="/trainers">Trainers</a></li>
          											<li><a href="/training-type">Training Type</a></li>
          										</ul>
          									</li>
          									<li><a href="/promotion"><span>Promotion</span></a></li>
          									<li><a href="/resignation"><span>Resignation</span></a></li>
          									<li><a href="/termination"><span>Termination</span></a></li>
          								</ul>
          							</div>
          							<div className="tab-pane fade" id="finance">
          								<ul>
          									<li className="menu-title"><span>FINANCE & ACCOUNTS</span></li>
          									<li className="submenu">
          										<a href="javascript:void(0);"><span>Sales</span>
          											<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/estimates">Estimates</a></li>
          											<li><a href="/invoices">Invoices</a></li>
          											<li><a href="/payments">Payments</a></li>
          											<li><a href="/expenses">Expenses</a></li>
          											<li><a href="/provident-fund">Provident Fund</a></li>
          											<li><a href="/taxes">Taxes</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);"><span>Accounting</span>
          											<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/categories">Categories</a></li>
          											<li><a href="/budgets">Budgets</a></li>
          											<li><a href="/budget-expenses">Budget Expenses</a></li>
          											<li><a href="/budget-revenues">Budget Revenues</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);"><span>Payroll</span>
          											<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/employee-salary">Employee Salary</a></li>
          											<li><a href="/payslip">Payslip</a></li>
          											<li><a href="/payroll">Payroll Items</a></li>
          										</ul>
          									</li>									
          								</ul>
          							</div>
          							<div className="tab-pane fade" id="administration">
          								<ul>
          									<li className="menu-title"><span>ADMINISTRATION</span></li>
          									<li className="submenu">
          										<a href="javascript:void(0);"><span>Assets</span>
          											<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/assets">Assets</a></li>
          											<li><a href="/asset-categories">Asset Categories</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);"><span>Help & Supports</span>
          											<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/knowledgebase">Knowledge Base</a></li>
          											<li><a href="/activity">Activities</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);"><span>User Management</span>
          											<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/users">Users</a></li>
          											<li><a href="/roles-permissions">Roles & Permissions</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);"><span>Reports</span>
          											<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/expenses-report">Expense Report</a></li>
          											<li><a href="/invoice-report">Invoice Report</a></li>
          											<li><a href="/payment-report">Payment Report</a></li>
          											<li><a href="/project-report">Project Report</a></li>
          											<li><a href="/task-report">Task Report</a></li>
          											<li><a href="/user-report">User Report</a></li>
          											<li><a href="/employee-report">Employee Report</a></li>
          											<li><a href="/payslip-report">Payslip Report</a></li>
          											<li><a href="/attendance-report">Attendance Report</a></li>
          											<li><a href="/leave-report">Leave Report</a></li>
          											<li><a href="/daily-report">Daily Report</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);">
          											General Settings
          											<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/profile-settings">Profile</a></li>
          											<li><a href="/security-settings">Security</a></li>
          											<li><a href="/notification-settings">Notifications</a></li>
          											<li><a href="/connected-apps">Connected Apps</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);">
          											Website Settings
          											<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/bussiness-settings">Business Settings</a></li>
          											<li><a href="/seo-settings">SEO Settings</a></li>
          											<li><a href="/localization-settings">Localization</a></li>
          											<li><a href="/prefixes">Prefixes</a></li>
          											<li><a href="/preferences">Preferences</a></li>
          											<li><a href="/performance-appraisal">Appearance</a></li>
          											<li><a href="/language">Language</a></li>
          											<li><a href="/authentication-settings">Authentication</a></li>
          											<li><a href="/ai-settings">AI Settings</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);">App Settings<span
          												className="menu-arrow"></span></a>
          										<ul>
          											<li><a href="/salary-settings">Salary Settings</a></li>
          											<li><a href="/approval-settings">Approval Settings</a></li>
          											<li><a href="/invoice-settings">Invoice Settings</a></li>
          											<li><a href="/leave-type">Leave Type</a></li>
          											<li><a href="/custom-fields">Custom Fields</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);">
          											System Settings
          											<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/email-settings">Email Settings</a></li>
          											<li><a href="/email-template">Email Templates</a></li>
          											<li><a href="/sms-settings">SMS Settings</a></li>
          											<li><a href="/sms-template">SMS Templates</a></li>
          											<li><a href="/otp-settings">OTP</a></li>
          											<li><a href="/gdpr">GDPR Cookies</a></li>
          											<li><a href="/maintenance-mode">Maintenance Mode</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);">
          											Financial Settings
          											<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/payment-gateways">Payment Gateways</a></li>
          											<li><a href="/tax-rates">Tax Rate</a></li>
          											<li><a href="/currencies">Currencies</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);">Other Settings<span
          												className="menu-arrow"></span></a>
          										<ul>
          											<li><a href="/custom-css">Custom CSS</a></li>
          											<li><a href="/custom-js">Custom JS</a></li>
          											<li><a href="/cronjob">Cronjob</a></li>
          											<li><a href="/storage-settings">Storage</a></li>
          											<li><a href="/ban-ip-address">Ban IP Address</a></li>
          											<li><a href="/backup">Backup</a></li>
          											<li><a href="/clear-cache">Clear Cache</a></li>
          										</ul>
          									</li>
          								</ul>
          							</div>
          							<div className="tab-pane fade" id="content">
          								<ul>
          									<li className="menu-title"><span>CONTENT</span></li>
          									<li><a href="/pages">Pages</a></li>
          									<li className="submenu">
          										<a href="javascript:void(0);">
          											Blogs
          											<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/blogs">All Blogs</a></li>
          											<li><a href="/blog-categories">Categories</a></li>
          											<li><a href="/blog-comments">Comments</a></li>
          											<li><a href="/blog-tags">Blog Tags</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);">
          											Locations
          											<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/countries">Countries</a></li>
          											<li><a href="/states">States</a></li>
          											<li><a href="/cities">Cities</a></li>
          										</ul>
          									</li>
          									<li><a href="/testimonials">Testimonials</a></li>
          									<li><a href="/faq">FAQ’S</a></li>
          								</ul>
          							</div>
          							<div className="tab-pane fade" id="pages">
          								<ul>
          									<li className="menu-title"><span>PAGES</span></li>
          									<li><a href="/starter"><span>Starter</span></a></li>
          									<li><a href="/profile"><span>Profile</span></a></li>
          									<li><a href="/gallery"><span>Gallery</span></a></li>
          									<li><a href="/search-result"><span>Search Results</span></a></li>
          									<li><a href="/timeline"><span>Timeline</span></a></li>
          									<li><a href="/pricing"><span>Pricing</span></a></li>
          									<li><a href="/coming-soon"><span>Coming Soon</span></a></li>
          									<li><a href="/under-maintenance"><span>Under Maintenance</span></a></li>
          									<li><a href="/under-construction"><span>Under Construction</span></a></li>
          									<li><a href="/api-keys"><span>API Keys</span></a></li>
          									<li><a href="/privacy-policy"><span>Privacy Policy</span></a></li>
          									<li><a href="/terms-condition"><span>Terms & Conditions</span></a></li>
          								</ul>
          							</div>
          							<div className="tab-pane fade" id="authentication">
          								<ul>
          									<li className="menu-title"><span>AUTHENTICATION</span></li>
          									<li className="submenu">
          										<a href="javascript:void(0);">
          											Login<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/login">Cover</a></li>
          											<li><a href="/login-2">Illustration</a></li>
          											<li><a href="/login-3">Basic</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);">
          											Register<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/register">Cover</a></li>
          											<li><a href="/register-2">Illustration</a></li>
          											<li><a href="/register-3">Basic</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);">
          											Forgot Password<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/forgot-password">Cover</a></li>
          											<li><a href="/forgot-password-2">Illustration</a></li>
          											<li><a href="/forgot-password-3">Basic</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);">
          											Reset Password<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/reset-password">Cover</a></li>
          											<li><a href="/reset-password-2">Illustration</a></li>
          											<li><a href="/reset-password-3">Basic</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);">
          											Email Verification<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/email-verification">Cover</a></li>
          											<li><a href="/email-verification-2">Illustration</a></li>
          											<li><a href="/email-verification-3">Basic</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);">
          											2 Step Verification<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/two-step-verification">Cover</a></li>
          											<li><a href="/two-step-verification-2">Illustration</a></li>
          											<li><a href="/two-step-verification-3">Basic</a></li>
          										</ul>
          									</li>
          									<li><a href="/lock-screen">Lock Screen</a></li>
          									<li><a href="/error-404">404 Error</a></li>
          									<li><a href="/error-500">500 Error</a></li>
          								</ul>
          							</div>
          							<div className="tab-pane fade show active" id="ui-elements">
          								<ul>
          									<li className="menu-title"><span>UI INTERFACE</span></li>
          									<li className="submenu">
          										<a href="javascript:void(0);" className="active subdrop">Base UI<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/ui-alerts">Alerts</a></li>
          											<li><a href="/ui-accordion" >Accordion</a></li>
          											<li><a href="/ui-avatar">Avatar</a></li>
          											<li><a href="/ui-badges">Badges</a></li>
          											<li><a href="/ui-borders" >Border</a></li>
          											<li><a href="/ui-buttons" >Buttons</a></li>
          											<li><a href="/ui-buttons-group" >Button Group</a></li>
          											<li><a href="/ui-breadcrumb">Breadcrumb</a></li>
          											<li><a href="/ui-cards"  className="active">Card</a></li>
          											<li><a href="/ui-carousel">Carousel</a></li>
          											<li><a href="/ui-colors">Colors</a></li>
          											<li><a href="/ui-dropdowns">Dropdowns</a></li>
          											<li><a href="/ui-grid">Grid</a></li>
          											<li><a href="/ui-images">Images</a></li>
          											<li><a href="/ui-lightbox">Lightbox</a></li>
          											<li><a href="/ui-media">Media</a></li>
          											<li><a href="/ui-modals">Modals</a></li>
          											<li><a href="/ui-offcanvas">Offcanvas</a></li>
          											<li><a href="/ui-pagination">Pagination</a></li>
          											<li><a href="/ui-popovers">Popovers</a></li>
          											<li><a href="/ui-progress">Progress</a></li>
          											<li><a href="/ui-placeholders">Placeholders</a></li>
          											<li><a href="/ui-spinner">Spinner</a></li>
          											<li><a href="/ui-sweetalerts">Sweet Alerts</a></li>
          											<li><a href="/ui-nav-tabs">Tabs</a></li>
          											<li><a href="/ui-toasts">Toasts</a></li>
          											<li><a href="/ui-tooltips">Tooltips</a></li>
          											<li><a href="/ui-typography">Typography</a></li>
          											<li><a href="/ui-video">Video</a></li>
          											<li><a href="/ui-sortable">Sortable</a></li>
          											<li><a href="/ui-swiperjs">Swiperjs</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);"> Advanced UI <span className="menu-arrow"></span> </a>
          										<ul>
          											<li><a href="/ui-ribbon">Ribbon</a></li>
          											<li><a href="/ui-clipboard">Clipboard</a></li>
          											<li><a href="/ui-drag-drop">Drag & Drop</a></li>
          											<li><a href="/ui-rangeslider">Range Slider</a></li>
          											<li><a href="/ui-rating">Rating</a></li>
          											<li><a href="/ui-text-editor">Text Editor</a></li>
          											<li><a href="/ui-counter">Counter</a></li>
          											<li><a href="/ui-scrollbar">Scrollbar</a></li>
          											<li><a href="/ui-stickynote">Sticky Note</a></li>
          											<li><a href="/ui-timeline">Timeline</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);"> Forms <span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li className="submenu submenu-two">
          												<a href="javascript:void(0);">Form Elements<span className="menu-arrow inside-submenu"></span></a>
          												<ul>
          													<li><a href="/form-basic-inputs">Basic Inputs</a></li>
          													<li><a href="/form-checkbox-radios">Checkbox & Radios</a></li>
          													<li><a href="/form-input-groups">Input Groups</a></li>
          													<li><a href="/form-grid-gutters">Grid & Gutters</a></li>
          													<li><a href="/form-select">Form Select</a></li>
          													<li><a href="/form-mask">Input Masks</a></li>
          													<li><a href="/form-fileupload">File Uploads</a></li>
          												</ul>
          											</li>
          											<li className="submenu submenu-two">
          												<a href="javascript:void(0);">Layouts<span className="menu-arrow inside-submenu"></span></a>
          												<ul>
          													<li><a href="/form-horizontal">Horizontal Form</a></li>
          													<li><a href="/form-vertical">Vertical Form</a></li>
          													<li><a href="/form-floating-labels">Floating Labels</a></li>
          												</ul>
          											</li>
          											<li><a href="/form-validation">Form Validation</a></li>
          											<li><a href="/form-select2">Select2</a></li>
          											<li><a href="/form-wizard">Form Wizard</a></li>
          										<li><a href="/form-pickers">Form Picker</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);">Tables <span className="menu-arrow"></span></a>
          										<ul>
          											<li><a href="/tables-basic">Basic Tables </a></li>
          											<li><a href="/data-tables">Data Table </a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);" >Charts<span className="menu-arrow"></span> </a>
          										<ul>
          											<li><a href="/chart-apex" >Apex Charts</a></li>
          											<li><a href="/chart-c3">Chart C3</a></li>
          											<li><a href="/chart-js">Chart Js</a></li>
          											<li><a href="/chart-morris">Morris Charts</a></li>
          											<li><a href="/chart-flot">Flot Charts</a></li>
          											<li><a href="/chart-peity">Peity Charts</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);">Icons<span className="menu-arrow"></span> </a>
          										<ul>
          											<li><a href="/icon-fontawesome">Fontawesome Icons</a></li>
          												<li><a href="/icon-tabler">Tabler Icons</a></li>
          												<li><a href="/icon-bootstrap">Bootstrap Icons</a></li>
          												<li><a href="/icon-remix">Remix Icons</a></li>
          											<li><a href="/icon-feather">Feather Icons</a></li>
          											<li><a href="/icon-ionic">Ionic Icons</a></li>
          											<li><a href="/icon-material">Material Icons</a></li>
          											<li><a href="/icon-pe7">Pe7 Icons</a></li>
          											<li><a href="/icon-simpleline">Simpleline Icons</a></li>
          											<li><a href="/icon-themify">Themify Icons</a></li>
          											<li><a href="/icon-weather">Weather Icons</a></li>
          											<li><a href="/icon-typicon">Typicon Icons</a></li>
          											<li><a href="/icon-flag">Flag Icons</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);">
          											<span>Maps</span>
          											<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li>
          												<a href="/maps-vector">Vector</a>
          											</li>
          											<li>
          												<a href="/maps-leaflet">Leaflet</a>
          											</li>
          										</ul>
          									</li>
          								</ul>
          							</div>
          							<div className="tab-pane fade" id="extras">
          								<ul>
          									<li className="menu-title"><span>EXTRAS</span></li>
          									<li><a href="#">Documentation</a></li>
          									<li><a href="#">Change Log</a></li>
          									<li className="submenu">
          										<a href="javascript:void(0);"><span>Multi Level</span><span className="menu-arrow"></span></a>
          										<ul>
          											<li><a href="javascript:void(0);">Multilevel 1</a></li>
          											<li className="submenu submenu-two">
          												<a href="javascript:void(0);">Multilevel 2<span className="menu-arrow inside-submenu"></span></a>
          												<ul>
          													<li><a href="javascript:void(0);">Multilevel 2.1</a></li>
          													<li className="submenu submenu-two submenu-three">
          														<a href="javascript:void(0);">Multilevel 2.2<span className="menu-arrow inside-submenu inside-submenu-two"></span></a>
          														<ul>
          															<li><a href="javascript:void(0);">Multilevel 2.2.1</a></li>
          															<li><a href="javascript:void(0);">Multilevel 2.2.2</a></li>
          														</ul>
          													</li>
          												</ul>
          											</li>
          											<li><a href="javascript:void(0);">Multilevel 3</a></li>
          										</ul>
          									</li>
          								</ul>
          							</div>
          						</div>
          					</div>
          				</div>
          			</div>
          		</div>
          		
          
          		
          		<div className="stacked-sidebar" id="stacked-sidebar">
          			<div className="sidebar sidebar-stacked" style="display: flex !important;">
          				<div className="stacked-mini">
          					<a href="/dashboard" className="logo-small">
          						<img src="/assets/img/logo-small.svg" alt="Logo" />
          					</a>
          					<div className="sidebar-left slimscroll">
          						<div className="flex items-center flex-col">
          							<div className="mb-1 notification-item">
          								<a href="/activity" className="relative btn btn-menubar">
          									<i className="ti ti-bell"></i>
          									<span className="notification-status-dot"></span>
          								</a>
          							</div>
          							<div className="mb-1">
          								<a href="#" className="btn btn-menubar btnFullscreen">
          									<i className="ti ti-maximize"></i>
          								</a>
          							</div>
          							<div className="mb-1">
          								<a href="/calendar" className="btn btn-menubar">
          									<i className="ti ti-layout-grid-remove"></i>
          								</a>
          							</div>
          							<div className="mb-1">
          								<a href="/chat" className="relative btn btn-menubar">
          									<i className="ti ti-brand-hipchat"></i>
          									<span className="bg-blue-600 flex items-center justify-center badge rounded-pill header-badge">5</span>
          								</a>
          							</div>
          							<div className="mb-1">
          								<a href="/email" className="btn btn-menubar">
          									<i className="ti ti-mail"></i>
          								</a>
          							</div>
          						</div>
          					</div>
          				</div>
          				<div className="flex justify-between flex-col sidebar-right">
          					<div className="sidebar-scroll">
          						<h6 className="mb-3">Welcome to SmartHR</h6>
          						<div className="text-center rounded p-3 mb-4 bg-gray-100 sidebar-profile">
          							<div className="mb-3 avatar avatar-lg online">
          								<img src="/assets/img/profiles/avatar-02.jpg" alt="Img" className="rounded-full img-fluid" />
          							</div>
          							<h6 className="mb-1 text-xs font-normal">Adrian Herman</h6>
          							<p className="text-xs">System Admin</p>
          						</div>
          						<div className="stack-menu">
          							<div className="flex-col items-center nav nav-pills" role="tablist" aria-orientation="vertical">
          								<div className="row g-2">
          									<div className="col-6">
          										<a href="javascript:void(0);" role="tab" className="nav-link" title="Dashboard" data-bs-toggle="tab" data-bs-target="#menu-dashboard" aria-selected="true">
          											<span><i className="ti ti-smart-home"></i></span>
          											<p>Dashboard</p>
          										</a>
          									</div>
          									<div className="col-6">
          										<a href="javascript:void(0);" role="tab" className="nav-link" title="Apps" data-bs-toggle="tab" data-bs-target="#menu-application" aria-selected="false">
          											<span><i className="ti ti-layout-grid-add"></i></span>
          											<p>Applications</p>
          										</a>
          									</div>
          									<div className="col-6">
          										<a href="javascript:void(0);" role="tab" className="nav-link" title="Apps" data-bs-toggle="tab" data-bs-target="#menu-superadmin" aria-selected="false">
          											<span><i className="ti ti-user-star"></i></span>
          											<p>Super Admin</p>
          										</a>
          									</div>
          									<div className="col-6">
          										<a href="javascript:void(0);" role="tab" className="nav-link" title="Layout" data-bs-toggle="tab" data-bs-target="#menu-layout" aria-selected="false">
          											<span><i className="ti ti-layout-board-split"></i></span>
          											<p>Layouts</p>
          										</a>
          									</div>
          									<div className="col-6">
          										<a href="javascript:void(0);" role="tab" className="nav-link" title="Projects" data-bs-toggle="tab" data-bs-target="#menu-project" aria-selected="false">
          											<span><i className="ti ti-folder"></i></span>
          											<p>Projects</p>
          										</a>
          									</div>
          									<div className="col-6">
          										<a href="javascript:void(0);" role="tab" className="nav-link" title="CRM" data-bs-toggle="tab" data-bs-target="#menu-crm" aria-selected="false">
          											<span><i className="ti ti-user-shield"></i></span>
          											<p>Crm</p>
          										</a>
          									</div>
          									<div className="col-6">
          										<a href="javascript:void(0);" role="tab" className="nav-link" title="HRM" data-bs-toggle="tab" data-bs-target="#menu-hrm" aria-selected="false">
          											<span><i className="ti ti-users"></i></span>
          											<p>Hrm</p>
          										</a>
          									</div>
          									<div className="col-6">
          										<a href="javascript:void(0);" role="tab" className="nav-link" title="Finance & Accounts" data-bs-toggle="tab" data-bs-target="#menu-finance" aria-selected="false">
          											<span><i className="ti ti-shopping-cart-dollar"></i></span>
          											<p>Finance & Accounts</p>
          										</a>
          									</div>
          									<div className="col-6">
          										<a href="javascript:void(0);" role="tab" className="nav-link" title="Administration" data-bs-toggle="tab" data-bs-target="#menu-administration" aria-selected="false">
          											<span><i className="ti ti-cash"></i></span>
          											<p>Administration</p>
          										</a>
          									</div>
          									<div className="col-6">
          										<a href="javascript:void(0);" role="tab" className="nav-link" title="Content" data-bs-toggle="tab" data-bs-target="#menu-content" aria-selected="false">
          											<span><i className="ti ti-license"></i></span>
          											<p>Contents</p>
          										</a>
          									</div>
          									<div className="col-6">
          										<a href="javascript:void(0);" role="tab" className="nav-link" title="Pages"
          											data-bs-toggle="tab" data-bs-target="#menu-pages" aria-selected="false">
          											<span><i className="ti ti-page-break"></i></span>
          											<p>Pages</p>
          										</a>
          									</div>
          									<div className="col-6">
          										<a href="javascript:void(0);" role="tab" className="nav-link" title="Authentication" data-bs-toggle="tab" data-bs-target="#menu-authentication" aria-selected="false">
          											<span><i className="ti ti-lock-check"></i></span>
          											<p>Authentication</p>
          										</a>
          									</div>
          									<div className="col-6">
          										<a href="javascript:void(0);" role="tab" className="nav-link active" title="UI Elements" data-bs-toggle="tab" data-bs-target="#menu-ui-elements" aria-selected="false">
          											<span><i className="ti ti-ux-circle"></i></span>
          											<p>Basic UI</p>
          										</a>
          									</div>
          								</div>
          							</div>
          							<div className="tab-content">
          								<div className="tab-pane fade" id="menu-dashboard">
          									<ul className="stack-submenu">
          										<li><a href="/dashboard">Admin Dashboard</a></li>
          										<li><a href="/employee-dashboard">Employee Dashboard</a></li>
          										<li><a href="/deals-dashboard">Deals Dashboard</a></li>
          										<li><a href="/leads-dashboard">Leads Dashboard</a></li>
          									</ul>
          								</div>
          								<div className="tab-pane fade" id="menu-superadmin">
          									<ul className="stack-submenu">
          										<li><a href="/dashboard">Dashboard</a></li>
          										<li><a href="/companies">Companies</a></li>
          										<li><a href="/subscription">Subscriptions</a></li>
          										<li><a href="/packages">Packages</a></li>
          										<li><a href="/domain">Domain</a></li>
          										<li><a href="/purchase-transaction">Purchase Transaction</a></li>
          									</ul>
          								</div>
          								<div className="tab-pane fade" id="menu-application">
          									<ul className="stack-submenu">
          										<li><a href="/chat">Chat</a></li>
          										<li className="submenu submenu-two">
          											<a href="/call">Calls<span
          													className="menu-arrow inside-submenu"></span></a>
          											<ul>
          												<li><a href="/voice-call">Voice Call</a></li>
          												<li><a href="/video-call">Video Call</a></li>
          												<li><a href="/outgoing-call">Outgoing Call</a></li>
          												<li><a href="/incoming-call">Incoming Call</a></li>
          												<li><a href="/call-history">Call History</a></li>
          											</ul>
          										</li>
          										<li><a href="/calendar">Calendar</a></li>
          										<li><a href="/email">Email</a></li>
          										<li><a href="/todo">To Do</a></li>
          										<li><a href="/notes">Notes</a></li>
          										<li><a href="/social-feed">Social Feed</a></li>
          										<li><a href="/file-manager">File Manager</a></li>
          										<li><a href="/kanban-view">Kanban</a></li>
          										<li><a href="/invoices">Invoices</a></li>
          									</ul>
          								</div>
          								<div className="tab-pane fade" id="menu-layout">
          									<ul className="stack-submenu">
          										<li><a href="/layout-horizontal">Horizontal</a></li>
          										<li><a href="/layout-detached">Detached</a></li>
          										<li><a href="/layout-modern">Modern</a></li>
          										<li><a href="/layout-two-column">Two Column</a></li>
          										<li><a href="/layout-hovered">Hovered</a></li>
          										<li><a href="/layout-box">Boxed</a></li>
          										<li><a href="/layout-horizontal-single">Horizontal Single</a></li>
          										<li><a href="/layout-horizontal-overlay">Horizontal Overlay</a></li>
          										<li><a href="/layout-horizontal-box">Horizontal Box</a></li>
          										<li><a href="/layout-horizontal-sidemenu">Menu Aside</a></li>
          										<li><a href="/layout-vertical-transparent">Transparent</a></li>
          										<li><a href="/layout-without-header">Without Header</a></li>
          										<li><a href="/layout-rtl">RTL</a></li>
          										<li><a href="/layout-dark">Dark</a></li>
          									</ul>
          								</div>
          								<div className="tab-pane fade" id="menu-project">
          									<ul className="stack-submenu">
          										<li><a href="/clients-grid"><span>Clients</span></a></li>
          										<li className="submenu">
          											<a href="javascript:void(0);"><span>Projects</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/projects-grid">Projects</a></li>
          												<li><a href="/tasks">Tasks</a></li>
          												<li><a href="/task-board">Task Board</a></li>
          											</ul>
          										</li>	
          									</ul>
          								</div>
          								<div className="tab-pane fade" id="menu-crm">
          									<ul className="stack-submenu">
          										<li><a href="/contacts-grid"><span>Contacts</span></a></li>
          										<li><a href="/companies-grid"><span>Companies</span></a></li>
          										<li><a href="/deals-grid"><span>Deals</span></a></li>
          										<li><a href="/leads-grid"><span>Leads</span></a></li>
          										<li><a href="/pipeline"><span>Pipeline</span></a></li>
          										<li><a href="/analytics"><span>Analytics</span></a></li>
          										<li><a href="/activity"><span>Activities</span></a></li>
          									</ul>
          								</div>
          								<div className="tab-pane fade" id="menu-hrm">
          									<ul className="stack-submenu">
          										<li className="submenu">
          											<a href="javascript:void(0);"><span>Employees</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/employees">Employee Lists</a></li>
          												<li><a href="/employees-grid">Employee Grid</a></li>
          												<li><a href="/employee-details">Employee Details</a></li>
          												<li><a href="/departments">Departments</a></li>
          												<li><a href="/designations">Designations</a></li>
          												<li><a href="/policy">Policies</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);"><span>Tickets</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/tickets-grid">Tickets</a></li>
          												<li><a href="/ticket-details">Ticket Details</a></li>
          											</ul>
          										</li>
          										<li><a href="/holidays"><span>Holidays</span></a></li>
          										<li className="submenu">
          											<a href="javascript:void(0);"><span>Attendance</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li className="submenu submenu-two">
          													<a href="javascript:void(0);">Leaves<span
          															className="menu-arrow inside-submenu"></span></a>
          													<ul>
          														<li><a href="/leaves">Leaves (Admin)</a></li>
          														<li><a href="/leaves-employee">Leave (Employee)</a></li>
          														<li><a href="/leave-settings">Leave Settings</a></li>												
          													</ul>												
          												</li>
          												<li><a href="/attendance-admin">Attendance (Admin)</a></li>
          												<li><a href="/attendance-employee">Attendance (Employee)</a></li>
          												<li><a href="/timesheets">Timesheets</a></li>
          												<li><a href="/schedule-timing">Shift & Schedule</a></li>
          												<li><a href="/overtime">Overtime</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);"><span>Performance</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/performance-indicator">Performance Indicator</a></li>
          												<li><a href="/performance-review">Performance Review</a></li>
          												<li><a href="/performance-appraisal">Performance Appraisal</a></li>
          												<li><a href="/goal-tracking">Goal List</a></li>
          												<li><a href="/goal-type">Goal Type</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);"><span>Training</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/training">Training List</a></li>
          												<li><a href="/trainers">Trainers</a></li>
          												<li><a href="/training-type">Training Type</a></li>
          											</ul>
          										</li>
          										<li><a href="/promotion"><span>Promotion</span></a></li>
          										<li><a href="/resignation"><span>Resignation</span></a></li>
          										<li><a href="/termination"><span>Termination</span></a></li>
          									</ul>
          								</div>
          								<div className="tab-pane fade" id="menu-finance">
          									<ul className="stack-submenu">
          										<li className="submenu">
          											<a href="javascript:void(0);"><span>Sales</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/estimates">Estimates</a></li>
          												<li><a href="/invoices">Invoices</a></li>
          												<li><a href="/payments">Payments</a></li>
          												<li><a href="/expenses">Expenses</a></li>
          												<li><a href="/provident-fund">Provident Fund</a></li>
          												<li><a href="/taxes">Taxes</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);"><span>Accounting</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/categories">Categories</a></li>
          												<li><a href="/budgets">Budgets</a></li>
          												<li><a href="/budget-expenses">Budget Expenses</a></li>
          												<li><a href="/budget-revenues">Budget Revenues</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);"><span>Payroll</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/employee-salary">Employee Salary</a></li>
          												<li><a href="/payslip">Payslip</a></li>
          												<li><a href="/payroll">Payroll Items</a></li>
          											</ul>
          										</li>
          									</ul>
          								</div>
          								<div className="tab-pane fade" id="menu-administration">
          									<ul className="stack-submenu">
          										<li className="submenu">
          											<a href="javascript:void(0);"><span>Assets</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/assets">Assets</a></li>
          												<li><a href="/asset-categories">Asset Categories</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);"><span>Help & Supports</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/knowledgebase">Knowledge Base</a></li>
          												<li><a href="/activity">Activities</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);"><span>User Management</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/users">Users</a></li>
          												<li><a href="/roles-permissions">Roles & Permissions</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);"><span>Reports</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/expenses-report">Expense Report</a></li>
          												<li><a href="/invoice-report">Invoice Report</a></li>
          												<li><a href="/payment-report">Payment Report</a></li>
          												<li><a href="/project-report">Project Report</a></li>
          												<li><a href="/task-report">Task Report</a></li>
          												<li><a href="/user-report">User Report</a></li>
          												<li><a href="/employee-report">Employee Report</a></li>
          												<li><a href="/payslip-report">Payslip Report</a></li>
          												<li><a href="/attendance-report">Attendance Report</a></li>
          												<li><a href="/leave-report">Leave Report</a></li>
          												<li><a href="/daily-report">Daily Report</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">
          												General Settings
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/profile-settings">Profile</a></li>
          												<li><a href="/security-settings">Security</a></li>
          												<li><a href="/notification-settings">Notifications</a></li>
          												<li><a href="/connected-apps">Connected Apps</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">
          												Website Settings
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/bussiness-settings">Business Settings</a></li>
          												<li><a href="/seo-settings">SEO Settings</a></li>
          												<li><a href="/localization-settings">Localization</a></li>
          												<li><a href="/prefixes">Prefixes</a></li>
          												<li><a href="/preferences">Preferences</a></li>
          												<li><a href="/performance-appraisal">Appearance</a></li>
          												<li><a href="/language">Language</a></li>
          												<li><a href="/authentication-settings">Authentication</a></li>
          												<li><a href="/ai-settings">AI Settings</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">App Settings<span
          													className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/salary-settings">Salary Settings</a></li>
          												<li><a href="/approval-settings">Approval Settings</a></li>
          												<li><a href="/invoice-settings">Invoice Settings</a></li>
          												<li><a href="/leave-type">Leave Type</a></li>
          												<li><a href="/custom-fields">Custom Fields</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">
          												System Settings
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/email-settings">Email Settings</a></li>
          												<li><a href="/email-template">Email Templates</a></li>
          												<li><a href="/sms-settings">SMS Settings</a></li>
          												<li><a href="/sms-template">SMS Templates</a></li>
          												<li><a href="/otp-settings">OTP</a></li>
          												<li><a href="/gdpr">GDPR Cookies</a></li>
          												<li><a href="/maintenance-mode">Maintenance Mode</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">
          												Financial Settings
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/payment-gateways">Payment Gateways</a></li>
          												<li><a href="/tax-rates">Tax Rate</a></li>
          												<li><a href="/currencies">Currencies</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">Other Settings<span
          													className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/custom-css">Custom CSS</a></li>
          												<li><a href="/custom-js">Custom JS</a></li>
          												<li><a href="/cronjob">Cronjob</a></li>
          												<li><a href="/storage-settings">Storage</a></li>
          												<li><a href="/ban-ip-address">Ban IP Address</a></li>
          												<li><a href="/backup">Backup</a></li>
          												<li><a href="/clear-cache">Clear Cache</a></li>
          											</ul>
          										</li>
          									</ul>
          								</div>
          								<div className="tab-pane fade" id="menu-content">
          									<ul className="stack-submenu">
          										<li className="submenu">
          											<a href="javascript:void(0);">Blogs<span className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/blogs">All Blogs</a></li>
          												<li><a href="/blog-categories">Categories</a></li>
          												<li><a href="/blog-comments">Comments</a></li>
          												<li><a href="/blog-tags">Tags</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">Locations<span className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/countries">Countries</a></li>
          												<li><a href="/states">States</a></li>
          												<li><a href="/cities">Cities</a></li>
          											</ul>
          										</li>
          										<li><a href="/testimonials">Testimonials</a></li>
          										<li><a href="/faq">FAQ’S</a></li>
          									</ul>
          								</div>
          								<div className="tab-pane fade" id="menu-pages">
          									<ul className="stack-submenu">
          										<li><a href="/starter">Starter</a></li>
          										<li><a href="/profile">Profile</a></li>
          										<li><a href="/profile-settings">Profile Settings</a></li>
          										<li><a href="/gallery">Gallery</a></li>
          										<li><a href="/search-result">Search Results</a></li>
          										<li><a href="/timeline">Timeline</a></li>
          										<li><a href="/pricing">Pricing</a></li>
          										<li><a href="/coming-soon">Coming Soon</a></li>
          										<li><a href="/under-maintenance">Under Maintenance</a></li>
          										<li><a href="/under-construction">Under Construction</a></li>
          										<li><a href="/api-keys">API Keys</a></li>
          										<li><a href="/privacy-policy">Privacy Policy</a></li>
          										<li><a href="/terms-condition">Terms & Conditions</a></li>
          									</ul>
          								</div>
          								<div className="tab-pane fade" id="menu-authentication">
          									<ul className="stack-submenu">
          										<li className="submenu">
          											<a href="javascript:void(0);" className="">Login<span className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/login">Cover</a></li>
          												<li><a href="/login-2">Illustration</a></li>
          												<li><a href="/login-3">Basic</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);" className="">Register<span className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/register">Cover</a></li>
          												<li><a href="/register-2">Illustration</a></li>
          												<li><a href="/register-3">Basic</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">Reset Password<span className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/reset-password">Cover</a></li>
          												<li><a href="/reset-password-2">Illustration</a></li>
          												<li><a href="/reset-password-3">Basic</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">Email Verification<span className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/email-verification">Cover</a></li>
          												<li><a href="/email-verification-2">Illustration</a></li>
          												<li><a href="/email-verification-3">Basic</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">2 Step Verification<span className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/two-step-verification">Cover</a></li>
          												<li><a href="/two-step-verification-2">Illustration</a></li>
          												<li><a href="/two-step-verification-3">Basic</a></li>
          											</ul>
          										</li>
          										<li><a href="/lock-screen">Lock Screen</a></li>
          										<li><a href="/error-404">404 Error</a></li>
          										<li><a href="/error-500">500 Error</a></li>
          									</ul>
          								</div>
          								<div className="tab-pane fade" id="menu-ui-elements">
          									<ul className="stack-submenu">
          										<li className="submenu">
          											<a href="javascript:void(0);" className="active">Base UI<span className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/ui-alerts">Alerts</a></li>
          												<li><a href="/ui-accordion" >Accordion</a></li>
          												<li><a href="/ui-avatar">Avatar</a></li>
          												<li><a href="/ui-badges">Badges</a></li>
          												<li><a href="/ui-borders">Border</a></li>
          												<li><a href="/ui-buttons">Buttons</a></li>
          												<li><a href="/ui-buttons-group" >Button Group</a></li>
          												<li><a href="/ui-breadcrumb" >Breadcrumb</a></li>
          												<li><a href="/ui-cards" className="active">Card</a></li>
          												<li><a href="/ui-carousel">Carousel</a></li>
          												<li><a href="/ui-colors">Colors</a></li>
          												<li><a href="/ui-dropdowns">Dropdowns</a></li>
          												<li><a href="/ui-grid">Grid</a></li>
          												<li><a href="/ui-images">Images</a></li>
          												<li><a href="/ui-lightbox">Lightbox</a></li>
          												<li><a href="/ui-media">Media</a></li>
          												<li><a href="/ui-modals">Modals</a></li>
          												<li><a href="/ui-offcanvas">Offcanvas</a></li>
          												<li><a href="/ui-pagination">Pagination</a></li>
          												<li><a href="/ui-popovers">Popovers</a></li>
          												<li><a href="/ui-progress">Progress</a></li>
          												<li><a href="/ui-placeholders">Placeholders</a></li>
          												<li><a href="/ui-spinner">Spinner</a></li>
          												<li><a href="/ui-sweetalerts">Sweet Alerts</a></li>
          												<li><a href="/ui-nav-tabs">Tabs</a></li>
          												<li><a href="/ui-toasts">Toasts</a></li>
          												<li><a href="/ui-tooltips">Tooltips</a></li>
          												<li><a href="/ui-typography">Typography</a></li>
          												<li><a href="/ui-video">Video</a></li>
          											<li><a href="/ui-sortable">Sortable</a></li>
          											<li><a href="/ui-swiperjs">Swiperjs</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);"> Advanced UI<span className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/ui-ribbon">Ribbon</a></li>
          												<li><a href="/ui-clipboard">Clipboard</a></li>
          												<li><a href="/ui-drag-drop">Drag & Drop</a></li>
          												<li><a href="/ui-rangeslider">Range Slider</a></li>
          												<li><a href="/ui-rating">Rating</a></li>
          												<li><a href="/ui-text-editor">Text Editor</a></li>
          												<li><a href="/ui-counter">Counter</a></li>
          												<li><a href="/ui-scrollbar">Scrollbar</a></li>
          												<li><a href="/ui-stickynote">Sticky Note</a></li>
          												<li><a href="/ui-timeline">Timeline</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">Forms<span className="menu-arrow"></span> </a>
          											<ul>
          												<li className="submenu submenu-two">
          													<a href="javascript:void(0);">Form Elements<span className="menu-arrow inside-submenu"></span></a>
          													<ul>
          														<li><a href="/form-basic-inputs">Basic Inputs</a></li>
          														<li><a href="/form-checkbox-radios">Checkbox & Radios</a> </li>
          														<li><a href="/form-input-groups">Input Groups</a></li>
          														<li><a href="/form-grid-gutters">Grid & Gutters</a></li>
          														<li><a href="/form-select">Form Select</a></li>
          														<li><a href="/form-mask">Input Masks</a></li>
          														<li><a href="/form-fileupload">File Uploads</a></li>
          													</ul>
          												</li>
          												<li className="submenu submenu-two">
          													<a href="javascript:void(0);">Layouts<span className="menu-arrow inside-submenu"></span></a>
          													<ul>
          														<li><a href="/form-horizontal">Horizontal Form</a></li>
          														<li><a href="/form-vertical">Vertical Form</a></li>
          														<li><a href="/form-floating-labels">Floating Labels</a></li>
          													</ul>
          												</li>
          												<li><a href="/form-validation">Form Validation</a></li>
          												<li><a href="/form-select2">Select2</a></li>
          												<li><a href="/form-wizard">Form Wizard</a></li>
          										<li><a href="/form-pickers">Form Picker</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">Tables<span className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/tables-basic">Basic Tables </a></li>
          												<li><a href="/data-tables">Data Table </a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);" >Charts<span className="menu-arrow"></span> </a>
          											<ul>
          												<li><a href="/chart-apex" >Apex Charts</a></li>
          												<li><a href="/chart-c3">Chart C3</a></li>
          												<li><a href="/chart-js">Chart Js</a></li>
          												<li><a href="/chart-morris">Morris Charts</a></li>
          												<li><a href="/chart-flot">Flot Charts</a></li>
          												<li><a href="/chart-peity">Peity Charts</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">Icons<span className="menu-arrow"></span> </a>
          											<ul>
          												<li><a href="/icon-fontawesome">Fontawesome Icons</a></li>
          												<li><a href="/icon-tabler">Tabler Icons</a></li>
          												<li><a href="/icon-bootstrap">Bootstrap Icons</a></li>
          												<li><a href="/icon-remix">Remix Icons</a></li>
          												<li><a href="/icon-feather">Feather Icons</a></li>
          												<li><a href="/icon-ionic">Ionic Icons</a></li>
          												<li><a href="/icon-material">Material Icons</a></li>
          												<li><a href="/icon-pe7">Pe7 Icons</a></li>
          												<li><a href="/icon-simpleline">Simpleline Icons</a></li>
          												<li><a href="/icon-themify">Themify Icons</a></li>
          												<li><a href="/icon-weather">Weather Icons</a></li>
          												<li><a href="/icon-typicon">Typicon Icons</a></li>
          												<li><a href="/icon-flag">Flag Icons</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">
          												<span>Maps</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li>
          													<a href="/maps-vector">Vector</a>
          												</li>
          												<li>
          													<a href="/maps-leaflet">Leaflet</a>
          												</li>
          											</ul>
          										</li>
          									</ul>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="p-3">
          						<a href="javascript:void(0);" className="mb-3 text-xs flex items-center">Documentation</a>
          						<a href="/https://smarthr.co.in/demo/documentation/changelog">
          										<i className="ti ti-exchange"></i><span>Changelog</span>
          										<span className="text-white text-xs badge bg-pink badge-xs ms-s">v4.1.1</span>
          									</a>
          					</div>
          				</div>
          			</div>
          		</div>
          		
          
          		<div className="page-wrapper">
          			<div className="content">
          				<div className="page-header">
          					<div className="page-title">
          						<h3>Cards</h3>
          					</div>
          				</div>
          
          				
          				<div className="row">
          					<div className="col-xxl-3 col-xl-6 col-lg-6 col-md-6 col-sm-12">
          						<div className="card">
          							<img src="/assets/img/img-01.jpg" className="card-img-top" alt="..." />
          							<div className="card-body">
          								<h6 className="font-semibold card-title">Card title</h6>
          								<p className="text-gray-500 card-text">when an unknown printer took a galley of type and
          									scrambled it to make a type specimen book. It has survived not only five centuries,
          									but also the leap into electronic typesetting, remaining essentially unchanged.</p>
          								<a href="javascript:void(0);" className="btn btn-primary">Read More</a>
          							</div>
          							<div className="card-footer">
          								<span className="card-text">Last updated 3 mins ago</span>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-xl-6 col-lg-6 col-md-6 col-sm-12">
          						<div className="card">
          							<div className="card-header">
          								<div className="card-title">Featured</div>
          							</div>
          							<div className="card-body">
          								<h6 className="font-semibold card-title">Special title treatment</h6>
          								<p className="card-text">Richard McClintock, a Latin professor at Hampden-Sydney College in
          									Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem
          									Ipsum passage</p>
          								<a href="javascript:void(0);" className="btn btn-primary">Read More</a>
          							</div>
          						</div>
          						<div className="card">
          							<div className="card-body">
          								<h6 className="mb-2 font-semibold card-title">Card title</h6>
          								<p className="mb-3 text-gray-500 card-subtitle">Card subtitle</p>
          								<p className="card-text">There are many variations of passages of Lorem Ipsum available, but
          									the majority have suffered alteration many variations of passages of Lorem Ipsum
          									available there are so many ways to solve but the majority have suffered.</p>
          							</div>
          							<div className="card-footer">
          								<a href="javascript:void(0);" className="text-red-600 m-1 card-link">Buy Now</a>
          								<a href="javascript:void(0);" className="text-green-600 m-1 card-link"><u>Review</u></a>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-xl-6 col-lg-6 col-md-6 col-sm-12">
          						<div className="card">
          							<img src="/assets/img/img-02.jpg" className="card-img-top" alt="..." />
          							<div className="card-body">
          								<p className="card-text">Some quick example text to build on the card title and
          									make up the bulk of the card's content.</p>
          							</div>
          						</div>
          						<h6 className="mb-3">Only Card Body:</h6>
          						<div className="card">
          							<div className="card-body">
          								<div className="card-text">
          									<p className="mb-0">It is a long established fact that a reader will be distracted by
          										the readable content.</p>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-xl-6 col-lg-6 col-md-6 col-sm-12">
          						<div className="card">
          							<img src="/assets/img/img-03.jpg" className="card-img-top" alt="..." />
          							<div className="card-body">
          								<h6 className="font-semibold card-title">Card title</h6>
          								<p className="card-text">Some quick example text to build on the card title and
          									make up the bulk of the card's content.</p>
          							</div>
          							<ul className="list-group list-group-flush">
          								<li className="list-group-item">An item</li>
          								<li className="list-group-item">A second item</li>
          							</ul>
          							<div className="card-body">
          								<a href="javascript:void(0);" className="text-primary card-link">Card link</a>
          								<a href="javascript:void(0);" className="text-secondary inline-block card-link">Another
          									link</a>
          							</div>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<div className="row">
          					<div className="col-xxl-6 col-xl-6 col-lg-12">
          						<div className="row">
          							<h6 className="mb-3">Quote:</h6>
          							<div className="col-xl-12">
          								<div className="card">
          									<div className="card-body">
          										<blockquote className="mb-0 text-center blockquote">
          											<h6 className="">The greatest glory in living lies not in never falling, but in
          												rising every time we fall.</h6>
          											<footer className="mt-2 text-sm blockquote-footer">Someone famous in <cite
          													title="Source Title">Source Title</cite></footer>
          										</blockquote>
          									</div>
          								</div>
          							</div>
          							<div className="col-xl-12">
          								<h6 className="mb-3">List Group:</h6>
          								<div className="row">
          									<div className="col-xxl-4 col-xl-4 col-lg-4 col-md-4 col-sm-4">
          										<div className="card">
          											<ul className="list-group list-group-flush">
          												<li className="list-group-item">An item</li>
          												<li className="list-group-item">A second item</li>
          												<li className="list-group-item">A third item</li>
          												<li className="list-group-item">A fourth item</li>
          											</ul>
          										</div>
          									</div>
          									<div className="col-xxl-4 col-xl-4 col-lg-4 col-md-4 col-sm-4">
          										<div className="card">
          											<div className="card-header">
          												Featured
          											</div>
          											<ul className="list-group list-group-flush">
          												<li className="list-group-item">An item</li>
          												<li className="list-group-item">A second item</li>
          												<li className="list-group-item">A third item</li>
          											</ul>
          										</div>
          									</div>
          									<div className="col-xxl-4 col-xl-4 col-lg-4 col-md-4 col-sm-4">
          										<div className="card">
          											<ul className="list-group list-group-flush">
          												<li className="list-group-item">An item</li>
          												<li className="list-group-item">A second item</li>
          												<li className="list-group-item">A third item</li>
          											</ul>
          											<div className="card-footer">
          												Card footer
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-6 col-xl-6 col-lg-12">
          						<h6 className="mb-3">Using Grid Markups:</h6>
          						<div className="row row-cols-12">
          							<div className="col">
          								<div className="card">
          									<div className="card-body">
          										<img src="/assets/img/img-04.jpg" className="mb-3 card-img" alt="..." />
          										<h6 className="font-semibold card-title">Product A</h6>
          										<p className="card-text">With supporting text below as a natural
          											lead-in to additional content.</p>
          										<a href="javascript:void(0);" className="btn btn-primary">Purchase</a>
          									</div>
          								</div>
          							</div>
          							<div className="col">
          								<div className="card">
          									<div className="card-body">
          										<img src="/assets/img/img-05.jpg" className="mb-3 card-img" alt="..." />
          										<h6 className="font-semibold card-title">Product B</h6>
          										<p className="card-text">With supporting text below as a natural
          											lead-in to additional content.</p>
          										<a href="javascript:void(0);" className="btn btn-secondary">Purchase</a>
          									</div>
          								</div>
          							</div>
          							<div className="col">
          								<div className="card">
          									<div className="card-body">
          										<img src="/assets/img/img-02.jpg" className="mb-3 card-img" alt="..." />
          										<h6 className="font-semibold card-title">Product-C</h6>
          										<p className="card-text">With supporting text below as a natural
          											lead-in to additional content.</p>
          										<a href="javascript:void(0);" className="btn btn-light">Purchase</a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<div className="row">
          					<div className="col-xl-9">
          						<h6 className="mb-3">Text Alignment:</h6>
          						<div className="row">
          							<div className="col-xl-4">
          								<div className="card">
          									<div className="card-body">
          										<div className="mb-2">
          											<span className="avatar avatar-md">
          												<img src="/assets/img/img-01.jpg" alt="img" />
          											</span>
          										</div>
          										<h6 className="font-semibold card-title">Where it come from</h6>
          										<p className="card-text">Contrary to popular belief, Lorem Ipsum is not simply
          											random text. It has roots in a piece of classical Latin literature.</p>
          										<a href="javascript:void(0);" className="btn btn-primary">Go somewhere</a>
          									</div>
          								</div>
          							</div>
          							<div className="col-xl-4">
          								<div className="text-center card">
          									<div className="card-body">
          										<div className="mb-2">
          											<span className="avatar avatar-md">
          												<img src="/assets/img/img-02.jpg" alt="img" />
          											</span>
          										</div>
          										<h6 className="font-semibold card-title">Why do we use it?</h6>
          										<p className="card-text">Many desktop publishing packages and web page editors now
          											use Lorem Ipsum as their default model text.</p>
          										<a href="javascript:void(0);" className="btn btn-primary">Go somewhere</a>
          									</div>
          								</div>
          							</div>
          							<div className="col-xl-4">
          								<div className="text-right card">
          									<div className="card-body">
          										<div className="mb-2">
          											<span className="avatar avatar-md">
          												<img src="/assets/img/img-03.jpg" alt="img" />
          											</span>
          										</div>
          										<h6 className="font-semibold card-title">What is special?</h6>
          										<p className="card-text">There are many variations of passages of Lorem Ipsum
          											available, but the majority have suffered alteration in some form.</p>
          										<a href="javascript:void(0);" className="btn btn-primary">Go somewhere</a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="row">
          							<h6 className="mb-3">Mixins utilities:</h6>
          							<div className="col-xl-12">
          								<div className="border mb-3 card border-success">
          									<div className="border-b card-header bg-transparent border-success">Header</div>
          									<div className="text-green-600 card-body">
          										<h6 className="font-semibold card-title">Looking For Success?</h6>
          										<p className="card-text">If you are going to use a passage of Lorem Ipsum, you need
          											to be sure there isn't anything embarrassing hidden in the middle of text.
          											All the Lorem Ipsum generators on the Internet tend to repeat predefined
          											chunks as necessary.</p>
          									</div>
          									<div className="border-t card-footer bg-transparent border-success">Footer</div>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<h6 className="mb-3">Card Header & Footer:</h6>
          				<div className="row">
          					<div className="col-xl-3">
          						<div className="card">
          							<div className="card-header">
          								<div className="flex items-center w-full">
          									<img src="/assets/img/profiles/avatar-01.jpg" alt="img"
          										className="me-2 avatar avatar-rounded" />
          									<div className="">
          										<div className="text-base font-semibold">Adam Smith</div>
          										<p className="mb-0 text-gray-500 fs-11">28 Years, Male</p>
          									</div>
          									<div className="dropdown ms-auto">
          										<a href="javascript:void(0);" className="btn btn-icon btn-sm btn-light"
          											data-bs-toggle="dropdown">
          											<i className="fa-solid fa-ellipsis-vertical"></i>
          										</a>
          										<ul className="dropdown-menu">
          											<li><a className="dropdown-item" href="javascript:void(0);">Week</a></li>
          											<li><a className="dropdown-item" href="javascript:void(0);">Month</a></li>
          											<li><a className="dropdown-item" href="javascript:void(0);">Year</a></li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="card-body">
          								If you are going to use, you need to be sure there isn't anything embarrassing hidden in
          								the middle of text. All the Lorem Ipsum generators.
          							</div>
          							<div className="card-footer">
          								<div className="flex justify-between">
          									<div className="text-sm fs-semibold">28,Nov 2022</div>
          									<div className="text-green-600 font-semibold">Assistant Professor</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="card">
          							<div className="pb-0 card-header border-bottom-0">
          								<div>
          									<span className="me-1 text-yellow-600"><i className="fa-solid fa-star"></i></span>
          									<span className="me-1 text-yellow-600"><i className="fa-solid fa-star"></i></span>
          									<span className="me-1 text-yellow-600"><i className="fa-solid fa-star"></i></span>
          									<span className="me-1 text-yellow-600"><i className="fa-solid fa-star"></i></span>
          									<span className="text-black op-1"><i className="fa-solid fa-star"></i></span>
          									<p className="mb-0 text-xs font-semibold block text-gray-500">1 year ago</p>
          								</div>
          							</div>
          							<div className="pt-3 card-body">
          								<div className="mb-2 font-semibold text-base">Very Great!</div>
          								There are many variations of passages of Lorem Ipsum available, but the majority have
          								suffered alteration in some form, by injected humour
          							</div>
          							<div className="card-footer">
          								<div className="flex items-center">
          									<span className="me-2 avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          									</span>
          									<div className="text-sm font-semibold">Corey Anderson</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="text-center card">
          							<div className="pb-0 card-header border-bottom-0">
          								<span className="ms-auto shadow-lg fs-17"><i
          										className="text-red-600 fa-solid fa-heart"></i></span>
          							</div>
          							<div className="pt-1 card-body">
          								<span className="me-2 mb-2 avatar avatar-xl avatar-rounded">
          									<img src="/assets/img/profiles/avatar-07.jpg" alt="img" />
          								</span>
          								<div className="text-base font-semibold">Sasha Max</div>
          								<p className="mb-4 text-gray-500 fs-11">Web Developer</p>
          								<div className="btn-list">
          									<button className="btn btn-icon btn-facebook btn-wave">
          										<i className="fa-brands fa-facebook-f"></i>
          									</button>
          									<button className="btn btn-icon btn-twitter btn-wave">
          										<i className="fa-brands fa-twitter"></i>
          									</button>
          									<button className="btn btn-icon btn-instagram btn-wave">
          										<i className="fa-brands fa-instagram"></i>
          									</button>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="border card border-primary">
          							<div className="card-body">
          								<div className="cals-icon">
          									<i className="fa solid fa-calculator"></i>
          								</div>
          								<p className="mb-0 mt-3 text-xl font-semibold lh-1">
          									Calculations
          								</p>
          							</div>
          							<div className="card-footer">
          								Lorem Ipsum is therefore always free from repetition, injected humour.
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-2">
          						<div className="card">
          							<div className="card-body">
          								<img src="/assets/img/img-1.jpg" className="mb-3 card-img" alt="..." />
          								<h6 className="mb-3 font-semibold card-title">Mountains<span
          										className="bg-primary text-xs badge float-end">New</span></h6>
          								<p className="card-text">With supporting text below as a natural
          									lead-in.</p>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-2">
          						<div className="card">
          							<div className="card-body">
          								<img src="/assets/img/img-2.jpg" className="mb-3 card-img" alt="..." />
          								<h6 className="mb-3 font-semibold card-title">Hills<span
          										className="bg-secondary text-xs badge float-end">Hot</span></h6>
          								<p className="card-text">With supporting text below as a natural
          									lead-in.</p>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-2">
          						<div className="card">
          							<div className="card-body">
          								<img src="/assets/img/img-3.jpg" className="mb-3 card-img" alt="..." />
          								<h6 className="mb-3 font-semibold card-title">Nature<span
          										className="text-xs bg-gray-100 text-gray-900 badge float-end">Offer</span></h6>
          								<p className="card-text">With supporting text below as a natural
          									lead-in.</p>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="text-center card">
          							<div className="card-header">
          								<div className="card-title">Featured</div>
          							</div>
          							<div className="card-body">
          								<h6 className="mb-2 font-semibold card-title">Breaking News !</h6>
          								<p className="mb-4 card-text">With supporting text below as a natural lead-in to
          									additional content.</p>
          								<a href="javascript:void(0);" className="mt-2 btn btn-primary">Read More</a>
          								<a href="javascript:void(0);" className="mt-2 btn btn-outline-secondary">Close</a>
          							</div>
          							<div className="text-gray-500 card-footer">
          								11.32pm
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="card">
          							<div className="card-header">
          								<div className="flex w-full">
          									<div className="me-4">
          										<span className="avatar avatar-lg avatar-rounded">
          											<img src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          										</span>
          									</div>
          									<div className="flex-wrap flex items-center justify-between w-full">
          										<div className="me-3">
          											<p className="mb-0 text-gray-500">Posts</p>
          											<p className="mb-0 font-semibold text-base">25</p>
          										</div>
          										<div className="me-3">
          											<p className="mb-0 text-gray-500">Followers</p>
          											<p className="mb-0 font-semibold text-base">1253</p>
          										</div>
          										<div className="me-3">
          											<p className="mb-0 text-gray-500">Following</p>
          											<p className="mb-0 font-semibold text-base">367</p>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="text-base font-semibold">Angelina Caprio</div>
          								<div className="mb-4 text-gray-500 fs-11">Angular Developer</div>
          								<p className="mb-1 text-sm font-semibold">About:</p>
          								<p className="mb-0 card-text">Finibus Bonorum et Malorum" by Cicero are also reproduced in
          									their exact original form, accompanied by English versions </p>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-4">
          						<div className="card">
          							<div className="flex-wrap justify-between flex card-header">
          								<div className="card-title">
          									Card With Collapse Button
          								</div>
          								<a href="javascript:void(0);" data-bs-toggle="collapse"
          									data-bs-target="#collapseExample" aria-expanded="false"
          									aria-controls="collapseExample">
          									<i className="text-lg fa-solid fa-chevron-down collapse-open"></i>
          									<i className="text-lg fa-solid fa-chevron-up collapse-close"></i>
          								</a>
          							</div>
          							<div className="collapse show" id="collapseExample">
          								<div className="card-body">
          									<h6 className="font-semibold card-text">Collapsible Card</h6>
          									<p className="mb-0 card-text">There are many variations of passages of Lorem Ipsum
          										available, but the majority have suffered alteration in some form, by injected
          										humour, or randomised words</p>
          								</div>
          								<div className="card-footer">
          									<button className="btn btn-primary">Read More</button>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-4">
          						<div className="card">
          							<div className="flex-wrap justify-between flex card-header">
          								<div className="card-title">
          									Card With Close Button
          								</div>
          								<a href="javascript:void(0);" data-bs-toggle="card-remove">
          									<i className="text-lg fa-solid fa-xmark"></i>
          								</a>
          							</div>
          							<div className="card-body">
          								<h6 className="font-semibold card-text">Closed Card</h6>
          								<p className="mb-0 card-text">There are many variations of passages of Lorem Ipsum
          									available, but the majority have suffered alteration in some form, by injected
          									humour, or randomised words</p>
          							</div>
          							<div className="card-footer">
          								<button className="btn btn-primary">Read More</button>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-4">
          						<div className="card">
          							<div className="flex-wrap justify-between flex card-header">
          								<div className="card-title">
          									Card With Fullscreen Button
          								</div>
          								<a href="javascript:void(0);" data-bs-toggle="card-fullscreen">
          									<i className="fa-solid fa-expand"></i>
          								</a>
          							</div>
          							<div className="card-body">
          								<h6 className="font-semibold card-text">FullScreen Card</h6>
          								<p className="mb-0 card-text">There are many variations of passages of Lorem Ipsum
          									available, but the majority have suffered alteration in some form, by injected
          									humour, or randomised words</p>
          							</div>
          							<div className="card-footer">
          								<button className="btn btn-primary">Read More</button>
          							</div>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<div className="row">
          					<div className="col-xxl-6 col-xl-12">
          						<h6 className="mb-3">Using Utilities:</h6>
          						<div className="row">
          							<div className="col-xl-6">
          								<div className="w-3/4 card">
          									<div className="card-header">
          										<div className="card-title">Using Width 75%</div>
          									</div>
          									<div className="card-body">
          										<div className="card-text">
          											Lorem ipsum dolor sit amet consectetur adipisicing elit. Id nostrum omnis
          											excepturi consequatur molestiae
          										</div>
          									</div>
          									<div className="card-footer">
          										<a href="javascript:void(0);" className="grid btn btn-primary">Button</a>
          									</div>
          								</div>
          							</div>
          							<div className="col-xl-6">
          								<div className="w-1/2 card">
          									<div className="card-header">
          										<div className="card-title">Using Width 50%</div>
          									</div>
          									<div className="card-body">
          										<div className="card-text">
          											Lorem ipsum dolor sit amet consectetur adipisicing elit
          										</div>
          									</div>
          									<div className="card-footer">
          										<a href="javascript:void(0);" className="grid btn btn-primary">Button</a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-6 col-xl-12">
          						<h6 className="mb-3">Navigation:</h6>
          						<div className="row">
          							<div className="col-xl-6">
          								<div className="text-center card">
          									<div className="card-header">
          										<ul className="ms-1 nav nav-tabs card-header-tabs">
          											<li className="nav-item">
          												<a className="nav-link active" aria-current="true"
          													href="javascript:void(0);">Active</a>
          											</li>
          											<li className="nav-item">
          												<a className="nav-link" href="javascript:void(0);">Link</a>
          											</li>
          											<li className="nav-item">
          												<a className="nav-link disabled">Disabled</a>
          											</li>
          										</ul>
          									</div>
          									<div className="card-body">
          										<h6 className="font-semibold card-title">Special title treatment</h6>
          										<p className="card-text">With supporting text below as a natural lead-in to
          											additional content.</p>
          										<a href="javascript:void(0);" className="btn btn-primary">Go somewhere</a>
          									</div>
          								</div>
          							</div>
          							<div className="col-xl-6">
          								<div className="text-center card">
          									<div className="card-header">
          										<ul className="ms-1 nav nav-pills card-header-pills">
          											<li className="nav-item">
          												<a className="nav-link active" href="javascript:void(0);">Active</a>
          											</li>
          											<li className="nav-item">
          												<a className="nav-link" href="javascript:void(0);">Link</a>
          											</li>
          											<li className="nav-item">
          												<a className="nav-link disabled">Disabled</a>
          											</li>
          										</ul>
          									</div>
          									<div className="card-body">
          										<h6 className="font-semibold card-title">Special title treatment</h6>
          										<p className="card-text">With supporting text below as a natural lead-in to
          											additional content.</p>
          										<a href="javascript:void(0);" className="btn btn-primary">Go somewhere</a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<h6 className="mb-3">Image Caps:</h6>
          				<div className="row">
          					<div className="col-xl-4">
          						<div className="card">
          							<img src="/assets/img/img-01.jpg" className="card-img-top" alt="..." />
          							<div className="card-body">
          								<h6 className="font-semibold card-title">Image caps are widely used in Blog's</h6>
          								<p className="mb-3 text-gray-500 card-text">But I must explain to you how all this mistaken
          									idea of denouncing pleasure and praising pain was born and I will give you a
          									complete account of the system, and expound the actual teachings.</p>
          								<p className="mb-0 card-text"><small>Last updated 3 mins ago</small></p>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-4">
          						<div className="card">
          							<div className="card-body">
          								<h6 className="font-semibold card-title">Image caps are widely used in Blog's</h6>
          								<p className="mb-3 text-gray-500 card-text">But I must explain to you how all this mistaken
          									idea of denouncing pleasure and praising pain was born and I will give you a
          									complete account of the system, and expound.</p>
          								<p className="mb-0 card-text"><small>Last updated 3 mins ago</small></p>
          							</div>
          							<img src="/assets/img/img-02.jpg" className="card-img-bottom" alt="..." />
          						</div>
          					</div>
          					<div className="col-xl-4">
          						<div className="card">
          							<div className="card-body">
          								<h6 className="mb-1 font-semibold card-title">Image caps are widely used in Blog's</h6>
          								<p className="mb-1 text-gray-500 card-text">This is a wider card with supporting text below as
          									a natural lead-in to additional content. This content is a little bit longer.</p>
          							</div>
          							<img src="/assets/img/img-2.jpg" className="rounded-none card-img" alt="..." />
          							<div className="card-body">
          								<p className="mb-0 card-text"><small>Last updated 3 mins ago</small></p>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-4">
          						<div className="card">
          							<div className="card-header">
          								<div className="card-title">Image caps are widely used in Blog's</div>
          							</div>
          							<div className="card-body">
          								<p className="mb-1 text-gray-500 card-text">This is a wider card with supporting text below as
          									a natural lead-in to additional content. This content is a little bit longer.</p>
          							</div>
          							<img src="/assets/img/img-04.jpg" className="rounded-none card-img" alt="..." />
          							<div className="card-footer">
          								<p className="mb-0 card-text"><small>Last updated 3 mins ago</small></p>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-4">
          						<div className="card">
          							<img src="/assets/img/img-05.jpg" className="card-img-top" alt="..." />
          							<div className="card-header">
          								<div className="card-title">Image caps are widely used in Blog's</div>
          							</div>
          							<div className="card-body">
          								<p className="mb-1 text-gray-500 card-text">This is a wider card with supporting text below as
          									a natural lead-in to additional content. This content is a little bit longer.</p>
          							</div>
          							<div className="card-footer">
          								<p className="mb-0 card-text"><small>Last updated 3 mins ago</small></p>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-4">
          						<div className="card">
          							<div className="card-header">
          								<div className="card-title">Image caps are widely used in Blog's</div>
          							</div>
          							<div className="card-body">
          								<p className="mb-1 text-gray-500 card-text">This is a wider card with supporting text below as
          									a natural lead-in to additional content. This content is a little bit longer.</p>
          							</div>
          							<div className="card-footer">
          								<p className="mb-0 card-text"><small>Last updated 3 mins ago</small></p>
          							</div>
          							<img src="/assets/img/img-1.jpg" className="card-img-bottom" alt="..." />
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<h6 className="mb-3">Image Overlays:</h6>
          				<div className="row">
          					<div className="col-xl-4">
          						<div className="card overlay-card">
          							<img src="/assets/img/img-2.jpg" className="card-img" alt="..." />
          							<div className="p-0 flex flex-col card-img-overlay">
          								<div className="card-header">
          									<div className="card-title text-fixed-white">
          										Image Overlays Are Awesome!
          									</div>
          								</div>
          								<div className="card-body text-fixed-white">
          									<div className="mb-2 card-text">There are many variations of passages of Lorem Ipsum
          										available, but the majority have suffered alteration in some form, by injected
          										humour, or randomised words which don't look even.</div>
          									<div className="card-text">Last updated 3 mins ago</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-4">
          						<div className="card overlay-card">
          							<img src="/assets/img/img-3.jpg" className="card-img" alt="..." />
          							<div className="p-0 flex flex-col card-img-overlay over-content-bottom">
          								<div className="card-body text-fixed-white">
          									<div className="card-text text-fixed-white">
          										Image Overlays Are Awesome!
          									</div>
          									<div className="mb-2 card-text">There are many variations of passages of Lorem Ipsum
          										available, but the majority have suffered alteration in some form, by injected
          										humour, or randomised words which don't look even.</div>
          									<div className="card-text">Last updated 3 mins ago</div>
          								</div>
          								<div className="card-footer text-fixed-white">Last updated 3 mins ago</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-4">
          						<div className="card overlay-card">
          							<img src="/assets/img/img-4.jpg" className="card-img" alt="..." />
          							<div className="p-0 flex flex-col card-img-overlay">
          								<div className="card-header">
          									<div className="card-title text-fixed-white">
          										Image Overlays Are Awesome!
          									</div>
          								</div>
          								<div className="card-body text-fixed-white">
          									<div className="card-text">There are many variations of passages of Lorem Ipsum
          										available, but the majority have suffered alteration in some form, by injected
          										humour, or randomised words which don't look even.</div>
          								</div>
          								<div className="card-footer text-fixed-white">Last updated 3 mins ago</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<h6 className="mb-3">Horizontal Cards:</h6>
          				<div className="row">
          					<div className="col-xl-4">
          						<div className="card">
          							<div className="row g-0">
          								<div className="col-md-4">
          									<img src="/assets/img/img-05.jpg"
          										className="h-full w-full img-fluid rounded-start object-fit-cover" alt="..." />
          								</div>
          								<div className="col-md-8">
          									<div className="card-header">
          										<div className="card-title">Horizontal Cards</div>
          									</div>
          									<div className="card-body">
          										<h6 className="font-semibold card-title">Horizontal cards are awesome!</h6>
          										<p className="card-text">This is a wider card with supporting text below as a
          											natural lead-in to additional content. This content is a little bit longer.
          										</p>
          									</div>
          									<div className="card-footer">
          										<p className="card-text"><small className="text-gray-500">Last updated 3 mins ago</small>
          										</p>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-4">
          						<div className="card">
          							<div className="row g-0">
          								<div className="col-md-8">
          									<div className="card-header">
          										<div className="card-title">Horizontal Cards</div>
          									</div>
          									<div className="card-body">
          										<h6 className="font-semibold card-title">Horizontal cards are awesome!</h6>
          										<p className="mb-3 card-text">This is a wider card with suppo rting text below as a
          											natural lead-in to additional content. This content is a little bit longer.
          										</p>
          										<p className="card-text"><small className="text-gray-500">Last updated 3 mins ago</small>
          										</p>
          									</div>
          								</div>
          								<div className="col-md-4">
          									<img src="/assets/img/img-01.jpg"
          										className="h-full w-full img-fluid rounded-end object-fit-cover" alt="..." />
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-4">
          						<div className="card">
          							<div className="row g-0">
          								<div className="col-md-8">
          									<div className="card-body">
          										<h6 className="mb-2 font-semibold card-title">Horizontal Cards</h6>
          										<div className="mb-3 card-title">Horizontal cards are awesome!</div>
          										<p className="card-text">This is a wider card with supporting text below as a
          											natural lead-in to additional content. This content is a little bit longer.
          										</p>
          									</div>
          									<div className="card-footer">
          										<p className="card-text"><small className="text-gray-500">Last updated 3 mins ago</small>
          										</p>
          									</div>
          								</div>
          								<div className="col-md-4">
          									<img src="/assets/img/img-02.jpg"
          										className="h-full w-full img-fluid rounded-end object-fit-cover" alt="..." />
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<h6 className="mb-3">Background Colored Cards:</h6>
          				<div className="row">
          					<div className="col-xl-3">
          						<div className="card card-bg-primary">
          							<div className="card-body">
          								<div className="flex items-center w-full">
          									<div className="me-2">
          										<span className="avatar avatar-rounded">
          											<img src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          										</span>
          									</div>
          									<div className="">
          										<div className="text-base font-semibold">Adam Smith</div>
          										<p className="mb-0 text-xs text-fixed-white op-7">Finished by today</p>
          									</div>
          									<div className="ms-auto">
          										<a href="javascript:void(0);" className="text-fixed-white"><i
          												className="fa-solid fa-ellipsis-vertical"></i></a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="card card-bg-secondary">
          							<div className="card-body">
          								<div className="flex items-center w-full">
          									<div className="me-2">
          										<span className="avatar avatar-rounded">
          											<img src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          										</span>
          									</div>
          									<div className="">
          										<div className="text-base font-semibold">Elisha Corner</div>
          										<p className="mb-0 text-xs text-fixed-white op-7">Completed 24 days back</p>
          									</div>
          									<div className="ms-auto">
          										<a href="javascript:void(0);" className="text-fixed-white"><i
          												className="fa-solid fa-ellipsis-vertical"></i></a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="card card-bg-warning">
          							<div className="card-body">
          								<div className="flex items-center w-full">
          									<div className="me-2">
          										<span className="avatar avatar-rounded">
          											<img src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          										</span>
          									</div>
          									<div className="">
          										<div className="text-base font-semibold">Sarah Alina</div>
          										<p className="mb-0 text-xs text-fixed-white op-7">Completed today</p>
          									</div>
          									<div className="ms-auto">
          										<a href="javascript:void(0);" className="text-fixed-white"><i
          												className="fa-solid fa-ellipsis-vertical"></i></a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="card card-bg-info">
          							<div className="card-body">
          								<div className="flex items-center w-full">
          									<div className="me-2">
          										<span className="avatar avatar-rounded">
          											<img src="/assets/img/profiles/avatar-07.jpg" alt="img" />
          										</span>
          									</div>
          									<div className="">
          										<div className="text-base font-semibold">Monica Karen</div>
          										<p className="mb-0 text-xs text-fixed-white op-7">Pending from 4 days</p>
          									</div>
          									<div className="ms-auto">
          										<a href="javascript:void(0);" className="text-fixed-white"><i
          												className="fa-solid fa-ellipsis-vertical"></i></a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="card card-bg-success">
          							<div className="card-body">
          								<div className="flex items-center w-full">
          									<div className="me-2">
          										<span className="avatar avatar-rounded">
          											<img src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          										</span>
          									</div>
          									<div className="">
          										<div className="text-base font-semibold">Samantha sid</div>
          										<p className="mb-0 text-xs text-fixed-white op-7">In leave for 1 month</p>
          									</div>
          									<div className="ms-auto">
          										<a href="javascript:void(0);" className="text-fixed-white"><i
          												className="fa-solid fa-ellipsis-vertical"></i></a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="card card-bg-danger">
          							<div className="card-body">
          								<div className="flex items-center w-full">
          									<div className="me-2">
          										<span className="avatar avatar-rounded">
          											<img src="/assets/img/profiles/avatar-04.jpg" alt="img" />
          										</span>
          									</div>
          									<div className="">
          										<div className="text-base font-semibold">Sebastien steyn</div>
          										<p className="mb-0 text-xs text-fixed-white op-7">Completed by Tomorrow</p>
          									</div>
          									<div className="ms-auto">
          										<a href="javascript:void(0);" className="text-fixed-white"><i
          												className="fa-solid fa-ellipsis-vertical"></i></a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="card card-bg-light">
          							<div className="card-body">
          								<div className="flex items-center w-full">
          									<div className="me-2">
          										<span className="avatar avatar-rounded">
          											<img src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          										</span>
          									</div>
          									<div className="">
          										<div className="text-base font-semibold">Jacob Smith</div>
          										<p className="mb-0 text-xs text-gray-500 op-7">Finished by 24,Nov</p>
          									</div>
          									<div className="ms-auto">
          										<a href="javascript:void(0);" className="text-default"><i
          												className="fa-solid fa-ellipsis-vertical"></i></a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="card card-bg-dark">
          							<div className="card-body">
          								<div className="flex items-center w-full">
          									<div className="me-2">
          										<span className="avatar avatar-rounded">
          											<img src="/assets/img/profiles/avatar-06.jpg" alt="img" />
          										</span>
          									</div>
          									<div className="">
          										<div className="text-white text-base font-semibold">Pope Adam</div>
          										<p className="mb-0 text-white text-xs op-7">Completed on 24,may</p>
          									</div>
          									<div className="ms-auto">
          										<a href="javascript:void(0);" className="text-white"><i
          												className="fa-solid fa-ellipsis-vertical"></i></a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<h6 className="mb-3">Colored Border Cards:</h6>
          				<div className="row">
          					<div className="col-xl-3">
          						<div className="border card border-primary">
          							<div className="card-body">
          								<p className="mb-2 text-sm font-semibold lh-1">Home Page Design
          								</p>
          								<div className="flex-wrap mb-4 flex gap-2">
          									<span className="badge bg-primary-transparent">Framework</span>
          									<span className="badge bg-secondary-transparent">Angular</span>
          									<span className="badge bg-info-transparent">Php</span>
          								</div>
          								<div className="avatar-list-stacked">
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          									</span>
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          									</span>
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          									</span>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="border card border-secondary">
          							<div className="card-body">
          								<p className="mb-2 text-sm font-semibold lh-1">Landing Page Design</p>
          								<div className="flex-wrap mb-4 flex gap-2">
          									<span className="badge bg-danger-transparent">Laravel</span>
          									<span className="badge bg-info-transparent">Codeignitor</span>
          									<span className="badge bg-success-transparent">Php</span>
          								</div>
          								<div className="avatar-list-stacked">
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-04.jpg" alt="img" />
          									</span>
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          									</span>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="border card border-warning">
          							<div className="card-body">
          								<p className="mb-2 text-sm font-semibold lh-1">Update New Project</p>
          								<div className="flex-wrap mb-4 flex gap-2">
          									<span className="badge bg-warning-transparent">Html</span>
          									<span className="badge bg-secondary-transparent">Bootstrap</span>
          									<span className="badge bg-info-transparent">React</span>
          								</div>
          								<div className="avatar-list-stacked">
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-06.jpg" alt="img" />
          									</span>
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-07.jpg" alt="img" />
          									</span>
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-08.jpg" alt="img" />
          									</span>
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-09.jpg" alt="img" />
          									</span>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="border card border-info">
          							<div className="card-body">
          								<p className="mb-2 text-sm font-semibold lh-1">New Project Discussion</p>
          								<div className="flex-wrap mb-4 flex gap-2">
          									<span className="badge bg-info-transparent">React</span>
          									<span className="badge bg-primary-transparent">Typescript</span>
          								</div>
          								<div className="avatar-list-stacked">
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-10.jpg" alt="img" />
          									</span>
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          									</span>
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-12.jpg" alt="img" />
          									</span>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="border card border-danger">
          							<div className="card-body">
          								<p className="mb-2 text-sm font-semibold lh-1">Recent Projects Testing</p>
          								<div className="flex-wrap mb-4 flex gap-2">
          									<span className="badge bg-primary-transparent">Ui</span>
          									<span className="badge bg-secondary-transparent">Angular</span>
          									<span className="badge bg-info-transparent">Java</span>
          								</div>
          								<div className="avatar-list-stacked">
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-13.jpg" alt="img" />
          									</span>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="border card border-success">
          							<div className="card-body">
          								<p className="mb-2 text-sm font-semibold lh-1">About Us Page redesign</p>
          								<div className="flex-wrap mb-4 flex gap-2">
          									<span className="badge bg-danger-transparent">Html</span>
          									<span className="badge bg-warning-transparent">Symphony</span>
          									<span className="badge bg-success-transparent">Php</span>
          								</div>
          								<div className="avatar-list-stacked">
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          									</span>
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          									</span>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="border card border-light">
          							<div className="card-body">
          								<p className="mb-2 text-sm font-semibold lh-1">New Employees</p>
          								<div className="flex-wrap mb-4 flex gap-2">
          									<span className="badge bg-warning-transparent">Html</span>
          									<span className="badge bg-info-transparent">Cake Php</span>
          									<span className="badge bg-success-transparent">React</span>
          								</div>
          								<div className="avatar-list-stacked">
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          									</span>
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-17.jpg" alt="img" />
          									</span>
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-18.jpg" alt="img" />
          									</span>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="border card border-dark">
          							<div className="card-body">
          								<p className="mb-2 text-sm font-semibold lh-1">Terminated Employees</p>
          								<div className="flex-wrap mb-4 flex gap-2">
          									<span className="badge bg-primary-transparent">Angular</span>
          								</div>
          								<div className="avatar-list-stacked">
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          									</span>
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          									</span>
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          									</span>
          									<span className="avatar avatar-sm avatar-rounded">
          										<img src="/assets/img/profiles/avatar-04.jpg" alt="img" />
          									</span>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<h6 className="mb-3">Card Groups With Footer:</h6>
          				<div className="row">
          					<div className="col-xl-12">
          						<div className="card-group">
          							<div className="card">
          								<img src="/assets/img/img-01.jpg" className="card-img-top" alt="..." />
          								<div className="card-body">
          									<h6 className="font-semibold card-title">Delecious food is a blessing!</h6>
          									<p className="card-text">This is a wider card with supporting text below as
          										a
          										natural lead-in to additional content. This content is a little bit
          										longer.</p>
          								</div>
          								<div className="card-footer">
          									<small className="text-gray-500">Last updated 3 mins ago</small>
          								</div>
          							</div>
          							<div className="card">
          								<img src="/assets/img/img-02.jpg" className="card-img-top" alt="..." />
          								<div className="card-body">
          									<h6 className="font-semibold card-title">Is office the best place to earn knowledge?</h6>
          									<p className="card-text">This card has supporting text below as a natural
          										lead-in to additional content.</p>
          								</div>
          								<div className="card-footer">
          									<small className="text-gray-500">Last updated 3 mins ago</small>
          								</div>
          							</div>
          							<div className="card">
          								<img src="/assets/img/img-03.jpg" className="card-img-top" alt="..." />
          								<div className="card-body">
          									<h6 className="font-semibold card-title">Writing is an art.</h6>
          									<p className="card-text">This is a wider card with supporting text below as
          										a
          										natural lead-in to additional content. This card has even longer
          										content
          										than the first to show that equal height action.</p>
          								</div>
          								<div className="card-footer">
          									<small className="text-gray-500">Last updated 3 mins ago</small>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<h6 className="mb-3">Cards With Link:</h6>
          				<div className="row">
          					<div className="col-xxl-3 col-xl-12">
          						<div className="card">
          							<a href="javascript:void(0);" className="card-anchor"></a>
          							<img src="/assets/img/img-1.jpg" className="card-img-top" alt="..." />
          							<div className="card-body">
          								<h6 className="mb-0 font-semibold card-title">Forests are Awesome.</h6>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-6 col-xl-6">
          						<div className="row">
          							<div className="col-xxl-12 col-xl-12">
          								<div className="card card-bg-primary">
          									<a href="javascript:void(0);" className="card-anchor"></a>
          									<div className="card-body">
          										<blockquote className="mb-0 text-center blockquote">
          											<h6 className="text-fixed-white">The best and most beautiful things in the world
          												cannot be seen or even touched — they must be felt with the heart..</h6>
          											<footer className="mt-3 text-sm blockquote-footer text-fixed-white op-7">Someone
          												famous as <cite title="Source Title">-Helen Keller</cite></footer>
          										</blockquote>
          									</div>
          								</div>
          							</div>
          							<div className="col-xxl-5 col-xl-12">
          								<div className="card">
          									<a href="javascript:void(0);" className="card-anchor"></a>
          									<div className="card-body">
          										<div className="flex items-center">
          											<div className="me-3">
          												<span className="avatar avatar-md">
          													<img src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          												</span>
          											</div>
          											<div>
          												<p className="mb-0 text-sm font-semibold card-text">Atharva Simon.</p>
          												<div className="mb-0 text-xs text-gray-500 card-title">Correspondent Professor
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="border card border-info">
          									<a href="javascript:void(0);" className="card-anchor"></a>
          									<div className="card-body">
          										<div className="flex items-center">
          											<div className="me-3">
          												<span className="avatar avatar-xl">
          													<img src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          												</span>
          											</div>
          											<div>
          												<p className="mb-1 text-blue-600 text-sm font-semibold card-text">Alicia Keys.</p>
          												<div className="mb-1 text-xs card-title">Department Of Commerce</div>
          												<div className="mb-0 text-gray-500 card-title fs-11">24 Years, Female</div>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="col-xxl-7 col-xl-12">
          								<div className="card">
          									<a href="javascript:void(0);" className="card-anchor"></a>
          									<div className="row g-0">
          										<div className="col-md-8">
          											<div className="card-body">
          												<h6 className="mb-2 font-semibold card-title">Fox is Beautiful ?</h6>
          												<p className="mb-0 card-text">This is a wild animal with supporting tactics
          													and are very efficient at kill,they are very Dangerous.</p>
          												<p className="mb-0 card-text">
          													Fox lives mainly in forests and are well known for their hunting
          													skills.
          												</p>
          											</div>
          											<div className="card-footer">
          												<p className="card-text"><small className="text-gray-500">Last updated 3 mins
          														ago</small></p>
          											</div>
          										</div>
          										<div className="col-md-4">
          											<img src="/assets/img/img-5.jpg"
          												className="h-full img-fluid rounded-end object-fit-cover" alt="..." />
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-xl-6">
          						<div className="card">
          							<a href="javascript:void(0);" className="card-anchor"></a>
          							<img src="/assets/img/img-4.jpg" className="card-img-top" alt="..." />
          							<div className="card-body">
          								<h6 className="font-semibold card-title">Most tropical areas are suitable</h6>
          								<p className="card-text"> If you are going to use a passage of Lorem Ipsum, you need to be
          									sure there isn't anything embarrassing hidden in the middle of text.</p>
          							</div>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<h6 className="mb-3">Grid Cards:</h6>
          				<div className="row">
          					<div className="col-xl-12">
          						<div className="row row-cols-1 row-cols-md-4 g-4">
          							<div className="col">
          								<div className="card">
          									<img src="/assets/img/img-01.jpg" className="card-img-top" alt="..." />
          									<div className="card-body">
          										<h6 className="font-semibold card-title">Morphology of a typical fruit.</h6>
          										<p className="card-text"> If you are going to use a passage of Lorem Ipsum, you need
          											to be sure there isn't anything embarrassing hidden in the middle of text.
          										</p>
          									</div>
          								</div>
          							</div>
          							<div className="col">
          								<div className="card">
          									<img src="/assets/img/img-02.jpg" className="card-img-top" alt="..." />
          									<div className="card-body">
          										<h6 className="font-semibold card-title">Research improves ability & agility !</h6>
          										<p className="card-text"> If you are going to use a passage of Lorem Ipsum, you need
          											to be sure there isn't anything embarrassing hidden in the middle of text.
          										</p>
          									</div>
          								</div>
          							</div>
          							<div className="col">
          								<div className="card">
          									<img src="/assets/img/img-03.jpg" className="card-img-top" alt="..." />
          									<div className="card-body">
          										<h6 className="font-semibold card-title">Most tropical areas are suitable</h6>
          										<p className="card-text"> If you are going to use a passage of Lorem Ipsum, you need
          											to be sure there isn't anything embarrassing hidden in the middle of text.
          										</p>
          									</div>
          								</div>
          							</div>
          							<div className="col">
          								<div className="card">
          									<img src="/assets/img/img-04.jpg" className="card-img-top" alt="..." />
          									<div className="card-body">
          										<h6 className="font-semibold card-title">Are They seasonal fruits ?</h6>
          										<p className="card-text"> If you are going to use a passage of Lorem Ipsum, you need
          											to be sure there isn't anything embarrassing hidden in the middle of text.
          										</p>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				
          
          			</div>
          
          			<div className="bg-white p-3 hidden sm:flex items-center justify-between border-t footer">
          				<p className="mb-0">2014 - 2025 &copy; SmartHR.</p>
          				<p>Designed &amp; Developed By <a href="javascript:void(0);" className="text-primary">Dreams</a></p>
          			</div>
          			
          		</div>
        </div>
      </div>
    </MainWrapper>
  );
}
