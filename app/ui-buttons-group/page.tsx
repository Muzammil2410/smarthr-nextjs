import { MainWrapper } from "@/components/layout/main-wrapper";

export default function UiButtonsGroupPage() {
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
          																<li><a href="/ui-buttons-group" className="active">Button Group</a></li>
          																<li><a href="/ui-breadcrumb">Breadcrumb</a></li>
          																<li><a href="/ui-cards">Card</a></li>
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
          										<li><a href="/ui-buttons-group" className="active">Button Group</a></li>
          										<li><a href="/ui-breadcrumb">Breadcrumb</a></li>
          										<li><a href="/ui-cards">Card</a></li>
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
          												<li><a href="/ui-buttons-group" className="active">Button Group</a></li>
          												<li><a href="/ui-breadcrumb">Breadcrumb</a></li>
          												<li><a href="/ui-cards">Card</a></li>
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
          											<li><a href="/ui-buttons-group" className="active">Button Group</a></li>
          											<li><a href="/ui-breadcrumb">Breadcrumb</a></li>
          											<li><a href="/ui-cards">Card</a></li>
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
          												<li><a href="/ui-buttons-group" className="active">Button Group</a></li>
          												<li><a href="/ui-breadcrumb">Breadcrumb</a></li>
          												<li><a href="/ui-cards">Card</a></li>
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
          						<h3>Buttons Group</h3>
          					</div>
          				</div>
          				<div className="row">
          					<div className="col-12">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Basic button group</h5>
          							</div>
          							<div className="card-body btn-group-showcase">
          								<div className="row g-3">
          									<div className="col-xxl-3 col-md-6 col-sm-12">
          										<div className="btn-group" role="group" aria-label="Basic example">
          											<button className="btn btn-primary" type="button">Left</button>
          											<button className="btn btn-primary" type="button">Middle</button>
          											<button className="btn btn-primary" type="button">Right</button>
          										</div>
          									</div>
          									<div className="col-xxl-3 col-md-6 col-sm-12">
          										<div className="btn-group" role="group" aria-label="Basic example">
          											<button className="btn btn-secondary" type="button">Left</button>
          											<button className="btn btn-secondary" type="button">Middle</button>
          											<button className="btn btn-secondary" type="button">Right</button>
          										</div>
          									</div>
          									<div className="col-xxl-3 col-md-6 col-sm-12">
          										<div className="btn-group" role="group" aria-label="Basic example">
          											<button className="btn btn-success" type="button">Left</button>
          											<button className="btn btn-success" type="button">Middle</button>
          											<button className="btn btn-success" type="button">Right</button>
          										</div>
          									</div>
          									<div className="col-xxl-3 col-md-6 col-sm-12">
          										<div className="btn-group" role="group" aria-label="Basic example">
          											<button className="btn btn-info" type="button">Left</button>
          											<button className="btn btn-info" type="button">Middle</button>
          											<button className="btn btn-info" type="button">Right</button>
          										</div>
          									</div>
          									<div className="col-xxl-3 col-md-6 col-sm-12">
          										<div className="btn-group" role="group" aria-label="Basic example">
          											<button className="btn btn-warning" type="button">Left</button>
          											<button className="btn btn-warning" type="button">Middle</button>
          											<button className="btn btn-warning" type="button">Right</button>
          										</div>
          									</div>
          									<div className="col-xxl-3 col-md-6 col-sm-12">
          										<div className="btn-group" role="group" aria-label="Basic example">
          											<button className="btn btn-danger" type="button">Left</button>
          											<button className="btn btn-danger" type="button">Middle</button>
          											<button className="btn btn-danger" type="button">Right</button>
          										</div>
          									</div>
          									<div className="col-xxl-3 col-md-6 col-sm-12">
          										<div className="btn-group" role="group" aria-label="Basic example">
          											<button className="btn btn-light" type="button">Left</button>
          											<button className="btn btn-light" type="button">Middle</button>
          											<button className="btn btn-light" type="button">Right</button>
          										</div>
          									</div>
          									<div className="col-xxl-3 col-md-6 col-sm-12 button-group-mb-sm">
          										<div className="btn-group" role="group" aria-label="Basic example">
          											<button className="btn btn-dark" type="button">Left</button>
          											<button className="btn btn-dark" type="button">Middle</button>
          											<button className="btn btn-dark" type="button">Right</button>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-12">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Outline button group</h5>
          							</div>
          							<div className="card-body btn-group-showcase">
          								<div className="row g-3">
          									<div className="col-xxl-3 col-md-6 col-sm-12">
          										<div className="btn-group" role="group" aria-label="Basic example">
          											<button className="btn btn-outline-primary" type="button">Left</button>
          											<button className="btn btn-outline-primary" type="button">Middle</button>
          											<button className="btn btn-outline-primary" type="button">Right</button>
          										</div>
          									</div>
          									<div className="col-xxl-3 col-md-6 col-sm-12">
          										<div className="btn-group" role="group" aria-label="Basic example">
          											<button className="btn btn-outline-secondary" type="button">Left</button>
          											<button className="btn btn-outline-secondary" type="button">Middle</button>
          											<button className="btn btn-outline-secondary" type="button">Right</button>
          										</div>
          									</div>
          									<div className="col-xxl-3 col-md-6 col-sm-12">
          										<div className="btn-group" role="group" aria-label="Basic example">
          											<button className="btn btn-outline-success" type="button">Left</button>
          											<button className="btn btn-outline-success" type="button">Middle</button>
          											<button className="btn btn-outline-success" type="button">Right</button>
          										</div>
          									</div>
          									<div className="col-xxl-3 col-md-6 col-sm-12">
          										<div className="btn-group" role="group" aria-label="Basic example">
          											<button className="btn btn-outline-info" type="button">Left</button>
          											<button className="btn btn-outline-info" type="button">Middle</button>
          											<button className="btn btn-outline-info" type="button">Right</button>
          										</div>
          									</div>
          									<div className="col-xxl-3 col-md-6 col-sm-12">
          										<div className="btn-group" role="group" aria-label="Basic example">
          											<button className="btn btn-outline-warning" type="button">Left</button>
          											<button className="btn btn-outline-warning" type="button">Middle</button>
          											<button className="btn btn-outline-warning" type="button">Right</button>
          										</div>
          									</div>
          									<div className="col-xxl-3 col-md-6 col-sm-12">
          										<div className="btn-group" role="group" aria-label="Basic example">
          											<button className="btn btn-outline-danger" type="button">Left</button>
          											<button className="btn btn-outline-danger" type="button">Middle</button>
          											<button className="btn btn-outline-danger" type="button">Right</button>
          										</div>
          									</div>
          									<div className="col-xxl-3 col-md-6 col-sm-12">
          										<div className="btn-group" role="group" aria-label="Basic example">
          											<button className="btn btn-outline-light txt-dark" type="button">Left</button>
          											<button className="btn btn-outline-light txt-dark" type="button">Middle</button>
          											<button className="btn btn-outline-light txt-dark" type="button">Right</button>
          										</div>
          									</div>
          									<div className="col-xxl-3 col-md-6 col-sm-12 button-group-mb-sm">
          										<div className="btn-group" role="group" aria-label="Basic example">
          											<button className="btn btn-outline-dark" type="button">Left</button>
          											<button className="btn btn-outline-dark" type="button">Middle</button>
          											<button className="btn btn-outline-dark" type="button">Right</button>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          						<div className="col-12">
          							<div className="card">
          								<div className="card-header">
          									<h5 className="card-title">Edges button group</h5>
          								</div>
          								<div className="card-body btn-group-showcase">
          									<div className="row g-3">
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-pill" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-primary" type="button">Left</button>
          												<button className="btn btn-primary" type="button">Middle</button>
          												<button className="btn btn-primary" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-pill" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-secondary" type="button">Left</button>
          												<button className="btn btn-secondary" type="button">Middle</button>
          												<button className="btn btn-secondary" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-pill" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-success" type="button">Left</button>
          												<button className="btn btn-success" type="button">Middle</button>
          												<button className="btn btn-success" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-pill" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-info" type="button">Left</button>
          												<button className="btn btn-info" type="button">Middle</button>
          												<button className="btn btn-info" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-pill" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-warning" type="button">Left</button>
          												<button className="btn btn-warning" type="button">Middle</button>
          												<button className="btn btn-warning" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-pill" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-danger" type="button">Left</button>
          												<button className="btn btn-danger" type="button">Middle</button>
          												<button className="btn btn-danger" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-pill" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-light" type="button">Left</button>
          												<button className="btn btn-light" type="button">Middle</button>
          												<button className="btn btn-light" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12 button-group-mb-sm">
          											<div className="btn-group btn-group-pill" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-dark" type="button">Left</button>
          												<button className="btn btn-dark" type="button">Middle</button>
          												<button className="btn btn-dark" type="button">Right</button>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          						<div className="col-12">
          							<div className="card">
          								<div className="card-header">
          									<h5 className="card-title">Outline Edges button</h5>
          								</div>
          								<div className="card-body btn-group-showcase">
          									<div className="row g-3">
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-pill" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-outline-primary" type="button">Left</button>
          												<button className="btn btn-outline-primary" type="button">Middle</button>
          												<button className="btn btn-outline-primary" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-pill" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-outline-secondary" type="button">Left</button>
          												<button className="btn btn-outline-secondary" type="button">Middle</button>
          												<button className="btn btn-outline-secondary" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-pill" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-outline-success" type="button">Left</button>
          												<button className="btn btn-outline-success" type="button">Middle</button>
          												<button className="btn btn-outline-success" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-pill" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-outline-info" type="button">Left</button>
          												<button className="btn btn-outline-info" type="button">Middle</button>
          												<button className="btn btn-outline-info" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-pill" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-outline-warning" type="button">Left</button>
          												<button className="btn btn-outline-warning" type="button">Middle</button>
          												<button className="btn btn-outline-warning" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-pill" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-outline-danger" type="button">Left</button>
          												<button className="btn btn-outline-danger" type="button">Middle</button>
          												<button className="btn btn-outline-danger" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-pill" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-outline-light txt-dark"
          													type="button">Left</button>
          												<button className="btn btn-outline-light txt-dark"
          													type="button">Middle</button>
          												<button className="btn btn-outline-light txt-dark"
          													type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12 button-group-mb-sm">
          											<div className="btn-group btn-group-pill" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-outline-dark" type="button">Left</button>
          												<button className="btn btn-outline-dark" type="button">Middle</button>
          												<button className="btn btn-outline-dark" type="button">Right</button>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          						<div className="col-12">
          							<div className="card">
          								<div className="card-header">
          									<h5 className="card-title">Flat button group</h5>
          								</div>
          								<div className="card-body btn-group-showcase">
          									<div className="row g-3">
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-square" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-primary" type="button">Left</button>
          												<button className="btn btn-primary" type="button">Middle</button>
          												<button className="btn btn-primary" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-square" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-secondary" type="button">Left</button>
          												<button className="btn btn-secondary" type="button">Middle</button>
          												<button className="btn btn-secondary" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-square" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-success" type="button">Left</button>
          												<button className="btn btn-success" type="button">Middle</button>
          												<button className="btn btn-success" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-square" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-info" type="button">Left</button>
          												<button className="btn btn-info" type="button">Middle</button>
          												<button className="btn btn-info" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-square" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-warning" type="button">Left</button>
          												<button className="btn btn-warning" type="button">Middle</button>
          												<button className="btn btn-warning" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-square" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-danger" type="button">Left</button>
          												<button className="btn btn-danger" type="button">Middle</button>
          												<button className="btn btn-danger" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-square" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-light" type="button">Left</button>
          												<button className="btn btn-light" type="button">Middle</button>
          												<button className="btn btn-light" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-square" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-dark" type="button">Left</button>
          												<button className="btn btn-dark" type="button">Middle</button>
          												<button className="btn btn-dark" type="button">Right</button>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          						<div className="col-12">
          							<div className="card">
          								<div className="card-header">
          									<h5 className="card-title">Outline flat button</h5>
          								</div>
          								<div className="card-body btn-group-showcase">
          									<div className="row g-3">
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-square" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-outline-primary" type="button">Left</button>
          												<button className="btn btn-outline-primary" type="button">Middle</button>
          												<button className="btn btn-outline-primary" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-square" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-outline-secondary" type="button">Left</button>
          												<button className="btn btn-outline-secondary" type="button">Middle</button>
          												<button className="btn btn-outline-secondary" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-square" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-outline-success" type="button">Left</button>
          												<button className="btn btn-outline-success" type="button">Middle</button>
          												<button className="btn btn-outline-success" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-square" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-outline-info" type="button">Left</button>
          												<button className="btn btn-outline-info" type="button">Middle</button>
          												<button className="btn btn-outline-info" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-square" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-outline-warning" type="button">Left</button>
          												<button className="btn btn-outline-warning" type="button">Middle</button>
          												<button className="btn btn-outline-warning" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-square" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-outline-danger" type="button">Left</button>
          												<button className="btn btn-outline-danger" type="button">Middle</button>
          												<button className="btn btn-outline-danger" type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12">
          											<div className="btn-group btn-group-square" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-outline-light txt-dark"
          													type="button">Left</button>
          												<button className="btn btn-outline-light txt-dark"
          													type="button">Middle</button>
          												<button className="btn btn-outline-light txt-dark"
          													type="button">Right</button>
          											</div>
          										</div>
          										<div className="col-xxl-3 col-md-6 col-sm-12 button-group-mb-sm">
          											<div className="btn-group btn-group-square" role="group"
          												aria-label="Basic example">
          												<button className="btn btn-outline-dark" type="button">Left</button>
          												<button className="btn btn-outline-dark" type="button">Middle</button>
          												<button className="btn btn-outline-dark" type="button">Right</button>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          
          
          
          
          
          
          
          
          
          
          					</div>
          				</div>
          				<div className="row">
          					<div className="col-xl-3">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Default Buttons</h5>
          							</div>
          							<div className="card-body">
          								<div className="btn-group">
          									<button type="button" className="btn btn-primary">Left</button>
          									<button type="button" className="btn btn-primary">Middle</button>
          									<button type="button" className="btn btn-primary">Right</button>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Default Buttons</h5>
          							</div>
          							<div className="card-body">
          								<div className="btn-group">
          									<button type="button" className="btn btn-outline-primary">Left</button>
          									<button type="button" className="btn btn-outline-primary">Middle</button>
          									<button type="button" className="btn btn-outline-primary">Right</button>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Default Buttons</h5>
          							</div>
          							<div className="card-body">
          								<div className="btn-group">
          									<button type="button" className="btn btn-soft-danger btn-outline-danger">Left</button>
          									<button type="button" className="btn btn-soft-danger btn-outline-danger">Middle</button>
          									<button type="button" className="btn btn-soft-danger btn-outline-danger">Right</button>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Default Buttons</h5>
          							</div>
          							<div className="card-body">
          								<div className="btn-group">
          									<button type="button" className="btn btn-soft-danger">Left</button>
          									<button type="button" className="btn btn-soft-danger">Middle</button>
          									<button type="button" className="btn btn-soft-danger">Right</button>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">Mixed styles</div>
          							</div>
          							<div className="card-body">
          								<div className="btn-group" role="group" aria-label="Basic mixed styles example">
          									<button type="button" className="btn btn-danger">Left</button>
          									<button type="button" className="btn btn-warning">Middle</button>
          									<button type="button" className="btn btn-success">Right</button>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Nesting
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="btn-group" role="group" aria-label="Button group with nested dropdown">
          									<button type="button" className="btn btn-primary">1</button>
          									<button type="button" className="btn btn-primary">2</button>
          									<div className="btn-group" role="group">
          										<button type="button" className="btn btn-primary dropdown-toggle"
          											data-bs-toggle="dropdown" aria-expanded="false">
          											Dropdown
          										</button>
          										<ul className="dropdown-menu">
          											<li><a className="dropdown-item" href="#">Dropdown link</a></li>
          											<li><a className="dropdown-item" href="#">Dropdown link</a></li>
          										</ul>
          									</div>
          								</div>
          								<div className="me-2 btn-group">
          									<button className="btn btn-primary"><i className="fa fa-bold"></i></button>
          									<button className="btn btn-secondary"><i className="fa fa fa-italic"></i></button>
          									<button className="btn btn-success"><i className="fa fa-file-image"></i></button>
          									<button className="btn btn-info"><i className="fa fa-paperclip"></i></button>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Checkbox button groups
          								</div>
          
          							</div>
          							<div className="card-body">
          								<div className="btn-group" role="group" aria-label="Basic checkbox toggle button group">
          									<input type="checkbox" className="btn-check" id="btncheck1" />
          									<label className="btn btn-outline-primary" htmlFor="btncheck1">Checkbox 1</label>
          
          									<input type="checkbox" className="btn-check" id="btncheck2" />
          									<label className="btn btn-outline-primary" htmlFor="btncheck2">Checkbox 2</label>
          
          									<input type="checkbox" className="btn-check" id="btncheck3" />
          									<label className="btn btn-outline-primary" htmlFor="btncheck3">Checkbox 3</label>
          								</div>
          							</div>
          
          						</div>
          					</div>
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Radio button groups
          								</div>
          
          							</div>
          							<div className="card-body radio-button-group">
          								<div className="btn-group" role="group" aria-label="Basic radio toggle button group">
          									<input type="radio" className="btn-check" name="btnradio" id="btnradio1" checked />
          									<label className="btn btn-outline-primary" htmlFor="btnradio1">Radio 1</label>
          
          									<input type="radio" className="btn-check" name="btnradio" id="btnradio2" />
          									<label className="btn btn-outline-primary" htmlFor="btnradio2">Radio 2</label>
          
          									<input type="radio" className="btn-check" name="btnradio" id="btnradio3" />
          									<label className="btn btn-outline-primary" htmlFor="btnradio3">Radio 3</label>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				<div className="row">
          					<div className="col-xl-12">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Sizing</h5>
          							</div>
          							<div className="card-body">
          								<div className="mb-3 btn-group btn-group-lg" role="group" aria-label="Large button group">
          									<button type="button" className="btn btn-outline-primary">Left</button>
          									<button type="button" className="btn btn-outline-primary">Middle</button>
          									<button type="button" className="btn btn-outline-primary">Right</button>
          								</div>
          								<br />
          								<div className="mb-3 btn-group" role="group" aria-label="Default button group">
          									<button type="button" className="btn btn-outline-primary">Left</button>
          									<button type="button" className="btn btn-outline-primary">Middle</button>
          									<button type="button" className="btn btn-outline-primary">Right</button>
          								</div>
          								<br />
          								<div className="btn-group btn-group-sm" role="group" aria-label="Small button group">
          									<button type="button" className="btn btn-outline-primary">Left</button>
          									<button type="button" className="btn btn-outline-primary">Middle</button>
          									<button type="button" className="btn btn-outline-primary">Right</button>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Button toolbar
          								</div>
          
          							</div>
          							<div className="card-body">
          								<div className="mb-4 btn-toolbar" role="toolbar" aria-label="Toolbar with button groups">
          									<div className="me-2 my-1 btn-group" role="group" aria-label="First group">
          										<button type="button" className="btn btn-primary">1</button>
          										<button type="button" className="btn btn-primary">2</button>
          										<button type="button" className="btn btn-primary">3</button>
          										<button type="button" className="btn btn-primary">4</button>
          									</div>
          									<div className="me-2 my-1 btn-group" role="group" aria-label="Second group">
          										<button type="button" className="btn btn-secondary">5</button>
          										<button type="button" className="btn btn-secondary">6</button>
          										<button type="button" className="btn btn-secondary">7</button>
          									</div>
          									<div className="my-1 btn-group" role="group" aria-label="Third group">
          										<button type="button" className="btn btn-info">8</button>
          									</div>
          								</div>
          								<div className="mb-3 btn-toolbar" role="toolbar" aria-label="Toolbar with button groups">
          									<div className="me-2 my-1 btn-group" role="group" aria-label="First group">
          										<button type="button" className="btn btn-outline-secondary">1</button>
          										<button type="button" className="btn btn-outline-secondary">2</button>
          										<button type="button" className="btn btn-outline-secondary">3</button>
          										<button type="button" className="btn btn-outline-secondary">4</button>
          									</div>
          									<div className="my-1 input-group">
          										<div className="input-group-text" id="btnGroupAddon">@</div>
          										<input type="text" className="form-control" placeholder="Input group example"
          											aria-label="Input group example" aria-describedby="btnGroupAddon" />
          									</div>
          								</div>
          								<div className="justify-between btn-toolbar" role="toolbar"
          									aria-label="Toolbar with button groups">
          									<div className="my-1 btn-group" role="group" aria-label="First group">
          										<button type="button" className="btn btn-outline-secondary">1</button>
          										<button type="button" className="btn btn-outline-secondary">2</button>
          										<button type="button" className="btn btn-outline-secondary">3</button>
          										<button type="button" className="btn btn-outline-secondary">4</button>
          									</div>
          									<div className="my-1 input-group">
          										<div className="input-group-text" id="btnGroupAddon2">@</div>
          										<input type="text" className="form-control" placeholder="Input group example"
          											aria-label="Input group example" aria-describedby="btnGroupAddon2" />
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Vertical</h5>
          							</div>
          							<div className="card-body">
          								<div className="row gap-2">
          									<div className="col-sm-3">
          										<div className="btn-group-vertical" role="group" aria-label="Vertical button group">
          											<button type="button" className="btn btn-primary">Button</button>
          											<div className="btn-group" role="group">
          												<button type="button" className="btn btn-primary dropdown-toggle"
          													data-bs-toggle="dropdown" aria-expanded="false">
          													Dropdown
          												</button>
          												<ul className="dropdown-menu">
          													<li><a className="dropdown-item" href="#">Dropdown link</a></li>
          													<li><a className="dropdown-item" href="#">Dropdown link</a></li>
          												</ul>
          											</div>
          											<div className="btn-group dropstart" role="group">
          												<button type="button" className="btn btn-primary dropdown-toggle"
          													data-bs-toggle="dropdown" aria-expanded="false">
          													Dropdown
          												</button>
          												<ul className="dropdown-menu">
          													<li><a className="dropdown-item" href="#">Dropdown link</a></li>
          													<li><a className="dropdown-item" href="#">Dropdown link</a></li>
          												</ul>
          											</div>
          											<div className="btn-group dropend" role="group">
          												<button type="button" className="btn btn-primary dropdown-toggle"
          													data-bs-toggle="dropdown" aria-expanded="false">
          													Dropdown
          												</button>
          												<ul className="dropdown-menu">
          													<li><a className="dropdown-item" href="#">Dropdown link</a></li>
          													<li><a className="dropdown-item" href="#">Dropdown link</a></li>
          												</ul>
          											</div>
          											<div className="btn-group dropup" role="group">
          												<button type="button" className="btn btn-primary dropdown-toggle"
          													data-bs-toggle="dropdown" aria-expanded="false">
          													Dropdown
          												</button>
          												<ul className="dropdown-menu">
          													<li><a className="dropdown-item" href="#">Dropdown link</a></li>
          													<li><a className="dropdown-item" href="#">Dropdown link</a></li>
          												</ul>
          											</div>
          										</div>
          									</div>
          									<div className="col-sm-3">
          										<div className="btn-group-vertical" role="group" aria-label="Vertical button group">
          											<button type="button" className="btn btn-primary">Button</button>
          											<button type="button" className="btn btn-primary">Button</button>
          											<button type="button" className="btn btn-primary">Button</button>
          											<button type="button" className="btn btn-primary">Button</button>
          										</div>
          									</div>
          									<div className="col-sm-3">
          										<div className="btn-group-vertical" role="group"
          											aria-label="Vertical radio toggle button group">
          											<input type="radio" className="btn-check" name="vbtn-radio" id="vbtn-radio1"
          												checked />
          											<label className="btn btn-outline-primary" htmlFor="vbtn-radio1">Radio 1</label>
          											<input type="radio" className="btn-check" name="vbtn-radio" id="vbtn-radio2" />
          											<label className="btn btn-outline-primary" htmlFor="vbtn-radio2">Radio 2</label>
          											<input type="radio" className="btn-check" name="vbtn-radio" id="vbtn-radio3" />
          											<label className="btn btn-outline-primary" htmlFor="vbtn-radio3">Radio 3</label>
          										</div>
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
