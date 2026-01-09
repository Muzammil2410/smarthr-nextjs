import { MainWrapper } from "@/components/layout/main-wrapper";

export default function UiSwiperjsPage() {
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
          												<li><a href="/call">Call</a></li>
          												<li><a href="/events">Calendar</a></li>
          												<li><a href="/contacts">Contacts</a></li>
          												<li><a href="/email">Email</a></li>
          												<li><a href="/file-manager">File Manager</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="#">
          												<i className="ti ti-layout-board-split"></i><span>Layouts</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/layout-horizontal">Horizontal</a></li>
          												<li><a href="/layout-detached">Detached</a></li>
          												<li><a href="/layout-modern">Modern</a></li>
          												<li><a href="/layout-two-column">Two Column</a></li>
          												<li><a href="/layout-hovered">Hovered</a></li>
          												<li><a href="/layout-box">Boxed</a></li>
          												<li><a href="/layout-rtl">RTL</a></li>
          												<li><a href="/layout-dark">Dark</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="#">
          												<i className="ti ti-page-break"></i><span>Pages</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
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
          										</li>
          										<li className="submenu">
          											<a href="#" className="active">
          												<i className="ti ti-vector-triangle"></i><span>Extras</span>
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li className="submenu">
          													<a href="#"><span>Content</span> <span
          															className="menu-arrow"></span></a>
          													<ul>
          														<li><a href="/pages">Pages</a></li>
          														<li className="submenu">
          															<a href="javascript:void(0);">
          																Blogs
          																<span className="menu-arrow"></span>
          															</a>
          															<ul>
          																<li><a href="/blog">All Blogs</a></li>
          																<li><a href="/blog-categories">Categories</a></li>
          																<li><a href="/blog-comments">Comments</a></li>
          																<li><a href="/blog-tags">Tags</a></li>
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
          												</li>
          												<li className="submenu">
          													<a href="#">
          														<span>Authentication</span>
          														<span className="menu-arrow"></span>
          													</a>
          													<ul>
          														<li className="submenu"><a href="javascript:void(0);"
          																className="">Login<span className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/login">Cover</a></li>
          																<li><a href="/login-2">Illustration</a></li>
          																<li><a href="/login-3">Basic</a></li>
          															</ul>
          														</li>
          														<li className="submenu"><a href="javascript:void(0);"
          																className="">Register<span className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/register">Cover</a></li>
          																<li><a href="/register-2">Illustration</a></li>
          																<li><a href="/register-3">Basic</a></li>
          															</ul>
          														</li>
          														<li className="submenu"><a href="javascript:void(0);">Forgot
          																Password<span className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/forgot-password">Cover</a></li>
          																<li><a href="/forgot-password-2">Illustration</a>
          																</li>
          																<li><a href="/forgot-password-3">Basic</a></li>
          															</ul>
          														</li>
          														<li className="submenu"><a href="javascript:void(0);">Reset
          																Password<span className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/reset-password">Cover</a></li>
          																<li><a href="/reset-password-2">Illustration</a>
          																</li>
          																<li><a href="/reset-password-3">Basic</a></li>
          															</ul>
          														</li>
          														<li className="submenu"><a href="javascript:void(0);">Email
          																Verification<span className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/email-verification">Cover</a></li>
          																<li><a href="/email-verification-2">Illustration</a>
          																</li>
          																<li><a href="/email-verification-3">Basic</a></li>
          															</ul>
          														</li>
          														<li className="submenu"><a href="javascript:void(0);">2 Step
          																Verification<span className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/two-step-verification">Cover</a></li>
          																<li><a
          																		href="/two-step-verification-2">Illustration</a>
          																</li>
          																<li><a href="/two-step-verification-3">Basic</a>
          																</li>
          															</ul>
          														</li>
          														<li><a href="/lock-screen">Lock Screen</a></li>
          														<li><a href="/404-error">404 Error</a></li>
          														<li><a href="/500-error">500 Error</a></li>
          													</ul>
          												</li>
          												<li className="submenu">
          													<a href="#" className="active">
          														<span>UI Interface</span>
          														<span className="menu-arrow"></span>
          													</a>
          													<ul>
          														<li className="submenu">
          															<a href="javascript:void(0);" className="active">Base UI
          																<span className="menu-arrow"></span>
          															</a>
          															<ul>
          																<li><a href="/ui-alerts">Alerts</a>
          																</li>
          																<li><a href="/ui-accordion">Accordion</a></li>
          																<li><a href="/ui-avatar">Avatar</a></li>
          																<li><a href="/ui-badges">Badges</a>
          																</li>
          																<li><a href="/ui-borders">Border</a></li>
          																<li><a href="/ui-buttons">Buttons</a>
          																</li>
          																<li><a href="/ui-buttons-group">Button Group</a>
          																</li>
          																<li><a href="/ui-breadcrumb">Breadcrumb</a></li>
          																<li><a href="/ui-cards">Card</a></li>
          																<li><a href="/ui-carousel">Carousel</a></li>
          																<li><a href="/ui-colors">Colors</a>
          																</li>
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
          																<li><a href="/ui-swiperjs"  className="active">Swiperjs</a></li>
          															</ul>
          														</li>
          														<li className="submenu">
          															<a href="javascript:void(0);">
          																Advanced UI
          																<span className="menu-arrow"></span>
          															</a>
          															<ul>
          																<li><a href="/ui-ribbon">Ribbon</a></li>
          																<li><a href="/ui-clipboard"
          																	>Clipboard</a></li>
          																<li><a href="/ui-drag-drop">Drag &
          																		Drop</a></li>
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
          																Forms
          																<span className="menu-arrow"></span>
          															</a>
          															<ul>
          																<li className="submenu submenu-two">
          																	<a href="javascript:void(0);">Form Elements<span
          																			className="menu-arrow inside-submenu"></span></a>
          																	<ul>
          																		<li><a href="/form-basic-inputs">Basic
          																				Inputs</a></li>
          																		<li><a href="/form-checkbox-radios">Checkbox
          																				& Radios</a></li>
          																		<li><a href="/form-input-groups">Input
          																				Groups</a></li>
          																		<li><a href="/form-grid-gutters">Grid &
          																				Gutters</a></li>
          																		<li><a href="/form-select">Form Select</a>
          																		</li>
          																		<li><a href="/form-mask">Input Masks</a>
          																		</li>
          																		<li><a href="/form-fileupload">File
          																				Uploads</a></li>
          																	</ul>
          																</li>
          																<li className="submenu submenu-two">
          																	<a href="javascript:void(0);">Layouts<span
          																			className="menu-arrow inside-submenu"></span></a>
          																	<ul>
          																		<li><a href="/form-horizontal">Horizontal
          																				Form</a></li>
          																		<li><a href="/form-vertical">Vertical
          																				Form</a></li>
          																		<li><a href="/form-floating-labels">Floating
          																				Labels</a></li>
          																	</ul>
          																</li>
          																<li><a href="/form-validation">Form Validation</a>
          																</li>
          																<li><a href="/form-select2">Select2</a></li>
          																<li><a href="/form-wizard">Form Wizard</a></li>
          																<li><a href="/form-pickers">Form Picker</a></li>
          															</ul>
          														</li>
          														<li className="submenu">
          															<a href="javascript:void(0);">Tables
          																<span className="menu-arrow"></span></a>
          															<ul>
          																<li><a href="/tables-basic">Basic Tables </a></li>
          																<li><a href="/data-tables">Data Table </a></li>
          															</ul>
          														</li>
          														<li className="submenu">
          															<a href="javascript:void(0);">Charts<span
          																	className="menu-arrow"></span>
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
          															<a href="javascript:void(0);">Icons<span
          																	className="menu-arrow"></span>
          															</a>
          															<ul>
          																<li><a href="/icon-fontawesome">Fontawesome
          																		Icons</a></li>
          																<li><a href="/icon-feather">Feather Icons</a></li>
          																<li><a href="/icon-ionic">Ionic Icons</a></li>
          																<li><a href="/icon-material">Material Icons</a></li>
          																<li><a href="/icon-pe7">Pe7 Icons</a></li>
          																<li><a href="/icon-simpleline">Simpleline Icons</a>
          																</li>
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
          													<a href="javascript:void(0);"><span>Multi
          															Level</span><span className="menu-arrow"></span></a>
          													<ul>
          														<li><a href="javascript:void(0);">Multilevel 1</a></li>
          														<li className="submenu submenu-two"><a
          																href="javascript:void(0);">Multilevel 2<span
          																	className="menu-arrow inside-submenu"></span></a>
          															<ul>
          																<li><a href="javascript:void(0);">Multilevel 2.1</a>
          																</li>
          																<li className="submenu submenu-two submenu-three"><a
          																		href="javascript:void(0);">Multilevel 2.2<span
          																			className="menu-arrow inside-submenu inside-submenu-two"></span></a>
          																	<ul>
          																		<li><a href="javascript:void(0);">Multilevel
          																				2.2.1</a></li>
          																		<li><a href="javascript:void(0);">Multilevel
          																				2.2.2</a></li>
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
          								<a href="#" className="btn btn-menubar" id="btnFullscreen">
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
          								<a href="#" className="relative btn btn-menubar">
          									<i className="ti ti-brand-hipchat"></i>
          									<span
          										className="bg-blue-600 flex items-center justify-center badge rounded-pill header-badge">5</span>
          								</a>
          							</div>
          							<div className="me-1">
          								<a href="#" className="btn btn-menubar" data-bs-toggle="dropdown" aria-expanded="false">
          									<i className="ti ti-message"></i>
          								</a>
          							</div>
          							<div className="me-1 notification_item">
          								<a href="#" className="me-1 relative btn btn-menubar" id="notification_popup">
          									<i className="ti ti-bell"></i>
          									<span className="notification-status-dot"></span>
          								</a>
          								<div className="p-4 dropdown-menu dropdown-menu-end notification-dropdown">
          									<div
          										className="p-0 pb-3 mb-3 flex items-center justify-between border-b">
          										<h4 className="notification-title">Notifications (2)</h4>
          										<div className="flex items-center">
          											<a href="#" className="me-3 text-primary text-base lh-1">Mark all as read</a>
          											<div className="dropdown">
          												<a href="javascript:void(0);" className="bg-white dropdown-toggle"
          													data-bs-toggle="dropdown"><i
          														className="me-1 ti ti-calendar-due"></i>Today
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
          																performance in Math is
          																below the threshold.</p>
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
          																appointment on
          																02:00 PM</p>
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
          															<p className="mb-1">A new teacher record for <span
          																	className="font-semibold text-gray-900">Elisa</span>
          															</p>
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
          								<div className="dropdown-menu">
          									<div className="block">
          										<div className="p-2 flex items-center">
          											<span className="me-2 avatar avatar-md avatar-rounded">
          												<img src="/assets/img/profiles/avatar-12.jpg" alt="img" />
          											</span>
          											<div>
          												<h6>Warren Morales</h6>
          												<p className="mb-0 text-xs">Administrator</p>
          											</div>
          										</div>
          										<hr className="m-0">
          										<a className="p-2 inline-flex items-center dropdown-item"
          											href="/profile">
          											<i className="me-2 ti ti-user-circle"></i>My Profile</a>
          										<a className="p-2 inline-flex items-center dropdown-item"
          											href="/profile-settings"><i className="me-2 ti ti-settings"></i>Settings</a>
          										<hr className="m-0">
          										<a className="p-2 inline-flex items-center dropdown-item"
          											href="/login"><i className="me-2 ti ti-login"></i>Logout</a>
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
          			
          			<div className="sidebar-inner slimscroll">
          				<div id="sidebar-menu" className="sidebar-menu">
          					<ul>
          						<li className="menu-title"><span>MAIN MENU</span></li>
          						<li>
          							<ul>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-smart-home"></i><span>Dashboard</span>
          										<span className="menu-arrow"></span></a>
          									<ul>
          										<li><a href="/dashboard">Admin Dashboard</a></li>
          										<li><a href="/employee-dashboard">Employee Dashboard</a></li>
          										<li><a href="/hr-dashboard">HR Dashboard</a></li>
          										<li><a href="/deals-dashboard">Deals Dashboard</a></li>
          										<li><a href="/leads-dashboard">Leads Dashboard</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);">
          										<i className="ti ti-layout-grid-add"></i><span>Applications</span>
          										<span className="menu-arrow"></span></a>
          									<ul>
          										<li><a href="/chat">Chat</a></li>
          										<li><a href="/call">Call</a></li>
          										<li><a href="/calendar">Calendar</a></li>
          										<li><a href="/email">Email</a></li>
          										<li><a href="/todo">To Do</a></li>
          										<li><a href="/notes">Notes</a></li>
          										<li><a href="/file-manager">File Manager</a></li>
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
          										<li><a href="/blog">All Blogs</a></li>
          										<li><a href="/blog-categories">Categories</a></li>
          										<li><a href="/blog-comments">Comments</a></li>
          										<li><a href="/blog-tags">Tags</a></li>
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
          									<a href="/profile-settings">
          										<i className="ti ti-layout-sidebar"></i><span>Profile Settings</span>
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
          						<li className="menu-title"><span>UI INTERFACE</span></li>
          						<li>
          							<ul>
          								<li className="submenu">
          									<a href="javascript:void(0);" className="active subdrop">
          										<i className="ti ti-hierarchy-2"></i><span>Base UI</span><span
          											className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li><a href="/ui-alerts">Alerts</a></li>
          										<li><a href="/ui-accordion">Accordion</a></li>
          										<li><a href="/ui-avatar">Avatar</a></li>
          										<li><a href="/ui-badges">Badges</a></li>
          										<li><a href="/ui-borders">Border</a></li>
          										<li><a href="/ui-buttons">Buttons</a></li>
          										<li><a href="/ui-buttons-group">Button Group</a></li>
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
          											<li><a href="/ui-swiperjs" className="active">Swiperjs</a></li>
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
          									<a href="javascript:void(0);"><i className="ti ti-chart-line"></i>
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
          									<a href="javascript:void(0);"><i
          											className="ti ti-table-plus"></i><span>Tables</span><span
          											className="menu-arrow"></span></a>
          									<ul>
          										<li><a href="/tables-basic">Basic Tables </a></li>
          										<li><a href="/data-tables">Data Table </a></li>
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
          								<li><a href="javascript:void(0);"><i
          											className="ti ti-file-text"></i><span>Documentation</span></a></li>
          								<li><a href="/https://smarthr.co.in/demo/documentation/changelog">
          										<i className="ti ti-exchange"></i><span>Changelog</span>
          										<span className="text-white text-xs badge bg-pink badge-xs ms-s">v4.1.1</span>
          									</a>
          								</li>
          								<li className="submenu">
          									<a href="javascript:void(0);"><i className="ti ti-menu-2"></i><span>Multi
          											Level</span><span className="menu-arrow"></span></a>
          									<ul>
          										<li><a href="javascript:void(0);">Multilevel 1</a></li>
          										<li className="submenu submenu-two"><a href="javascript:void(0);">Multilevel 2<span
          													className="menu-arrow inside-submenu"></span></a>
          											<ul>
          												<li><a href="javascript:void(0);">Multilevel 2.1</a></li>
          												<li className="submenu submenu-two submenu-three"><a
          														href="javascript:void(0);">Multilevel 2.2<span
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
          								<li><a href="/call">Call</a></li>
          								<li><a href="/events">Calendar</a></li>
          								<li><a href="/contacts">Contacts</a></li>
          								<li><a href="/email">Email</a></li>
          								<li><a href="/file-manager">File Manager</a></li>
          							</ul>
          						</li>
          						<li className="submenu">
          							<a href="#">
          								<i className="ti ti-layout-board-split"></i><span>Layouts</span>
          								<span className="menu-arrow"></span>
          							</a>
          							<ul>
          								<li><a href="/layout-horizontal">Horizontal</a></li>
          								<li><a href="/layout-detached">Detached</a></li>
          								<li><a href="/layout-modern">Modern</a></li>
          								<li><a href="/layout-two-column">Two Column</a></li>
          								<li><a href="/layout-hovered">Hovered</a></li>
          								<li><a href="/layout-box">Boxed</a></li>
          								<li><a href="/layout-rtl">RTL</a></li>
          								<li><a href="/layout-dark">Dark</a></li>
          							</ul>
          						</li>
          						<li className="submenu">
          							<a href="#">
          								<i className="ti ti-page-break"></i><span>Pages</span>
          								<span className="menu-arrow"></span>
          							</a>
          							<ul>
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
          						</li>
          						<li className="submenu">
          							<a href="#">
          								<i className="ti ti-vector-triangle"></i><span>Extras</span>
          								<span className="menu-arrow"></span>
          							</a>
          							<ul>
          								<li className="submenu">
          									<a href="#"><span>Content</span> <span className="menu-arrow"></span></a>
          									<ul>
          										<li><a href="/pages">Pages</a></li>
          										<li className="submenu">
          											<a href="javascript:void(0);">
          												Blogs
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/blog">All Blogs</a></li>
          												<li><a href="/blog-categories">Categories</a></li>
          												<li><a href="/blog-comments">Comments</a></li>
          												<li><a href="/blog-tags">Tags</a></li>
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
          								</li>
          								<li className="submenu">
          									<a href="#">
          										<span>Authentication</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li className="submenu"><a href="javascript:void(0);" className="">Login<span
          													className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/login">Cover</a></li>
          												<li><a href="/login-2">Illustration</a></li>
          												<li><a href="/login-3">Basic</a></li>
          											</ul>
          										</li>
          										<li className="submenu"><a href="javascript:void(0);" className="">Register<span
          													className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/register">Cover</a></li>
          												<li><a href="/register-2">Illustration</a></li>
          												<li><a href="/register-3">Basic</a></li>
          											</ul>
          										</li>
          										<li className="submenu"><a href="javascript:void(0);">Forgot Password<span
          													className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/forgot-password">Cover</a></li>
          												<li><a href="/forgot-password-2">Illustration</a></li>
          												<li><a href="/forgot-password-3">Basic</a></li>
          											</ul>
          										</li>
          										<li className="submenu"><a href="javascript:void(0);">Reset Password<span
          													className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/reset-password">Cover</a></li>
          												<li><a href="/reset-password-2">Illustration</a></li>
          												<li><a href="/reset-password-3">Basic</a></li>
          											</ul>
          										</li>
          										<li className="submenu"><a href="javascript:void(0);">Email Verification<span
          													className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/email-verification">Cover</a></li>
          												<li><a href="/email-verification-2">Illustration</a></li>
          												<li><a href="/email-verification-3">Basic</a></li>
          											</ul>
          										</li>
          										<li className="submenu"><a href="javascript:void(0);">2 Step Verification<span
          													className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/two-step-verification">Cover</a></li>
          												<li><a href="/two-step-verification-2">Illustration</a></li>
          												<li><a href="/two-step-verification-3">Basic</a></li>
          											</ul>
          										</li>
          										<li><a href="/lock-screen">Lock Screen</a></li>
          										<li><a href="/404-error">404 Error</a></li>
          										<li><a href="/500-error">500 Error</a></li>
          									</ul>
          								</li>
          								<li className="submenu">
          									<a href="#" className="active">
          										<span>UI Interface</span>
          										<span className="menu-arrow"></span>
          									</a>
          									<ul>
          										<li className="submenu">
          											<a href="javascript:void(0);" className="active">Base UI
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/ui-alerts">Alerts</a></li>
          												<li><a href="/ui-accordion">Accordion</a></li>
          												<li><a href="/ui-avatar">Avatar</a></li>
          												<li><a href="/ui-badges">Badges</a></li>
          												<li><a href="/ui-borders">Border</a></li>
          												<li><a href="/ui-buttons">Buttons</a></li>
          												<li><a href="/ui-buttons-group">Button Group</a></li>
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
          											<li><a href="/ui-swiperjs" className="active">Swiperjs</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">
          												Advanced UI
          												<span className="menu-arrow"></span>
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
          												Forms
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li className="submenu submenu-two">
          													<a href="javascript:void(0);">Form Elements<span
          															className="menu-arrow inside-submenu"></span></a>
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
          											<a href="javascript:void(0);">Tables
          												<span className="menu-arrow"></span></a>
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
          									<a href="javascript:void(0);"><span>Multi
          											Level</span><span className="menu-arrow"></span></a>
          									<ul>
          										<li><a href="javascript:void(0);">Multilevel 1</a></li>
          										<li className="submenu submenu-two"><a href="javascript:void(0);">Multilevel 2<span
          													className="menu-arrow inside-submenu"></span></a>
          											<ul>
          												<li><a href="javascript:void(0);">Multilevel 2.1</a></li>
          												<li className="submenu submenu-two submenu-three"><a
          														href="javascript:void(0);">Multilevel 2.2<span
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
          							<a className="nav-link" title="Dashboard" data-bs-toggle="tab" data-bs-target="#dashboard"
          								aria-selected="true">
          								<i className="ti ti-smart-home"></i>
          							</a>
          							<a className="nav-link" title="Apps" data-bs-toggle="tab" data-bs-target="#application"
          								aria-selected="false">
          								<i className="ti ti-layout-grid-add"></i>
          							</a>
          							<a className="nav-link" title="Super Admin" data-bs-toggle="tab" data-bs-target="#super-admin"
          								aria-selected="false">
          								<i className="ti ti-user-star"></i>
          							</a>
          							<a className="nav-link" title="Layout" data-bs-toggle="tab" data-bs-target="#layout"
          								aria-selected="false">
          								<i className="ti ti-layout-board-split"></i>
          							</a>
          							<a className="nav-link" title="Content" data-bs-toggle="tab" data-bs-target="#content"
          								aria-selected="false">
          								<i className="ti ti-license"></i>
          							</a>
          							<a className="nav-link" title="Pages" data-bs-toggle="tab" data-bs-target="#pages"
          								aria-selected="false">
          								<i className="ti ti-page-break"></i>
          							</a>
          							<a className="nav-link" title="Authentication" data-bs-toggle="tab"
          								data-bs-target="#authentication" aria-selected="false">
          								<i className="ti ti-lock-check"></i>
          							</a>
          							<a className="nav-link active" title="UI Elements" data-bs-toggle="tab" data-bs-target="#ui-elements"
          								aria-selected="false">
          								<i className="ti ti-ux-circle"></i>
          							</a>
          							<a className="nav-link" title="Extras" data-bs-toggle="tab" data-bs-target="#extras"
          								aria-selected="false">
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
          						<div className="tab-content">
          							<div className="tab-pane fade" id="dashboard">
          								<ul>
          									<li className="menu-title"><span>MAIN MENU</span></li>
          									<li><a href="/dashboard">Admin Dashboard</a></li>
          									<li><a href="/employee-dashboard">Employee Dashboard</a></li>
          									<li><a href="/deals-dashboard">Deals Dashboard</a></li>
          									<li><a href="/leads-dashboard">Leads Dashboard</a></li>
          								</ul>
          							</div>
          							<div className="tab-pane fade" id="application">
          								<ul>
          									<li className="menu-title"><span>APPLICATION</span></li>
          									<li><a href="/chat">Chat</a></li>
          									<li><a href="/call">Call</a></li>
          									<li><a href="/calendar">Calendar</a></li>
          									<li><a href="/email">Email</a></li>
          									<li><a href="/todo">To Do</a></li>
          									<li><a href="/notes">Notes</a></li>
          									<li><a href="/file-manager">File Manager</a></li>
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
          							<div className="tab-pane fade show" id="layout">
          								<ul>
          									<li className="menu-title"><span>LAYOUT</span></li>
          									<li><a href="/layout-horizontal">Horizontal</a></li>
          									<li><a href="/layout-detached">Detached</a></li>
          									<li><a href="/layout-modern">Modern</a></li>
          									<li><a href="/layout-two-column">Two Column</a></li>
          									<li><a href="/layout-hovered">Hovered</a></li>
          									<li><a href="/layout-box">Boxed</a></li>
          									<li><a href="/layout-rtl">RTL</a></li>
          									<li><a href="/layout-dark">Dark</a></li>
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
          											<li><a href="/blog">All Blogs</a></li>
          											<li><a href="/blog-categories">Categories</a></li>
          											<li><a href="/blog-comments">Comments</a></li>
          											<li><a href="/blog-tags">Tags</a></li>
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
          									<li><a href="/404-error">404 Error</a></li>
          									<li><a href="/500-error">500 Error</a></li>
          								</ul>
          							</div>
          							<div className="tab-pane fade active show" id="ui-elements">
          								<ul>
          									<li className="menu-title"><span>UI INTERFACE</span></li>
          									<li className="submenu">
          										<a href="javascript:void(0);" className="active subdrop">Base UI
          											<span className="menu-arrow"></span>
          										</a>
          										<ul>
          											<li><a href="/ui-alerts">Alerts</a></li>
          											<li><a href="/ui-accordion">Accordion</a></li>
          											<li><a href="/ui-avatar">Avatar</a></li>
          											<li><a href="/ui-badges">Badges</a></li>
          											<li><a href="/ui-borders">Border</a></li>
          											<li><a href="/ui-buttons">Buttons</a></li>
          											<li><a href="/ui-buttons-group">Button Group</a></li>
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
          											<li><a href="/ui-swiperjs" className="active">Swiperjs</a></li>
          										</ul>
          									</li>
          									<li className="submenu">
          										<a href="javascript:void(0);">
          											Advanced UI
          											<span className="menu-arrow"></span>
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
          											Forms
          											<span className="menu-arrow"></span>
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
          										<a href="javascript:void(0);">Tables
          											<span className="menu-arrow"></span></a>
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
          							</div>
          							<div className="tab-pane fade" id="extras">
          								<ul>
          									<li className="menu-title"><span>EXTRAS</span></li>
          									<li><a href="#">Documentation</a></li>
          									<li><a href="#">Change Log</a></li>
          									<li className="submenu">
          										<a href="javascript:void(0);"><span>Multi
          												Level</span><span className="menu-arrow"></span></a>
          										<ul>
          											<li><a href="javascript:void(0);">Multilevel 1</a></li>
          											<li className="submenu submenu-two"><a href="javascript:void(0);">Multilevel
          													2<span className="menu-arrow inside-submenu"></span></a>
          												<ul>
          													<li><a href="javascript:void(0);">Multilevel 2.1</a></li>
          													<li className="submenu submenu-two submenu-three"><a
          															href="javascript:void(0);">Multilevel 2.2<span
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
          								<a href="#" className="relative btn btn-menubar" id="notification_popup">
          									<i className="ti ti-bell"></i>
          									<span className="notification-status-dot"></span>
          								</a>
          								<div className="p-4 dropdown-menu notification-dropdown">
          									<div
          										className="p-0 pb-3 mb-3 flex items-center justify-between border-b">
          										<h4 className="notification-title">Notifications (2)</h4>
          										<div className="flex items-center">
          											<a href="#" className="me-3 text-primary text-base lh-1">Mark all as read</a>
          											<div className="dropdown">
          												<a href="javascript:void(0);" className="bg-white dropdown-toggle"
          													data-bs-toggle="dropdown"><i
          														className="me-1 ti ti-calendar-due"></i>Today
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
          																performance in Math is
          																below the threshold.</p>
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
          																appointment on
          																02:00 PM</p>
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
          															<p className="mb-1">A new teacher record for <span
          																	className="font-semibold text-gray-900">Elisa</span>
          															</p>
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
          							<div className="mb-1">
          								<a href="#" className="btn btn-menubar" id="btnFullscreen">
          									<i className="ti ti-maximize"></i>
          								</a>
          							</div>
          							<div className="mb-1">
          								<a href="#" className="relative btn btn-menubar">
          									<i className="ti ti-shopping-bag"></i>
          									<span
          										className="bg-green-600 flex items-center justify-center badge rounded-pill header-badge">5</span>
          								</a>
          							</div>
          							<div className="mb-1">
          								<a href="/calendar" className="btn btn-menubar">
          									<i className="ti ti-layout-grid-remove"></i>
          								</a>
          							</div>
          							<div className="mb-1">
          								<a href="#" className="relative btn btn-menubar">
          									<i className="ti ti-brand-hipchat"></i>
          									<span
          										className="bg-blue-600 flex items-center justify-center badge rounded-pill header-badge">5</span>
          								</a>
          							</div>
          							<div className="mb-1">
          								<a href="#" className="btn btn-menubar" data-bs-toggle="dropdown" aria-expanded="false">
          									<i className="ti ti-message"></i>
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
          							<div className="flex-col items-center nav nav-pills" role="tablist"
          								aria-orientation="vertical">
          								<div className="row g-2">
          									<div className="col-6">
          										<a className="nav-link" title="Dashboard" data-bs-toggle="tab"
          											data-bs-target="#menu-dashboard" aria-selected="true">
          											<span><i className="ti ti-smart-home"></i></span>
          											<p>Dashboard</p>
          										</a>
          									</div>
          									<div className="col-6">
          										<a className="nav-link" title="Apps" data-bs-toggle="tab"
          											data-bs-target="#menu-application" aria-selected="false">
          											<span><i className="ti ti-layout-grid-add"></i></span>
          											<p>Applications</p>
          										</a>
          									</div>
          									<div className="col-6">
          										<a className="nav-link" title="Apps" data-bs-toggle="tab"
          											data-bs-target="#menu-superadmin" aria-selected="false">
          											<span><i className="ti ti-user-star"></i></span>
          											<p>Super Admin</p>
          										</a>
          									</div>
          									<div className="col-6">
          										<a className="nav-link" title="Layout" data-bs-toggle="tab"
          											data-bs-target="#menu-layout" aria-selected="false">
          											<span><i className="ti ti-layout-board-split"></i></span>
          											<p>Layouts</p>
          										</a>
          									</div>
          									<div className="col-6">
          										<a className="nav-link" title="Content" data-bs-toggle="tab"
          											data-bs-target="#menu-content" aria-selected="false">
          											<span><i className="ti ti-license"></i></span>
          											<p>Contents</p>
          										</a>
          									</div>
          									<div className="col-6">
          										<a className="nav-link" title="Pages" data-bs-toggle="tab"
          											data-bs-target="#menu-pages" aria-selected="false">
          											<span><i className="ti ti-page-break"></i></span>
          											<p>Pages</p>
          										</a>
          									</div>
          									<div className="col-6">
          										<a className="nav-link" title="Authentication" data-bs-toggle="tab"
          											data-bs-target="#menu-authentication" aria-selected="false">
          											<span><i className="ti ti-lock-check"></i></span>
          											<p>Authentication</p>
          										</a>
          									</div>
          									<div className="col-6">
          										<a className="nav-link" title="UI Elements" data-bs-toggle="tab"
          											data-bs-target="#menu-ui-elements" aria-selected="false">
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
          										<li><a href="/call">Call</a></li>
          										<li><a href="/calendar">Calendar</a></li>
          										<li><a href="/email">Email</a></li>
          										<li><a href="/todo">To Do</a></li>
          										<li><a href="/notes">Notes</a></li>
          										<li><a href="/file-manager">File Manager</a></li>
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
          										<li><a href="/layout-rtl">RTL</a></li>
          										<li><a href="/layout-dark">Dark</a></li>
          									</ul>
          								</div>
          								<div className="tab-pane fade" id="menu-content">
          									<ul className="stack-submenu">
          										<li><a href="/layout-horizontal">Horizontal</a></li>
          										<li className="submenu">
          											<a href="javascript:void(0);">
          												Blogs
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/blog">All Blogs</a></li>
          												<li><a href="/blog-categories">Categories</a></li>
          												<li><a href="/blog-comments">Comments</a></li>
          												<li><a href="/blog-tags">Tags</a></li>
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
          										<li className="submenu"><a href="javascript:void(0);" className="">Login<span
          													className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/login">Cover</a></li>
          												<li><a href="/login-2">Illustration</a></li>
          												<li><a href="/login-3">Basic</a></li>
          											</ul>
          										</li>
          										<li className="submenu"><a href="javascript:void(0);" className="">Register<span
          													className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/register">Cover</a></li>
          												<li><a href="/register-2">Illustration</a></li>
          												<li><a href="/register-3">Basic</a></li>
          											</ul>
          										</li>
          										<li className="submenu"><a href="javascript:void(0);">Reset Password<span
          													className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/reset-password">Cover</a></li>
          												<li><a href="/reset-password-2">Illustration</a></li>
          												<li><a href="/reset-password-3">Basic</a></li>
          											</ul>
          										</li>
          										<li className="submenu"><a href="javascript:void(0);">Email Verification<span
          													className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/email-verification">Cover</a></li>
          												<li><a href="/email-verification-2">Illustration</a></li>
          												<li><a href="/email-verification-3">Basic</a></li>
          											</ul>
          										</li>
          										<li className="submenu"><a href="javascript:void(0);">2 Step Verification<span
          													className="menu-arrow"></span></a>
          											<ul>
          												<li><a href="/two-step-verification">Cover</a></li>
          												<li><a href="/two-step-verification-2">Illustration</a></li>
          												<li><a href="/two-step-verification-3">Basic</a></li>
          											</ul>
          										</li>
          										<li><a href="/lock-screen">Lock Screen</a></li>
          										<li><a href="/404-error">404 Error</a></li>
          										<li><a href="/500-error">500 Error</a></li>
          									</ul>
          								</div>
          								<div className="tab-pane fade" id="menu-ui-elements">
          									<ul className="stack-submenu">
          										<li className="submenu">
          											<a href="javascript:void(0);"  className="active">Base UI
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/ui-alerts">Alerts</a></li>
          												<li><a href="/ui-accordion">Accordion</a></li>
          												<li><a href="/ui-avatar">Avatar</a></li>
          												<li><a href="/ui-badges">Badges</a></li>
          												<li><a href="/ui-borders">Border</a></li>
          												<li><a href="/ui-buttons">Buttons</a></li>
          												<li><a href="/ui-buttons-group">Button Group</a></li>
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
          											<li><a href="/ui-swiperjs"className="active">Swiperjs</a></li>
          											</ul>
          										</li>
          										<li className="submenu">
          											<a href="javascript:void(0);">
          												Advanced UI
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li><a href="/ui-ribbon">Ribbon</a></li>
          												<li><a href="/ui-clipboard" >Clipboard</a></li>
          												<li><a href="/ui-drag-drop" >Drag & Drop</a></li>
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
          												Forms
          												<span className="menu-arrow"></span>
          											</a>
          											<ul>
          												<li className="submenu submenu-two">
          													<a href="javascript:void(0);">Form Elements<span
          															className="menu-arrow inside-submenu"></span></a>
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
          											<a href="javascript:void(0);">Tables
          												<span className="menu-arrow"></span></a>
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
          		
          
          		<div className="page-wrapper cardhead">
          			<div className="content">
          
          				
          				<div className="page-header">
          					<div className="row">
          						<div className="col-sm-12">
          							<h3 className="page-title">Clipboard</h3>
          						</div>
          					</div>
          				</div>
          				
          
                          
                          <div className="row">
                              <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12">
                                  <div className="card custom-card">
                                      <div className="card-header">
                                          <div className="card-title">
                                              Basic Swiper
                                          </div>
                                      </div>
                                      <div className="card-body">
                                          <div className="swiper swiper-basic">
                                              <div className="swiper-wrapper">
                                                  <div className="swiper-slide"><img src="/assets/img/img-01.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-02.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-03.jpg" alt="Img" /></div>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12">
                                  <div className="card custom-card">
                                      <div className="card-header">
                                          <div className="card-title">
                                              Swiper With Navigation
                                          </div>
                                      </div>
                                      <div className="card-body">
                                          <div className="swiper swiper-navigation">
                                              <div className="swiper-wrapper">
                                                  <div className="swiper-slide"><img src="/assets/img/img-01.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-02.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-03.jpg" alt="Img" /></div>
                                              </div>
                                              <div className="swiper-button-next"></div>
                                              <div className="swiper-button-prev"></div>
                                            </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12">
                                  <div className="card custom-card">
                                      <div className="card-header">
                                          <div className="card-title">
                                              Swiper with Pagination
                                          </div>
                                      </div>
                                      <div className="card-body">
                                          <div className="swiper pagination">
                                              <div className="swiper-wrapper">
          										<div className="swiper-slide"><img src="/assets/img/img-04.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-05.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-01.jpg" alt="Img" /></div>
                                              </div>
                                              <div className="swiper-pagination"></div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12">
                                  <div className="card custom-card">
                                      <div className="card-header">
                                          <div className="card-title">
                                              Dynamic Pagination
                                          </div>
                                      </div>
                                      <div className="card-body">
                                          <div className="swiper pagination-dynamic">
                                              <div className="swiper-wrapper">
                                                  <div className="swiper-slide"><img src="/assets/img/img-04.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-03.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-05.jpg" alt="Img" /></div>
                                              </div>
                                              <div className="swiper-pagination"></div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12">
                                  <div className="card custom-card">
                                      <div className="card-header">
                                          <div className="card-title">
                                              Pagination With Progress
                                          </div>
                                      </div>
                                      <div className="card-body">
                                          <div className="swiper pagination-progress">
                                              <div className="swiper-wrapper">
          										<div className="swiper-slide"><img src="/assets/img/img-04.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-03.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-05.jpg" alt="Img" /></div>
                                              </div>
                                              <div className="swiper-button-next"></div>
                                              <div className="swiper-button-prev"></div>
                                              <div className="swiper-pagination"></div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12">
                                  <div className="card custom-card">
                                      <div className="card-header">
                                          <div className="card-title">
                                              Pagination Fraction
                                          </div>
                                      </div>
                                      <div className="card-body">
                                          <div className="swiper pagination-fraction">
                                              <div className="swiper-wrapper">
          										<div className="swiper-slide"><img src="/assets/img/img-01.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-04.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-02.jpg" alt="Img" /></div>
                                              </div>
                                              <div className="swiper-button-next"></div>
                                              <div className="swiper-button-prev"></div>
                                              <div className="swiper-pagination"></div>
                                            </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12">
                                  <div className="card custom-card">
                                      <div className="card-header">
                                          <div className="card-title">
                                              Custom Paginatioin
                                          </div>
                                      </div>
                                      <div className="card-body">
                                          <div className="swiper custom-pagination">
                                              <div className="swiper-wrapper">
          										<div className="swiper-slide"><img src="/assets/img/img-01.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-02.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-05.jpg" alt="Img" /></div>
                                              </div>
                                              <div className="swiper-pagination"></div>
                                            </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12">
                                  <div className="card custom-card">
                                      <div className="card-header">
                                          <div className="card-title">
                                              Scrollbar Swiper
                                          </div>
                                      </div>
                                      <div className="card-body">
                                          <div className="swiper scrollbar-swiper">
                                              <div className="swiper-wrapper">
          										<div className="swiper-slide"><img src="/assets/img/img-05.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-03.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-02.jpg" alt="Img" /></div>
                                              </div>
                                              <div className="swiper-scrollbar"></div>
                                            </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12">
                                  <div className="card custom-card">
                                      <div className="card-header">
                                          <div className="card-title">
                                              Vertical Swiper
                                          </div>
                                      </div>
                                      <div className="card-body">
                                          <div className="swiper vertical swiper-vertical">
                                              <div className="swiper-wrapper">
          										<div className="swiper-slide"><img src="/assets/img/img-01.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-03.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-04.jpg" alt="Img" /></div>
                                              </div>
                                              <div className="swiper-pagination"></div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12">
                                  <div className="card custom-card">
                                      <div className="card-header">
                                          <div className="card-title">
                                              Mouse Wheel Control
                                          </div>
                                      </div>
                                      <div className="card-body">
                                          <div className="swiper vertical vertical-mouse-control">
                                              <div className="swiper-wrapper">
                                                  <div className="swiper-slide"><img src="/assets/img/img-01.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-02.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-05.jpg" alt="Img" /></div>
                                              </div>
                                              <div className="swiper-pagination"></div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12">
                                  <div className="card custom-card">
                                      <div className="card-header">
                                          <div className="card-title">
                                              Keyboard Control
                                          </div>
                                      </div>
                                      <div className="card-body">
                                          <div className="swiper keyboard-control">
                                              <div className="swiper-wrapper">
                                                  <div className="swiper-slide"><img src="/assets/img/img-01.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-02.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-03.jpg" alt="Img" /></div>
                                              </div>
                                              <div className="swiper-button-next"></div>
                                              <div className="swiper-button-prev"></div>
                                              <div className="swiper-pagination"></div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12">
                                  <div className="card custom-card">
                                      <div className="card-header">
                                          <div className="card-title">Nested Swiper</div>
                                      </div>
                                      <div className="card-body">
                                          <div className="swiper swiper-horizontal1">
                                              <div className="swiper-wrapper">
          										<div className="swiper-slide"><img src="/assets/img/img-01.jpg" alt="Img" /></div>
                                                <div className="swiper-slide">
                                                  <div className="swiper vertical swiper-vertical1">
                                                    <div className="swiper-wrapper">
          											<div className="swiper-slide"><img src="/assets/img/img-05.jpg" alt="Img" /></div>
          											<div className="swiper-slide"><img src="/assets/img/img-03.jpg" alt="Img" /></div>
          											<div className="swiper-slide"><img src="/assets/img/img-04.jpg" alt="Img" /></div>
                                                    </div>
                                                    <div className="swiper-pagination"></div>
                                                  </div>
                                                </div>
          									  <div className="swiper-slide"><img src="/assets/img/img-05.jpg" alt="Img" /></div>
          									  <div className="swiper-slide"><img src="/assets/img/img-03.jpg" alt="Img" /></div>
                                              </div>
                                              <div className="swiper-pagination"></div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12">
                                  <div className="card custom-card">
                                      <div className="card-header">
                                          <div className="card-title">
                                              Effect Cube
                                          </div>
                                      </div>
                                      <div className="card-body">
                                          <div className="swiper swiper-effect-cube">
                                              <div className="swiper-wrapper">
          										<div className="swiper-slide"><img src="/assets/img/img-03.jpg" alt="Img" /></div>
          											<div className="swiper-slide"><img src="/assets/img/img-04.jpg" alt="Img" /></div>
          											<div className="swiper-slide"><img src="/assets/img/img-05.jpg" alt="Img" /></div>
                                              </div>
                                              <div className="swiper-pagination"></div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12">
                                  <div className="card custom-card">
                                      <div className="card-header">
                                          <div className="card-title">
                                              Effect Fade
                                          </div>
                                      </div>
                                      <div className="card-body">
                                          <div className="swiper swiper-fade">
                                              <div className="swiper-wrapper">
                                                  <div className="swiper-slide"><img src="/assets/img/img-05.jpg" alt="Img" /></div>
          											<div className="swiper-slide"><img src="/assets/img/img-03.jpg" alt="Img" /></div>
          											<div className="swiper-slide"><img src="/assets/img/img-04.jpg" alt="Img" /></div>
          											<div className="swiper-slide"><img src="/assets/img/img-05.jpg" alt="Img" /></div>
                                              </div>
                                              <div className="swiper-button-next"></div>
                                              <div className="swiper-button-prev"></div>
                                              <div className="swiper-pagination"></div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12">
                                  <div className="card custom-card">
                                      <div className="card-header">
                                          <div className="card-title">
                                              Effect Flip
                                          </div>
                                      </div>
                                      <div className="card-body">
                                          <div className="swiper swiper-flip">
                                              <div className="swiper-wrapper">
                                                  <div className="swiper-slide"><img src="/assets/img/img-01.jpg" alt="Img" /></div>
          											<div className="swiper-slide"><img src="/assets/img/img-02.jpg" alt="Img" /></div>
          											<div className="swiper-slide"><img src="/assets/img/img-03.jpg" alt="Img" /></div>
                                              </div>
                                              <div className="swiper-button-next"></div>
                                              <div className="swiper-button-prev"></div>
                                              <div className="swiper-pagination"></div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          </div>
                          
          
                          
                          <div className="row">
                              <div className="col-xl-12">
                                  <div className="card custom-card">
                                      <div className="card-header">
                                          <div className="card-title">
                                              Effect Coverflow
                                          </div>
                                      </div>
                                      <div className="card-body">
                                          <div className="swiper swiper-overflow">
                                              <div className="swiper-wrapper">
          										<div className="swiper-slide"><img src="/assets/img/img-01.jpg" alt="Img" /></div>
          										<div className="swiper-slide"><img src="/assets/img/img-02.jpg" alt="Img" /></div>
          										<div className="swiper-slide"><img src="/assets/img/img-03.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-04.jpg" alt="Img" /></div>
          										<div className="swiper-slide"><img src="/assets/img/img-05.jpg" alt="Img" /></div>
          										<div className="swiper-slide"><img src="/assets/img/img-01.jpg" alt="Img" /></div>
          										<div className="swiper-slide"><img src="/assets/img/img-02.jpg" alt="Img" /></div>
          										<div className="swiper-slide"><img src="/assets/img/img-03.jpg" alt="Img" /></div>
                                              </div>
                                              <div className="swiper-pagination"></div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          </div>
                          
          
                          
                          <div className="row">
                              <div className="col-xl-12">
                                  <div className="card custom-card">
                                      <div className="card-header">
                                          <div className="card-title">
                                              Thumbs Gallery
                                          </div>
                                      </div>
                                      <div className="card-body">
                                          <div className="swiper swiper-preview">
                                              <div className="swiper-wrapper">
          										<div className="swiper-slide"><img src="/assets/img/img-01.jpg" alt="Img" /></div>
          										<div className="swiper-slide"><img src="/assets/img/img-02.jpg" alt="Img" /></div>
          										<div className="swiper-slide"><img src="/assets/img/img-03.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-04.jpg" alt="Img" /></div>
          										<div className="swiper-slide"><img src="/assets/img/img-05.jpg" alt="Img" /></div>
          										<div className="swiper-slide"><img src="/assets/img/img-01.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-02.jpg" alt="Img" /></div>
                                              </div>
                                              <div className="swiper-button-next"></div>
                                              <div className="swiper-button-prev"></div>
                                          </div>
                                          <div className="swiper swiper-view">
                                              <div className="swiper-wrapper">
                                                  <div className="swiper-slide"><img src="/assets/img/img-01.jpg" alt="Img" /></div>
          										<div className="swiper-slide"><img src="/assets/img/img-02.jpg" alt="Img" /></div>
          										<div className="swiper-slide"><img src="/assets/img/img-03.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-04.jpg" alt="Img" /></div>
          										<div className="swiper-slide"><img src="/assets/img/img-05.jpg" alt="Img" /></div>
          										<div className="swiper-slide"><img src="/assets/img/img-01.jpg" alt="Img" /></div>
                                                  <div className="swiper-slide"><img src="/assets/img/img-02.jpg" alt="Img" /></div>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          </div>
                          
          
          			</div>
          		</div>
        </div>
      </div>
    </MainWrapper>
  );
}
