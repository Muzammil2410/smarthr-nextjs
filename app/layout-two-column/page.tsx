import { MainWrapper } from "@/components/layout/main-wrapper";

export default function LayoutTwoColumnPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Admin Dashboard</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Dashboard
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Admin Dashboard</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									<i className="me-1 ti ti-file-export"></i>Export
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-1 ti ti-file-type-pdf"></i>Export as PDF</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-1 ti ti-file-type-xls"></i>Export as Excel </a>
          									</li>
          								</ul>
          							</div>
          						</div>
          						<div className="mb-2">
          							<div className="w-full relative input-icon">
          								<span className="input-icon-addon">
          									<i className="ti ti-calendar text-gray-9"></i>
          								</span>
          								<input type="text" className="form-control yearpicker" value="2025" />
          							</div>
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<div className="border-0 card">
          					<div className="flex-wrap pb-1 flex items-center justify-between card-body">
          						<div className="mb-3 flex items-center">
          							<span className="flex-shrink-0 avatar avatar-xl">
          								<img src="/assets/img/profiles/avatar-31.jpg" className="rounded-full" alt="img" />
          							</span>
          							<div className="ms-3">
          								<h3 className="mb-2">Welcome Back, Adrian <a href="javascript:void(0);" className="edit-icon"><i className="text-sm ti ti-edit"></i></a></h3>
          								<p>You have <span className="text-primary text-decoration-underline">21</span> Pending Approvals & <span className="text-primary text-decoration-underline">14</span> Leave Requests</p>
          							</div>
          						</div>
          						<div className="flex-wrap mb-1 flex items-center">
          							<a href="#" className="me-2 mb-2 btn btn-secondary btn-md" data-bs-toggle="modal" data-bs-target="#add_project"><i className="me-1 ti ti-square-rounded-plus"></i>Add Project</a>
          							<a href="#" className="mb-2 btn btn-primary btn-md" data-bs-toggle="modal" data-bs-target="#add_leaves"><i className="me-1 ti ti-square-rounded-plus"></i>Add Requests</a>
          						</div>
          					</div>
          				</div>
          				
          
          				<div className="row">
          
          					
          					<div className="flex col-xxl-8">
          						<div className="flex-1 row">
          							<div className="flex col-md-3">
          								<div className="flex-1 card">
          									<div className="card-body">
          										<span className="mb-2 bg-primary rounded-full avatar">
          											<i className="text-base ti ti-calendar-share"></i>
          										</span>
          										<h6 className="mb-1 text-sm font-medium text-default">Attendance Overview</h6>
          										<h3 className="mb-3">120/154 <span className="text-xs font-medium text-green-600"><i className="me-1 fa-solid fa-caret-up"></i>+2.1%</span></h3>
          										<a href="/attendance-employee" className="link-default">View Details</a>
          									</div>
          								</div>
          							</div>
          							<div className="flex col-md-3">
          								<div className="flex-1 card">
          									<div className="card-body">
          										<span className="mb-2 bg-secondary rounded-full avatar">
          											<i className="text-base ti ti-browser"></i>
          										</span>
          										<h6 className="mb-1 text-sm font-medium text-default">Total No of Project's</h6>
          										<h3 className="mb-3">90/125 <span className="text-xs font-medium text-red-600"><i className="me-1 fa-solid fa-caret-down"></i>-2.1%</span></h3>
          										<a href="/projects" className="link-default">View All</a>
          									</div>
          								</div>
          							</div>
          							<div className="flex col-md-3">
          								<div className="flex-1 card">
          									<div className="card-body">
          										<span className="mb-2 bg-blue-600 rounded-full avatar">
          											<i className="text-base ti ti-users-group"></i>
          										</span>
          										<h6 className="mb-1 text-sm font-medium text-default">Total No of Clients</h6>
          										<h3 className="mb-3">69/86 <span className="text-xs font-medium text-red-600"><i className="me-1 fa-solid fa-caret-down"></i>-11.2%</span></h3>
          										<a href="/clients" className="link-default">View All</a>
          									</div>
          								</div>
          							</div>
          							<div className="flex col-md-3">
          								<div className="flex-1 card">
          									<div className="card-body">
          										<span className="mb-2 rounded-full avatar bg-pink">
          											<i className="text-base ti ti-checklist"></i>
          										</span>
          										<h6 className="mb-1 text-sm font-medium text-default">Total No of Tasks</h6>
          										<h3 className="mb-3">225/28 <span className="text-xs font-medium text-green-600"><i className="me-1 fa-solid fa-caret-down"></i>+11.2%</span></h3>
          										<a href="/tasks" className="link-default">View All</a>
          									</div>
          								</div>
          							</div>
          							<div className="flex col-md-3">
          								<div className="flex-1 card">
          									<div className="card-body">
          										<span className="mb-2 rounded-full avatar bg-purple">
          											<i className="text-base ti ti-moneybag"></i>
          										</span>
          										<h6 className="mb-1 text-sm font-medium text-default">Earnings</h6>
          										<h3 className="mb-3">$21445 <span className="text-xs font-medium text-green-600"><i className="me-1 fa-solid fa-caret-up"></i>+10.2%</span></h3>
          										<a href="/expenses" className="link-default">View All</a>
          									</div>
          								</div>
          							</div>
          							<div className="flex col-md-3">
          								<div className="flex-1 card">
          									<div className="card-body">
          										<span className="mb-2 bg-red-600 rounded-full avatar">
          											<i className="text-base ti ti-browser"></i>
          										</span>
          										<h6 className="mb-1 text-sm font-medium text-default">Profit This Week</h6>
          										<h3 className="mb-3">$5,544 <span className="text-xs font-medium text-green-600"><i className="me-1 fa-solid fa-caret-up"></i>+2.1%</span></h3>
          										<a href="/purchase-transaction" className="link-default">View All</a>
          									</div>
          								</div>
          							</div>
          							<div className="flex col-md-3">
          								<div className="flex-1 card">
          									<div className="card-body">
          										<span className="mb-2 bg-green-600 rounded-full avatar">
          											<i className="text-base ti ti-users-group"></i>
          										</span>
          										<h6 className="mb-1 text-sm font-medium text-default">Job Applicants</h6>
          										<h3 className="mb-3">98 <span className="text-xs font-medium text-green-600"><i className="me-1 fa-solid fa-caret-up"></i>+2.1%</span></h3>
          										<a href="/job-list" className="link-default">View All</a>
          									</div>
          								</div>
          							</div>
          							<div className="flex col-md-3">
          								<div className="flex-1 card">
          									<div className="card-body">
          										<span className="mb-2 rounded-full bg-gray-900 avatar">
          											<i className="text-base ti ti-user-star"></i>
          										</span>
          										<h6 className="mb-1 text-sm font-medium text-default">New Hire</h6>
          										<h3 className="mb-3">45/48 <span className="text-xs font-medium text-red-600"><i className="me-1 fa-solid fa-caret-down"></i>-11.2%</span></h3>
          										<a href="/candidates" className="link-default">View All</a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-xxl-4">
          						<div className="flex-1 card">
          							<div className="pb-2 flex-wrap flex items-center justify-between card-header">
          								<h5 className="mb-2">Employees By Department</h5>
          								<div className="mb-2 dropdown">
          									<a href="javascript:void(0);" className="border inline-flex items-center btn btn-white btn-sm" data-bs-toggle="dropdown">
          										<i className="me-1 ti ti-calendar"></i>This Week
          									</a>
          									<ul className="p-3 dropdown-menu dropdown-menu-end">
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Month</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Week</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last Week</a>
          										</li>
          									</ul>
          								</div>
          							</div>
          							<div className="card-body">
          								<div id="emp-department"></div>
          								<p className="text-sm"><i className="me-2 text-primary ti ti-circle-filled fs-8"></i>No of
          									Employees increased by <span className="text-green-600 font-bold">+20%</span> from last Week
          								</p>
          							</div>
          						</div>
          					</div>
          					
          
          				</div>
          
          				<div className="row">
          
          					
          					<div className="flex col-xxl-4">
          						<div className="flex-1 card">
          							<div className="pb-2 flex-wrap flex items-center justify-between card-header">
          								<h5 className="mb-2">Employee Status</h5>
          								<div className="mb-2 dropdown">
          									<a href="javascript:void(0);" className="border inline-flex items-center btn btn-white btn-sm" data-bs-toggle="dropdown">
          										<i className="me-1 ti ti-calendar"></i>This Week
          									</a>
          									<ul className="p-3 dropdown-menu dropdown-menu-end">
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Month</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Week</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Today</a>
          										</li>
          									</ul>
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="mb-1 flex items-center justify-between">
          									<p className="mb-3 text-sm">Total Employee</p>
          									<h3 className="mb-3">154</h3>
          								</div>
          								<div className="mb-3 progress-stacked emp-stack">
          									<div className="progress" role="progressbar" aria-label="Segment one" aria-valuenow="15" aria-valuemin="0" aria-valuemax="100" style="width: 40%">
          										<div className="bg-yellow-600 progress-bar"></div>
          									</div>
          									<div className="progress" role="progressbar" aria-label="Segment two" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100" style="width: 20%">
          										<div className="bg-secondary progress-bar"></div>
          									</div>
          									<div className="progress" role="progressbar" aria-label="Segment three" aria-valuenow="20" aria-valuemin="0" aria-valuemax="100" style="width: 10%">
          										<div className="bg-red-600 progress-bar"></div>
          									</div>
          									<div className="progress" role="progressbar" aria-label="Segment four" aria-valuenow="20" aria-valuemin="0" aria-valuemax="100" style="width: 30%">
          										<div className="progress-bar bg-pink"></div>
          									</div>
          								</div>
          								<div className="border mb-3">
          									<div className="row gx-0">
          										<div className="col-6">
          											<div className="p-2 flex-1 border-r border-b">
          												<p className="mb-2 text-sm"><i className="me-2 text-primary text-xs ti ti-square-filled"></i>Fulltime <span className="text-gray-9">(48%)</span></p>
          												<h2 className="display-1">112</h2>
          											</div>
          										</div>
          										<div className="col-6">
          											<div className="p-2 flex-1 border-b text-right">
          												<p className="mb-2 text-sm"><i className="me-2 text-secondary text-xs ti ti-square-filled"></i>Contract <span className="text-gray-9">(20%)</span></p>
          												<h2 className="display-1">112</h2>
          											</div>
          										</div>
          										<div className="col-6">
          											<div className="p-2 flex-1 border-r">
          												<p className="mb-2 text-sm"><i className="me-2 text-red-600 text-xs ti ti-square-filled"></i>Probation <span className="text-gray-9">(22%)</span></p>
          												<h2 className="display-1">12</h2>
          											</div>
          										</div>
          										<div className="col-6">
          											<div className="p-2 flex-1 text-right">
          												<p className="mb-2 text-sm"><i className="me-2 text-xs ti ti-square-filled text-pink"></i>WFH <span className="text-gray-9">(20%)</span></p>
          												<h2 className="display-1">04</h2>
          											</div>
          										</div>
          									</div>
          								</div>
          								<h6 className="mb-2">Top Performer</h6>
          								<div className="p-2 border mb-4 flex items-center justify-between border-primary bg-primary-100 br-5">
          									<div className="overflow-hidden flex items-center">
          										<span className="me-2">
          											<i className="text-primary ti ti-award-filled fs-24"></i>
          										</span>
          										<a href="/employee-details" className="me-2 avatar avatar-md">
          											<img src="/assets/img/profiles/avatar-24.jpg" className="border rounded-full border-white" alt="img" />
          										</a>
          										<div>
          											<h6 className="mb-1 text-sm font-medium truncate"><a href="/employee-details">Daniel Esbella</a></h6>
          											<p className="text-sm">IOS Developer</p>
          										</div>
          									</div>
          									<div className="text-right">
          										<p className="mb-1 text-sm">Performance</p>
          										<h5 className="text-primary">99%</h5>
          									</div>
          								</div>
          								<a href="/employees" className="w-full btn btn-light btn-md">View All Employees</a>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-xxl-4 col-xl-6">
          						<div className="flex-1 card">
          							<div className="pb-2 flex-wrap flex items-center justify-between card-header">
          								<h5 className="mb-2">Attendance Overview</h5>
          								<div className="mb-2 dropdown">
          									<a href="javascript:void(0);"
          										className="border inline-flex items-center btn btn-white btn-sm"
          										data-bs-toggle="dropdown">
          										<i className="me-1 ti ti-calendar"></i>Today
          									</a>
          									<ul className="p-3 dropdown-menu dropdown-menu-end">
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Month</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Week</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Today</a>
          										</li>
          									</ul>
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="mb-4 relative chartjs-wrapper-demo">
          									<canvas id="attendance" height="200"></canvas>
          									<div className="text-center absolute attendance-canvas">
          										<p className="mb-1 text-sm">Total Attendance</p>
          										<h3>120</h3>
          									</div>
          								</div>
          								<h6 className="mb-3">Status</h6>
          								<div className="flex items-center justify-between">
          									<p className="mb-2 f-13"><i className="me-1 text-green-600 ti ti-circle-filled"></i>Present
          									</p>
          									<p className="mb-2 font-medium f-13 text-gray-9">59%</p>
          								</div>
          								<div className="flex items-center justify-between">
          									<p className="mb-2 f-13"><i className="me-1 text-secondary ti ti-circle-filled"></i>Late</p>
          									<p className="mb-2 font-medium f-13 text-gray-9">21%</p>
          								</div>
          								<div className="flex items-center justify-between">
          									<p className="mb-2 f-13"><i className="me-1 text-yellow-600 ti ti-circle-filled"></i>Permission
          									</p>
          									<p className="mb-2 font-medium f-13 text-gray-9">2%</p>
          								</div>
          								<div className="mb-2 flex items-center justify-between">
          									<p className="mb-2 f-13"><i className="me-1 text-red-600 ti ti-circle-filled"></i>Absent</p>
          									<p className="mb-2 font-medium f-13 text-gray-9">15%</p>
          								</div>
          								<div className="p-2 pb-0 flex-wrap bg-gray-100 flex items-center justify-between br-5 box-shadow-xs">
          									<div className="flex items-center">
          										<p className="mb-2 me-2">Total Absenties</p>
          										<div className="mb-2 avatar-list-stacked avatar-group-sm">
          											<span className="avatar avatar-rounded">
          												<img className="border border-white" src="/assets/img/profiles/avatar-27.jpg" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img className="border border-white" src="/assets/img/profiles/avatar-30.jpg" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          											</span>
          											<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          												+1
          											</a>
          										</div>
          									</div>
          									<a href="/leaves" className="mb-2 text-sm link-primary text-decoration-underline">View Details</a>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-xxl-4 col-xl-6">
          						<div className="flex-1 card">
          							<div className="pb-2 flex-wrap flex items-center justify-between card-header">
          								<h5 className="mb-2">Clock-In/Out</h5>
          								<div className="flex items-center">
          									<div className="mb-2 dropdown">
          										<a href="javascript:void(0);" className="border-0 me-2 text-sm inline-flex items-center dropdown-toggle btn btn-white btn-sm" data-bs-toggle="dropdown">
          											All Departments
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Finance</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Development</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Marketing</a>
          											</li>
          										</ul>
          									</div>
          									<div className="mb-2 dropdown">
          										<a href="javascript:void(0);"
          											className="border inline-flex items-center btn btn-white btn-sm"
          											data-bs-toggle="dropdown">
          											<i className="me-1 ti ti-calendar"></i>Today
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Month</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Week</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Today</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="card-body">
          								<div>
          									<div
          										className="mb-3 p-2 border flex items-center justify-between border-dashed br-5">
          										<div className="flex items-center">
          											<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          												<img src="/assets/img/profiles/avatar-24.jpg" className="border rounded-full border-2" alt="img" />
          											</a>
          											<div className="ms-2">
          												<h6 className="text-sm font-medium truncate">Daniel Esbella</h6>
          												<p className="text-sm">UI/UX Designer</p>
          											</div>
          										</div>
          										<div className="flex items-center">
          											<a href="javascript:void(0);" className="me-2 link-default"><i className="ti ti-clock-share"></i></a>
          											<span className="text-xs font-medium inline-flex items-center badge badge-success"><i className="me-1 ti ti-circle-filled fs-5"></i>09:15</span>
          										</div>
          									</div>
          									<div className="mb-3 p-2 border flex items-center justify-between br-5">
          										<div className="flex items-center">
          											<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          												<img src="/assets/img/profiles/avatar-23.jpg" className="border rounded-full border-2" alt="img" />
          											</a>
          											<div className="ms-2">
          												<h6 className="text-sm font-medium">Doglas Martini</h6>
          												<p className="text-sm">Project Manager</p>
          											</div>
          										</div>
          										<div className="flex items-center">
          											<a href="javascript:void(0);" className="me-2 link-default"><i className="ti ti-clock-share"></i></a>
          											<span className="text-xs font-medium inline-flex items-center badge badge-success"><i className="me-1 ti ti-circle-filled fs-5"></i>09:36</span>
          										</div>
          									</div>
          									<div className="mb-3 p-2 border br-5">
          										<div className="flex items-center justify-between">
          											<div className="flex items-center">
          												<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          													<img src="/assets/img/profiles/avatar-27.jpg" className="border rounded-full border-2" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="text-sm font-medium truncate">Brian Villalobos</h6>
          													<p className="text-sm">PHP Developer</p>
          												</div>
          											</div>
          											<div className="flex items-center">
          												<a href="javascript:void(0);" className="me-2 link-default"><i className="ti ti-clock-share"></i></a>
          												<span className="text-xs font-medium inline-flex items-center badge badge-success"><i className="me-1 ti ti-circle-filled fs-5"></i>09:15</span>
          											</div>
          										</div>
          										<div
          											className="flex-wrap mt-2 border p-2 pb-0 flex items-center justify-between br-5">
          											<div>
          												<p className="mb-1 inline-flex items-center"><i className="me-1 text-green-600 ti ti-circle-filled fs-5"></i>Clock in
          												</p>
          												<h6 className="mb-2 text-sm font-normal">10:30 AM</h6>
          											</div>
          											<div>
          												<p className="mb-1 inline-flex items-center"><i className="me-1 text-red-600 ti ti-circle-filled fs-5"></i>Clock Out
          												</p>
          												<h6 className="mb-2 text-sm font-normal">09:45 AM</h6>
          											</div>
          											<div>
          												<p className="mb-1 inline-flex items-center"><i className="me-1 text-yellow-600 ti ti-circle-filled fs-5"></i>Production
          												</p>
          												<h6 className="mb-2 text-sm font-normal">09:21 Hrs</h6>
          											</div>
          										</div>
          									</div>
          								</div>
          								<h6 className="mb-2">Late</h6>
          								<div className="mb-3 p-2 border flex items-center justify-between border-dashed br-5">
          									<div className="flex items-center">
          										<span className="flex-shrink-0 avatar">
          											<img src="/assets/img/profiles/avatar-29.jpg" className="border rounded-full border-2" alt="img" />
          										</span>
          										<div className="ms-2">
          											<h6 className="text-sm font-medium truncate">Anthony Lewis <span className="text-xs font-medium inline-flex items-center badge badge-success"><i className="me-1 ti ti-clock-hour-11"></i>30 Min</span></h6>
          											<p className="text-sm">Marketing Head</p>
          										</div>
          									</div>
          									<div className="flex items-center">
          										<a href="javascript:void(0);" className="me-2 link-default"><i className="ti ti-clock-share"></i></a>
          										<span className="text-xs font-medium inline-flex items-center badge badge-danger"><i className="me-1 ti ti-circle-filled fs-5"></i>08:35</span>
          									</div>
          								</div>
          								<a href="/attendance-report" className="w-full btn btn-light btn-md">View All Attendance</a>
          							</div>
          						</div>
          					</div>
          					
          
          				</div>
          
          				<div className="row">
          
          					
          					<div className="flex col-xxl-4">
          						<div className="flex-1 card">
          							<div className="pb-2 flex-wrap flex items-center justify-between card-header">
          								<h5 className="mb-2">Jobs Applicants</h5>
          								<a href="/job-list" className="mb-2 btn btn-light btn-md">View All</a>
          							</div>
          							<div className="card-body">
          								<ul className="p-0 mb-4 hidden sm:flex block nav nav-tabs tab-style-1 nav-justified" role="tablist">
          									<li className="nav-item" role="presentation">
          										<a className="font-medium nav-link" data-bs-toggle="tab" data-bs-target="#openings" aria-current="page" href="#openings" aria-selected="true" role="tab">Openings</a>
          									</li>
          									<li className="nav-item" role="presentation">
          										<a className="font-medium nav-link active" data-bs-toggle="tab" data-bs-target="#applicants" href="#applicants" aria-selected="false" tabindex="-1" role="tab">Applicants</a>
          									</li>
          								</ul>
          								<div className="tab-content">
          									<div className="tab-pane fade" id="openings">
          										<div className="mb-4 flex items-center justify-between">
          											<div className="flex items-center">
          												<a href="#" className="overflow-hidden flex-shrink-0 avatar bg-gray-100">
          													<img src="/assets/img/icons/apple.svg" className="rounded-full img-fluid w-auto h-auto" alt="img" />
          												</a>
          												<div className="ms-2 overflow-hidden">
          													<p className="mb-0 font-medium text-gray-900 truncate"><a href="javascript:void(0);">Senior IOS Developer</a></p>
          													<span className="text-xs">No of Openings : 25 </span>
          												</div>
          											</div>
          											<a href="javascript:void(0);" className="p-0 flex items-center justify-center btn btn-light btn-sm btn-icon"><i className="ti ti-edit"></i></a>
          										</div>
          										<div className="mb-4 flex items-center justify-between">
          											<div className="flex items-center">
          												<a href="#" className="overflow-hidden flex-shrink-0 avatar bg-gray-100">
          													<img src="/assets/img/icons/php.svg" className="img-fluid w-auto h-auto" alt="img" />
          												</a>
          												<div className="ms-2 overflow-hidden">
          													<p className="mb-0 font-medium text-gray-900 truncate"><a href="javascript:void(0);">Junior PHP Developer</a></p>
          													<span className="text-xs">No of Openings : 20 </span>
          												</div>
          											</div>
          											<a href="javascript:void(0);" className="p-0 flex items-center justify-center btn btn-light btn-sm btn-icon"><i className="ti ti-edit"></i></a>
          										</div>
          										<div className="mb-4 flex items-center justify-between">
          											<div className="flex items-center">
          												<a href="#" className="overflow-hidden flex-shrink-0 avatar bg-gray-100">
          													<img src="/assets/img/icons/react.svg" className="img-fluid w-auto h-auto" alt="img" />
          												</a>
          												<div className="ms-2 overflow-hidden">
          													<p className="mb-0 font-medium text-gray-900 truncate"><a href="javascript:void(0);">Junior React Developer </a></p>
          													<span className="text-xs">No of Openings : 30 </span>
          												</div>
          											</div>
          											<a href="javascript:void(0);" className="p-0 flex items-center justify-center btn btn-light btn-sm btn-icon"><i className="ti ti-edit"></i></a>
          										</div>
          										<div className="mb-0 flex items-center justify-between">
          											<div className="flex items-center">
          												<a href="#" className="overflow-hidden flex-shrink-0 avatar bg-gray-100">
          													<img src="/assets/img/icons/laravel-icon.svg" className="img-fluid w-auto h-auto" alt="img" />
          												</a>
          												<div className="ms-2 overflow-hidden">
          													<p className="mb-0 font-medium text-gray-900 truncate"><a href="javascript:void(0);">Senior Laravel Developer</a></p>
          													<span className="text-xs">No of Openings : 40 </span>
          												</div>
          											</div>
          											<a href="javascript:void(0);" className="p-0 flex items-center justify-center btn btn-light btn-sm btn-icon"><i className="ti ti-edit"></i></a>
          										</div>
          									</div>
          									<div className="tab-pane fade show active" id="applicants">
          										<div className="mb-4 flex items-center justify-between">
          											<div className="flex items-center">
          												<a href="#" className="overflow-hidden flex-shrink-0 avatar">
          													<img src="/assets/img/users/user-09.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2 overflow-hidden">
          													<p className="mb-0 font-medium text-gray-900 truncate"><a href="#">Brian Villalobos</a></p>
          													<span className="text-sm inline-flex items-center">Exp : 5+ Years<i className="mx-2 text-primary ti ti-circle-filled fs-4"></i>USA</span>
          												</div>
          											</div>
          											<span className="badge badge-secondary badge-xs">UI/UX Designer</span>
          										</div>
          										<div className="mb-4 flex items-center justify-between">
          											<div className="flex items-center">
          												<a href="#" className="overflow-hidden flex-shrink-0 avatar">
          													<img src="/assets/img/users/user-32.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2 overflow-hidden">
          													<p className="mb-0 font-medium text-gray-900 truncate"><a href="#">Anthony Lewis</a></p>
          													<span className="text-sm inline-flex items-center">Exp : 4+ Years<i className="mx-2 text-primary ti ti-circle-filled fs-4"></i>USA</span>
          												</div>
          											</div>
          											<span className="badge badge-info badge-xs">Python Developer</span>
          										</div>
          										<div className="mb-4 flex items-center justify-between">
          											<div className="flex items-center">
          												<a href="#" className="overflow-hidden flex-shrink-0 avatar">
          													<img src="/assets/img/users/user-32.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2 overflow-hidden">
          													<p className="mb-0 font-medium text-gray-900 truncate"><a href="#">Stephan Peralt</a></p>
          													<span className="text-sm inline-flex items-center">Exp : 6+ Years<i className="mx-2 text-primary ti ti-circle-filled fs-4"></i>USA</span>
          												</div>
          											</div>
          											<span className="badge badge-pink badge-xs">Android Developer</span>
          										</div>
          										<div className="mb-0 flex items-center justify-between">
          											<div className="flex items-center">
          												<a href="javascript:void(0);" className="overflow-hidden flex-shrink-0 avatar">
          													<img src="/assets/img/users/user-34.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2 overflow-hidden">
          													<p className="mb-0 font-medium text-gray-900 truncate"><a href="javascript:void(0);">Doglas Martini</a></p>
          													<span className="text-sm inline-flex items-center">Exp : 2+ Years<i className="mx-2 text-primary ti ti-circle-filled fs-4"></i>USA</span>
          												</div>
          											</div>
          											<span className="badge badge-purple badge-xs">React Developer</span>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          					
          					
          					<div className="flex col-xxl-4 col-xl-6">
          						<div className="flex-1 card">
          							<div className="pb-2 flex-wrap flex items-center justify-between card-header">
          								<h5 className="mb-2">Employees</h5>
          								<a href="/employees" className="mb-2 btn btn-light btn-md">View All</a>
          							</div>
          							<div className="p-0 card-body">
          								<div className="table-responsive">	
          									<table className="mb-0 table table-nowrap">
          										<thead>
          											<tr>
          												<th>Name</th>
          												<th>Department</th>
          											</tr>
          										</thead>
          										<tbody>
          											<tr>
          												<td>
          													<div className="flex items-center">
          														<a href="javascript:void(0);" className="avatar">
          															<img src="/assets/img/users/user-32.jpg" className="rounded-full img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="javascript:void(0);">Anthony Lewis</a></h6>
          															<span className="text-xs">Finance</span>
          														</div>
          													</div>
          												</td>
          												<td>
          													<span className="badge badge-secondary-transparent badge-xs">
          														Finance
          													</span>
          												</td>
          											</tr>
          											<tr>
          												<td>
          													<div className="flex items-center">
          														<a href="#" className="avatar">
          															<img src="/assets/img/users/user-09.jpg" className="rounded-full img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="#">Brian Villalobos</a></h6>
          															<span className="text-xs">PHP Developer</span>
          														</div>
          													</div>
          												</td>
          												<td>
          													<span className="badge badge-danger-transparent badge-xs">Development</span>
          												</td>
          											</tr>
          											<tr>
          												<td>
          													<div className="flex items-center">
          														<a href="#" className="avatar">
          															<img src="/assets/img/users/user-01.jpg" className="rounded-full img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="#">Stephan Peralt</a></h6>
          															<span className="text-xs">Executive</span>
          														</div>
          													</div>
          												</td>
          												<td>
          													<span className="badge badge-info-transparent badge-xs">Marketing</span>
          												</td>
          											</tr>
          											<tr>
          												<td>
          													<div className="flex items-center">
          														<a href="javascript:void(0);" className="avatar">
          															<img src="/assets/img/users/user-34.jpg" className="rounded-full img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="javascript:void(0);">Doglas Martini</a></h6>
          															<span className="text-xs">Project Manager</span>
          														</div>
          													</div>
          												</td>
          												<td>
          													<span className="badge badge-purple-transparent badge-xs">Manager</span>
          												</td>
          											</tr>
          											<tr>
          												<td className="border-0">
          													<div className="flex items-center">
          														<a href="javascript:void(0);" className="avatar">
          															<img src="/assets/img/users/user-37.jpg" className="rounded-full img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="javascript:void(0);">Anthony Lewis</a></h6>
          															<span className="text-xs">UI/UX Designer</span>
          														</div>
          													</div>
          												</td>
          												<td className="border-0">
          													<span className="badge badge-pink-transparent badge-xs">UI/UX Design</span>
          												</td>
          											</tr>
          										</tbody>
          									</table>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          					
          					
          					<div className="flex col-xxl-4 col-xl-6">
          						<div className="flex-1 card">
          							<div className="pb-2 flex-wrap flex items-center justify-between card-header">
          								<h5 className="mb-2">Todo</h5>
          								<div className="flex items-center">
          									<div className="mb-2 me-2 dropdown">
          										<a href="javascript:void(0);"
          											className="border inline-flex items-center btn btn-white btn-sm"
          											data-bs-toggle="dropdown">
          											<i className="me-1 ti ti-calendar"></i>Today
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Month</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Week</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Today</a>
          											</li>
          										</ul>
          									</div>
          									<a href="#" className="p-0 mb-2 rounded-full flex items-center justify-center btn btn-primary btn-icon btn-xs"  data-bs-toggle="modal" data-bs-target="#add_todo"><i className="text-base ti ti-plus"></i></a>
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="border p-2 mb-2 flex items-center todo-item br-5">
          									<i className="me-2 ti ti-grid-dots"></i>
          									<div className="form-check">
          										<input className="form-check-input" type="checkbox" id="todo1" />
          										<label className="font-medium form-check-label" htmlFor="todo1">Add Holidays</label>
          									</div>
          								</div>
          								<div className="border p-2 mb-2 flex items-center todo-item br-5">
          									<i className="me-2 ti ti-grid-dots"></i>
          									<div className="form-check">
          										<input className="form-check-input" type="checkbox" id="todo2" />
          										<label className="font-medium form-check-label" htmlFor="todo2">Add Meeting  to Client</label>
          									</div>
          								</div>
          								<div className="border p-2 mb-2 flex items-center todo-item br-5">
          									<i className="me-2 ti ti-grid-dots"></i>
          									<div className="form-check">
          										<input className="form-check-input" type="checkbox" id="todo3" />
          										<label className="font-medium form-check-label" htmlFor="todo3">Chat with Adrian</label>
          									</div>
          								</div>
          								<div className="border p-2 mb-2 flex items-center todo-item br-5">
          									<i className="me-2 ti ti-grid-dots"></i>
          									<div className="form-check">
          										<input className="form-check-input" type="checkbox" id="todo4" />
          										<label className="font-medium form-check-label" htmlFor="todo4">Management Call</label>
          									</div>
          								</div>
          								<div className="border p-2 mb-2 flex items-center todo-item br-5">
          									<i className="me-2 ti ti-grid-dots"></i>
          									<div className="form-check">
          										<input className="form-check-input" type="checkbox" id="todo5" />
          										<label className="font-medium form-check-label" htmlFor="todo5">Add Payroll</label>
          									</div>
          								</div>
          								<div className="border p-2 mb-0 flex items-center todo-item br-5">
          									<i className="me-2 ti ti-grid-dots"></i>
          									<div className="form-check">
          										<input className="form-check-input" type="checkbox" id="todo6" />
          										<label className="font-medium form-check-label" htmlFor="todo6">Add Policy for Increment </label>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          				</div>
          
          				<div className="row">
          					
          					
          					<div className="flex col-xl-7">
          						<div className="flex-1 card">
          							<div className="pb-2 flex-wrap flex items-center justify-between card-header">
          								<h5 className="mb-2">Sales Overview</h5>
          								<div className="flex items-center">
          									<div className="mb-2 dropdown">
          										<a href="javascript:void(0);"
          											className="border-0 me-2 text-sm inline-flex items-center dropdown-toggle btn btn-white btn-sm"
          											data-bs-toggle="dropdown">
          											All Departments
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">UI/UX Designer</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">HR Manager</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Junior Tester</a>
          											</li>
          										</ul>
          									</div>	
          								</div>
          							</div>
          							<div className="pb-0 card-body">
          								<div className="flex-wrap flex items-center justify-between">
          									<div className="mb-1 flex items-center">
          										<p className="me-3 mb-0 text-sm text-gray-9"><i className="me-2 text-primary ti ti-square-filled"></i>Income</p>
          										<p className="mb-0 text-sm text-gray-9"><i className="me-2 ti ti-square-filled text-gray-2"></i>Expenses</p>
          									</div>
          									<p className="mb-1 text-sm">Last Updated at 11:30PM</p>
          								</div>
          								<div id="sales-income"></div>
          							</div>
          						</div>
          					</div>
          					
          					
          					
          					<div className="flex col-xl-5">
          						<div className="flex-1 card">
          							<div className="pb-2 flex-wrap flex items-center justify-between card-header">
          								<h5 className="mb-2">Invoices</h5>
          								<div className="flex items-center">
          									<div className="mb-2 dropdown">
          										<a href="javascript:void(0);" className="me-2 border-0 text-sm inline-flex items-center dropdown-toggle btn btn-white btn-sm" data-bs-toggle="dropdown">
          											Invoices
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Invoices</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Paid</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Unpaid</a>
          											</li>
          										</ul>
          									</div>
          									<div className="mb-2 dropdown">
          										<a href="javascript:void(0);" className="border inline-flex items-center btn btn-white btn-sm"  data-bs-toggle="dropdown">
          											<i className="me-1 ti ti-calendar"></i>This Week
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Month</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Week</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Today</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="pt-2 card-body">
          								<div className="pt-1 table-responsive">	
          									<table className="mb-0 table table-nowrap table-borderless">
          										<tbody>
          											<tr>
          												<td className="px-0">
          													<div className="flex items-center">
          														<a href="/invoice-details" className="avatar">
          															<img src="/assets/img/users/user-39.jpg" className="rounded-full img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="/invoice-details">Redesign Website</a></h6>
          															<span className="text-sm inline-flex items-center">#INVOO2<i className="mx-1 text-primary ti ti-circle-filled fs-4"></i>Logistics</span>
          														</div>
          													</div>
          												</td>
          												<td>
          													<p className="mb-1 text-sm">Payment</p>
          													<h6 className="font-medium">$3560</h6>
          												</td>
          												<td className="px-0 text-right">
          													<span className="inline-flex items-center badge badge-danger-transparent badge-xs"><i className="me-1 ti ti-circle-filled fs-5"></i>Unpaid</span>
          												</td>
          											</tr>
          											<tr>
          												<td className="px-0">
          													<div className="flex items-center">
          														<a href="/invoice-details" className="avatar">
          															<img src="/assets/img/users/user-40.jpg" className="rounded-full img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="/invoice-details">Module Completion</a></h6>
          															<span className="text-sm inline-flex items-center">#INVOO5<i className="mx-1 text-primary ti ti-circle-filled fs-4"></i>Yip Corp</span>
          														</div>
          													</div>
          												</td>
          												<td>
          													<p className="mb-1 text-sm">Payment</p>
          													<h6 className="font-medium">$4175</h6>
          												</td>
          												<td className="px-0 text-right">
          													<span className="inline-flex items-center badge badge-danger-transparent badge-xs"><i className="me-1 ti ti-circle-filled fs-5"></i>Unpaid</span>
          												</td>
          											</tr>
          											<tr>
          												<td className="px-0">
          													<div className="flex items-center">
          														<a href="/invoice-details" className="avatar">
          															<img src="/assets/img/users/user-55.jpg" className="rounded-full img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="/invoice-details">Change on Emp Module</a></h6>
          															<span className="text-sm inline-flex items-center">#INVOO3<i className="mx-1 text-primary ti ti-circle-filled fs-4"></i>Ignis LLP</span>
          														</div>
          													</div>
          												</td>
          												<td>
          													<p className="mb-1 text-sm">Payment</p>
          													<h6 className="font-medium">$6985</h6>
          												</td>
          												<td className="px-0 text-right">
          													<span className="inline-flex items-center badge badge-danger-transparent badge-xs"><i className="me-1 ti ti-circle-filled fs-5"></i>Unpaid</span>
          												</td>
          											</tr>
          											<tr>
          												<td className="px-0">
          													<div className="flex items-center">
          														<a href="/invoice-details" className="avatar">
          															<img src="/assets/img/users/user-42.jpg" className="rounded-full img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="/invoice-details">Changes on the Board</a></h6>
          															<span className="text-sm inline-flex items-center">#INVOO2<i className="mx-1 text-primary ti ti-circle-filled fs-4"></i>Ignis LLP</span>
          														</div>
          													</div>
          												</td>
          												<td>
          													<p className="mb-1 text-sm">Payment</p>
          													<h6 className="font-medium">$1457</h6>
          												</td>
          												<td className="px-0 text-right">
          													<span className="inline-flex items-center badge badge-danger-transparent badge-xs"><i className="me-1 ti ti-circle-filled fs-5"></i>Unpaid</span>
          												</td>
          											</tr>
          											<tr>
          												<td className="px-0">
          													<div className="flex items-center">
          														<a href="/invoice-details" className="avatar">
          															<img src="/assets/img/users/user-44.jpg" className="rounded-full img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="/invoice-details">Hospital Management</a></h6>
          															<span className="text-sm inline-flex items-center">#INVOO6<i className="mx-1 text-primary ti ti-circle-filled fs-4"></i>HCL Corp</span>
          														</div>
          													</div>
          												</td>
          												<td>
          													<p className="mb-1 text-sm">Payment</p>
          													<h6 className="font-medium">$6458</h6>
          												</td>
          												<td className="px-0 text-right">
          													<span className="inline-flex items-center badge badge-success-transparent badge-xs"><i className="me-1 ti ti-circle-filled fs-5"></i>Paid</span>
          												</td>
          											</tr>
          										</tbody>
          									</table>
          								</div>
          								<a href="/invoice" className="mt-2 w-full btn btn-light btn-md">View All</a>
          							</div>
          						</div>
          					</div>
          					
          
          				</div>
          
          				<div className="row">
          					
          					
          					<div className="flex col-xxl-8 col-xl-7">
          						<div className="flex-1 card">
          							<div className="pb-2 flex-wrap flex items-center justify-between card-header">
          								<h5 className="mb-2">Projects</h5>
          								<div className="flex items-center">
          									<div className="mb-2 dropdown">
          										<a href="javascript:void(0);" className="border inline-flex items-center btn btn-white btn-sm"  data-bs-toggle="dropdown">
          											<i className="me-1 ti ti-calendar"></i>This Week
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Month</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Week</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Today</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="p-0 card-body">
          								<div className="table-responsive">	
          									<table className="mb-0 table table-nowrap">
          										<thead>
          											<tr>
          												<th>ID</th>
          												<th>Name</th>
          												<th>Team</th>
          												<th>Hours</th>
          												<th>Deadline</th>
          												<th>Priority</th>
          											</tr>
          										</thead>
          										<tbody>
          											<tr>
          												<td><a href="/project-details" className="link-default">PRO-001</a></td>
          												<td><h6 className="font-medium"><a href="/project-details">Office Management App</a></h6></td>
          												<td>
          													<div className="avatar-list-stacked avatar-group-sm">
          														<span className="avatar avatar-rounded">
          															<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          														</span>
          														<span className="avatar avatar-rounded">
          															<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          														</span>
          														<span className="avatar avatar-rounded">
          															<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          														</span>
          													</div>
          												</td>
          												<td>
          													<p className="mb-1">15/255 Hrs</p>
          													<div className="w-full progress progress-xs" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100">
          														<div className="bg-primary progress-bar" style="width: 40%"></div>
          													</div>
          												</td>
          												<td>12 Sep 2024</td>
          												<td>
          													<span className="inline-flex items-center badge badge-danger badge-xs">
          														<i className="me-1 ti ti-point-filled"></i>High
          													</span>
          												</td>
          											</tr>
          											<tr>
          												<td><a href="/project-details" className="link-default">PRO-002</a></td>
          												<td><h6 className="font-medium"><a href="/project-details">Clinic Management </a></h6></td>
          												<td>
          													<div className="avatar-list-stacked avatar-group-sm">
          														<span className="avatar avatar-rounded">
          															<img className="border border-white" src="/assets/img/profiles/avatar-06.jpg" alt="img" />
          														</span>
          														<span className="avatar avatar-rounded">
          															<img className="border border-white" src="/assets/img/profiles/avatar-07.jpg" alt="img" />
          														</span>
          														<span className="avatar avatar-rounded">
          															<img className="border border-white" src="/assets/img/profiles/avatar-08.jpg" alt="img" />
          														</span>
          														<a className="bg-primary text-xs font-medium avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          															+1
          														</a>
          													</div>
          												</td>
          												<td>
          													<p className="mb-1">15/255 Hrs</p>
          													<div className="w-full progress progress-xs" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100">
          														<div className="bg-primary progress-bar" style="width: 40%"></div>
          													</div>
          												</td>
          												<td>24 Oct 2024</td>
          												<td>
          													<span className="inline-flex items-center badge badge-success badge-xs">
          														<i className="me-1 ti ti-point-filled"></i>Low
          													</span>
          												</td>
          											</tr>
          											<tr>
          												<td><a href="/project-details" className="link-default">PRO-003</a></td>
          												<td><h6 className="font-medium"><a href="/project-details">Educational Platform</a></h6></td>
          												<td>
          													<div className="avatar-list-stacked avatar-group-sm">
          														<span className="avatar avatar-rounded">
          															<img className="border border-white" src="/assets/img/profiles/avatar-06.jpg" alt="img" />
          														</span>
          														<span className="avatar avatar-rounded">
          															<img className="border border-white" src="/assets/img/profiles/avatar-08.jpg" alt="img" />
          														</span>
          														<span className="avatar avatar-rounded">
          															<img className="border border-white" src="/assets/img/profiles/avatar-09.jpg" alt="img" />
          														</span>
          													</div>
          												</td>
          												<td>
          													<p className="mb-1">40/255 Hrs</p>
          													<div className="w-full progress progress-xs" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
          														<div className="bg-primary progress-bar" style="width: 50%"></div>
          													</div>
          												</td>
          												<td>18 Feb 2024</td>
          												<td>
          													<span className="inline-flex items-center badge badge-pink badge-xs">
          														<i className="me-1 ti ti-point-filled"></i>Medium
          													</span>
          												</td>
          											</tr>
          											<tr>
          												<td><a href="/project-details" className="link-default">PRO-004</a></td>
          												<td><h6 className="font-medium"><a href="/project-details">Chat & Call Mobile App</a></h6></td>
          												<td>
          													<div className="avatar-list-stacked avatar-group-sm">
          														<span className="avatar avatar-rounded">
          															<img className="border border-white" src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          														</span>
          														<span className="avatar avatar-rounded">
          															<img className="border border-white" src="/assets/img/profiles/avatar-12.jpg" alt="img" />
          														</span>
          														<span className="avatar avatar-rounded">
          															<img className="border border-white" src="/assets/img/profiles/avatar-13.jpg" alt="img" />
          														</span>
          													</div>
          												</td>
          												<td>
          													<p className="mb-1">35/155 Hrs</p>
          													<div className="w-full progress progress-xs" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
          														<div className="bg-primary progress-bar" style="width: 50%"></div>
          													</div>
          												</td>
          												<td>19 Feb 2024</td>
          												<td>
          													<span className="inline-flex items-center badge badge-danger badge-xs">
          														<i className="me-1 ti ti-point-filled"></i>High
          													</span>
          												</td>
          											</tr>
          											<tr>
          												<td><a href="/project-details" className="link-default">PRO-005</a></td>
          												<td><h6 className="font-medium"><a href="/project-details">Travel Planning Website</a></h6></td>
          												<td>
          													<div className="avatar-list-stacked avatar-group-sm">
          														<span className="avatar avatar-rounded">
          															<img className="border border-white" src="/assets/img/profiles/avatar-17.jpg" alt="img" />
          														</span>
          														<span className="avatar avatar-rounded">
          															<img className="border border-white" src="/assets/img/profiles/avatar-18.jpg" alt="img" />
          														</span>
          														<span className="avatar avatar-rounded">
          															<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          														</span>
          													</div>
          												</td>
          												<td>
          													<p className="mb-1">50/235 Hrs</p>
          													<div className="w-full progress progress-xs" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
          														<div className="bg-primary progress-bar" style="width: 50%"></div>
          													</div>
          												</td>
          												<td>18 Feb 2024</td>
          												<td>
          													<span className="inline-flex items-center badge badge-pink badge-xs">
          														<i className="me-1 ti ti-point-filled"></i>Medium
          													</span>
          												</td>
          											</tr>
          											<tr>
          												<td><a href="/project-details" className="link-default">PRO-006</a></td>
          												<td><h6 className="font-medium"><a href="/project-details">Service Booking Software</a></h6></td>
          												<td>
          													<div className="avatar-list-stacked avatar-group-sm">
          														<span className="avatar avatar-rounded">
          															<img className="border border-white" src="/assets/img/profiles/avatar-06.jpg" alt="img" />
          														</span>
          														<span className="avatar avatar-rounded">
          															<img className="border border-white" src="/assets/img/profiles/avatar-08.jpg" alt="img" />
          														</span>
          														<span className="avatar avatar-rounded">
          															<img className="border border-white" src="/assets/img/profiles/avatar-09.jpg" alt="img" />
          														</span>
          													</div>
          												</td>
          												<td>
          													<p className="mb-1">40/255 Hrs</p>
          													<div className="w-full progress progress-xs" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
          														<div className="bg-primary progress-bar" style="width: 50%"></div>
          													</div>
          												</td>
          												<td>20 Feb 2024</td>
          												<td>
          													<span className="inline-flex items-center badge badge-success badge-xs">
          														<i className="me-1 ti ti-point-filled"></i>Low
          													</span>
          												</td>
          											</tr>
          											<tr>
          												<td className="border-0"><a href="/project-details" className="link-default">PRO-008</a></td>
          												<td className="border-0"><h6 className="font-medium"><a href="/project-details">Travel Planning Website</a></h6></td>
          												<td className="border-0">
          													<div className="avatar-list-stacked avatar-group-sm">
          														<span className="avatar avatar-rounded">
          															<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          														</span>
          														<span className="avatar avatar-rounded">
          															<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          														</span>
          														<span className="avatar avatar-rounded">
          															<img className="border border-white" src="/assets/img/profiles/avatar-17.jpg" alt="img" />
          														</span>
          														<a className="bg-primary text-xs font-medium avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          															+2
          														</a>
          													</div>
          												</td>
          												<td className="border-0">
          													<p className="mb-1">15/255 Hrs</p>
          													<div className="w-full progress progress-xs" role="progressbar" aria-valuenow="45" aria-valuemin="0" aria-valuemax="100">
          														<div className="bg-primary progress-bar" style="width: 45%"></div>
          													</div>
          												</td>
          												<td className="border-0">17 Oct 2024</td>
          												<td className="border-0">
          													<span className="inline-flex items-center badge badge-pink badge-xs">
          														<i className="me-1 ti ti-point-filled"></i>Medium
          													</span>
          												</td>
          											</tr>
          										</tbody>
          									</table>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-xxl-4 col-xl-5">
          						<div className="flex-1 card">
          							<div className="pb-2 flex-wrap flex items-center justify-between card-header">
          								<h5 className="mb-2">Tasks Statistics</h5>
          								<div className="flex items-center">
          									<div className="mb-2 dropdown">
          										<a href="javascript:void(0);" className="border inline-flex items-center btn btn-white btn-sm"  data-bs-toggle="dropdown">
          											<i className="me-1 ti ti-calendar"></i>This Week
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Month</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Week</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Today</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="mb-4 relative chartjs-wrapper-demo">
          									<canvas id="mySemiDonutChart" height="190"></canvas>
          									<div className="text-center absolute attendance-canvas">
          										<p className="mb-1 text-sm">Total Tasks</p>
          										<h3>124/165</h3>
          									</div>
          								</div>
          								<div className="flex-wrap flex items-center">
          									<div className="text-center me-2 mb-3 pe-2 border-r">
          										<p className="mb-1 text-sm inline-flex items-center"><i className="me-1 text-xs text-yellow-600 ti ti-circle-filled"></i>Ongoing</p>
          										<h5>24%</h5>
          									</div>
          									<div className="text-center me-2 mb-3 pe-2 border-r">
          										<p className="mb-1 text-sm inline-flex items-center"><i className="me-1 text-xs text-blue-600 ti ti-circle-filled"></i>On Hold </p>
          										<h5>10%</h5>
          									</div>
          									<div className="text-center me-2 mb-3 pe-2 border-r">
          										<p className="mb-1 text-sm inline-flex items-center"><i className="me-1 text-xs text-red-600 ti ti-circle-filled"></i>Overdue</p>
          										<h5>16%</h5>
          									</div>
          									<div className="text-center me-2 mb-3 pe-2">
          										<p className="mb-1 text-sm inline-flex items-center"><i className="me-1 text-xs text-green-600 ti ti-circle-filled"></i>Ongoing</p>
          										<h5>40%</h5>
          									</div>
          								</div>
          								<div className="p-3 pb-0 bg-gray-900 flex items-center justify-between br-5">
          									<div className="mb-2">
          										<h4 className="text-green-600">389/689 hrs</h4>
          										<p className="mb-0 text-sm">Spent on Overall Tasks This Week</p>
          									</div>
          									<a href="/tasks" className="mb-2 btn btn-sm btn-light text-nowrap">View All</a>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          				</div>
          
          				<div className="row">
          
          					
          					<div className="flex col-xxl-4">
          						<div className="flex-1 card">
          							<div className="pb-2 flex-wrap flex items-center justify-between card-header">
          								<h5 className="mb-2">Schedules</h5>
          								<a href="/candidates" className="mb-2 btn btn-light btn-md">View All</a>
          							</div>
          							<div className="card-body">
          								<div className="p-3 mb-4 bg-gray-100 br-5">
          									<span className="mb-1 badge badge-secondary badge-xs">UI/ UX Designer</span>
          									<h6 className="mb-2 truncate">Interview Candidates - UI/UX Designer</h6>
          									<div className="flex-wrap flex items-center">
          										<p className="mb-1 me-2 text-sm"><i className="me-2 ti ti-calendar-event"></i>Thu, 15 Feb 2025</p>
          										<p className="mb-1 text-sm"><i className="me-2 ti ti-clock-hour-11"></i>01:00 PM - 02:20 PM</p>
          									</div>
          									<div className="mt-2 pt-3 flex items-center justify-between border-t">
          										<div className="avatar-list-stacked avatar-group-sm">
          											<span className="avatar avatar-rounded">
          												<img className="border border-white" src="/assets/img/users/user-49.jpg" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img className="border border-white" src="/assets/img/users/user-13.jpg" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img className="border border-white" src="/assets/img/users/user-11.jpg" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img className="border border-white" src="/assets/img/users/user-22.jpg" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img className="border border-white" src="/assets/img/users/user-58.jpg" alt="img" />
          											</span>
          											<a className="bg-primary text-xs font-medium avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          												+3
          											</a>
          										</div>
          										<a href="#" className="btn btn-primary btn-xs">Join Meeting</a>
          									</div>
          								</div>
          								<div className="p-3 mb-0 bg-gray-100 br-5">
          									<span className="mb-1 badge badge-dark badge-xs">IOS Developer</span>
          									<h6 className="mb-2 truncate">Interview Candidates - IOS Developer</h6>
          									<div className="flex-wrap flex items-center">
          										<p className="mb-1 me-2 text-sm"><i className="me-2 ti ti-calendar-event"></i>Thu, 15 Feb 2025</p>
          										<p className="mb-1 text-sm"><i className="me-2 ti ti-clock-hour-11"></i>02:00 PM - 04:20 PM</p>
          									</div>
          									<div className="mt-2 pt-3 flex items-center justify-between border-t">
          										<div className="avatar-list-stacked avatar-group-sm">
          											<span className="avatar avatar-rounded">
          												<img className="border border-white" src="/assets/img/users/user-49.jpg" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img className="border border-white" src="/assets/img/users/user-13.jpg" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img className="border border-white" src="/assets/img/users/user-11.jpg" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img className="border border-white" src="/assets/img/users/user-22.jpg" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img className="border border-white" src="/assets/img/users/user-58.jpg" alt="img" />
          											</span>
          											<a className="bg-primary text-xs font-medium avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          												+3
          											</a>
          										</div>
          										<a href="#" className="btn btn-primary btn-xs">Join Meeting</a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-xxl-4 col-xl-6">
          						<div className="flex-1 card">
          							<div className="pb-2 flex-wrap flex items-center justify-between card-header">
          								<h5 className="mb-2">Recent Activities</h5>
          								<a href="/activity" className="mb-2 btn btn-light btn-md">View All</a>
          							</div>
          							<div className="card-body">
          								<div className="recent-item">
          									<div className="flex justify-between">
          										<div className="flex items-center w-full">
          											<a href="javscript:void(0);" className="flex-shrink-0 avatar">
          												<img src="/assets/img/users/user-38.jpg" className="rounded-full" alt="img" />
          											</a>
          											<div className="ms-2 flex-1">
          												<div className="flex items-center justify-between">
          													<h6 className="truncate fs-medium"><a href="javscript:void(0);">Matt Morgan</a></h6>
          													<p className="text-sm">05:30 PM</p>
          												</div>
          												<p className="text-sm">Added New Project <span className="text-primary">HRMS Dashboard</span></p>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="recent-item">
          									<div className="flex justify-between">
          										<div className="flex items-center w-full">
          											<a href="javscript:void(0);" className="flex-shrink-0 avatar">
          												<img src="/assets/img/users/user-01.jpg" className="rounded-full" alt="img" />
          											</a>
          											<div className="ms-2 flex-1">
          												<div className="flex items-center justify-between">
          													<h6 className="truncate fs-medium"><a href="javscript:void(0);">Jay Ze</a></h6>
          													<p className="text-sm">05:00 PM</p>
          												</div>
          												<p className="text-sm">Commented on Uploaded Document</p>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="recent-item">
          									<div className="flex justify-between">
          										<div className="flex items-center w-full">
          											<a href="javscript:void(0);" className="flex-shrink-0 avatar">
          												<img src="/assets/img/users/user-19.jpg" className="rounded-full" alt="img" />
          											</a>
          											<div className="ms-2 flex-1">
          												<div className="flex items-center justify-between">
          													<h6 className="truncate fs-medium"><a href="javscript:void(0);">Mary Donald</a></h6>
          													<p className="text-sm">05:30 PM</p>
          												</div>
          												<p className="text-sm">Approved Task Projects</p>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="recent-item">
          									<div className="flex justify-between">
          										<div className="flex items-center w-full">
          											<a href="javscript:void(0);" className="flex-shrink-0 avatar">
          												<img src="/assets/img/users/user-11.jpg" className="rounded-full" alt="img" />
          											</a>
          											<div className="ms-2 flex-1">
          												<div className="flex items-center justify-between">
          													<h6 className="truncate fs-medium"><a href="javscript:void(0);">George David</a></h6>
          													<p className="text-sm">06:00 PM</p>
          												</div>
          												<p className="text-sm">Requesting Access to Module Tickets</p>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="recent-item">
          									<div className="flex justify-between">
          										<div className="flex items-center w-full">
          											<a href="javscript:void(0);" className="flex-shrink-0 avatar">
          												<img src="/assets/img/users/user-20.jpg" className="rounded-full" alt="img" />
          											</a>
          											<div className="ms-2 flex-1">
          												<div className="flex items-center justify-between">
          													<h6 className="truncate fs-medium"><a href="javscript:void(0);">Aaron Zeen</a></h6>
          													<p className="text-sm">06:30 PM</p>
          												</div>
          												<p className="text-sm">Downloaded App Reportss</p>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="recent-item">
          									<div className="flex justify-between">
          										<div className="flex items-center w-full">
          											<a href="javscript:void(0);" className="flex-shrink-0 avatar">
          												<img src="/assets/img/users/user-08.jpg" className="rounded-full" alt="img" />
          											</a>
          											<div className="ms-2 flex-1">
          												<div className="flex items-center justify-between">
          													<h6 className="truncate fs-medium"><a href="javscript:void(0);">Hendry Daniel</a></h6>
          													<p className="text-sm">05:30 PM</p>
          												</div>
          												<p className="text-sm">Completed New Project <span>HMS</span></p>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-xxl-4 col-xl-6">
          						<div className="flex-1 card">
          							<div className="pb-2 flex-wrap flex items-center justify-between card-header">
          								<h5 className="mb-2">Birthdays</h5>
          								<a href="javascript:void(0);" className="mb-2 btn btn-light btn-md">View All</a>
          							</div>
          							<div className="pb-1 card-body">
          								<h6 className="mb-2">Today</h6>
          								<div className="p-2 border mb-3 bg-gray-100 border-dashed rounded-top">
          									<div className="flex items-center justify-between">
          										<div className="flex items-center">
          											<a href="javascript:void(0);" className="avatar">
          												<img src="/assets/img/users/user-38.jpg" className="rounded-full" alt="img" />
          											</a>
          											<div className="ms-2 overflow-hidden">
          												<h6 className="fs-medium">Andrew Jermia</h6>
          												<p className="text-sm">IOS Developer</p>
          											</div>
          										</div>
          										<a href="javascript:void(0);" className="btn btn-secondary btn-xs"><i className="me-1 ti ti-cake"></i>Send</a>
          									</div>
          								</div>
          								<h6 className="mb-2">Tomorow</h6>
          								<div className="p-2 border mb-3 bg-gray-100 border-dashed rounded-top">
          									<div className="flex items-center justify-between">
          										<div className="flex items-center">
          											<a href="javascript:void(0);" className="avatar">
          												<img src="/assets/img/users/user-10.jpg" className="rounded-full" alt="img" />
          											</a>
          											<div className="ms-2 overflow-hidden">
          												<h6 className="fs-medium"><a href="javascript:void(0);">Mary Zeen</a></h6>
          												<p className="text-sm">UI/UX Designer</p>
          											</div>
          										</div>
          										<a href="javascript:void(0);" className="btn btn-secondary btn-xs"><i className="me-1 ti ti-cake"></i>Send</a>
          									</div>
          								</div>
          								<div className="p-2 border mb-3 bg-gray-100 border-dashed rounded-top">
          									<div className="flex items-center justify-between">
          										<div className="flex items-center">
          											<a href="javascript:void(0);" className="avatar">
          												<img src="/assets/img/users/user-09.jpg" className="rounded-full" alt="img" />
          											</a>
          											<div className="ms-2 overflow-hidden">
          												<h6 className="fs-medium"><a href="javascript:void(0);">Antony Lewis</a></h6>
          												<p className="text-sm">Android Developer</p>
          											</div>
          										</div>
          										<a href="javascript:void(0);" className="btn btn-secondary btn-xs"><i className="me-1 ti ti-cake"></i>Send</a>
          									</div>
          								</div>
          								<h6 className="mb-2">25 Jan 2025</h6>
          								<div className="p-2 border mb-3 bg-gray-100 border-dashed rounded-top">
          									<div className="flex items-center justify-between">
          										<div className="flex items-center">
          											<span className="avatar">
          												<img src="/assets/img/users/user-12.jpg" className="rounded-full" alt="img" />
          											</span>
          											<div className="ms-2 overflow-hidden">
          												<h6 className="fs-medium">Doglas Martini</h6>
          												<p className="text-sm">.Net Developer</p>
          											</div>
          										</div>
          										<a href="javascript:void(0);" className="btn btn-secondary btn-xs"><i className="me-1 ti ti-cake"></i>Send</a>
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
    </MainWrapper>
  );
}
