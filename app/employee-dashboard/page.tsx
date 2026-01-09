import { MainWrapper } from "@/components/layout/main-wrapper";

export default function EmployeeDashboardPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Employee Dashboard</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Dashboard
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Employee Dashboard</li>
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
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i
          												className="me-1 ti ti-file-type-pdf"></i>Export as PDF</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i
          												className="me-1 ti ti-file-type-xls"></i>Export as Excel </a>
          									</li>
          								</ul>
          							</div>
          						</div>
          						<div className="mb-2 relative input-icon w-120">
          							<span className="input-icon-addon">
          								<i className="ti ti-calendar text-gray-9"></i>
          							</span>
          							<input type="text" className="form-control datetimepicker" value="15 Apr 2025" />
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          				<div className="mb-4 alert bg-secondary-transparent alert-dismissible fade show">
          					Your Leave Request on“24th April 2024”has been Approved!!!
          					<button type="button" className="text-sm btn-close" data-bs-dismiss="alert" aria-label="Close"><i className="ti ti-x"></i></button>
          				</div>
          				<div className="row">
          					<div className="flex col-xl-4">
          						<div className="relative flex-1 card">
          							<div className="bg-gray-900 card-header">
          								<div className="flex items-center">
          									<span className="border flex-shrink-0 me-2 avatar avatar-lg avatar-rounded border-white border-2">
          										<img src="/assets/img/users/user-01.jpg" alt="Img" />
          									</span>
          									<div>
          										<h5 className="text-white mb-1">Stephan Peralt</h5>
          										<div className="flex items-center">
          										<p className="text-white mb-0 text-xs">Senior Product Designer</p>
          										<span className="mx-1"><i className="text-primary ti ti-point-filled"></i></span>
          										<p className="text-xs">UI/UX Design</p>
          									</div>
          									</div>
          								</div>
          								<a href="#" className="text-white rounded-full btn btn-icon btn-sm edit-top"><i className="ti ti-edit"></i></a>
          							</div>
          							<div className="card-body">
          								<div className="mb-3">
          									<span className="mb-1 text-sm block">Phone Number</span>
          									<p className="text-gray-9">+1 324 3453 545</p>
          								</div>
          								<div className="mb-3">
          									<span className="mb-1 text-sm block">Email Address</span>
          									<p className="text-gray-9">Steperde124@example.com</p>
          								</div>
          								<div className="mb-3">
          									<span className="mb-1 text-sm block">Report Office</span>
          									<p className="text-gray-9">Doglas Martini</p>
          								</div>
          								<div>
          									<span className="mb-1 text-sm block">Joined on</span>
          									<p className="text-gray-9">15  Jan 2024</p>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="flex col-xl-5">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h5>Leave Details</h5>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="border inline-flex items-center btn btn-white btn-sm" data-bs-toggle="dropdown">
          											<i className="me-1 ti ti-calendar"></i>2024
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">2024</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">2023</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">2022</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="items-center row">
          									<div className="col-md-6">
          										<div className="mb-3">
          											<div className="mb-3">
          												<p className="flex items-center"><i className="me-1 text-gray-900 ti ti-circle-filled fs-8"></i>
          													<span className="me-1 font-semibold text-gray-9">1254</span>
          													on time
          												</p>
          											</div>
          											<div className="mb-3">
          												<p className="flex items-center"><i className="me-1 text-green-600 ti ti-circle-filled fs-8"></i>
          													<span className="me-1 font-semibold text-gray-9">32</span>
          													Late Attendance
          												</p>
          											</div>
          											<div className="mb-3">
          												<p className="flex items-center"><i className="me-1 text-primary ti ti-circle-filled fs-8"></i>
          													<span className="me-1 font-semibold text-gray-9">658</span>
          													Work From Home
          												</p>
          											</div>
          											<div className="mb-3">
          												<p className="flex items-center"><i className="me-1 text-red-600 ti ti-circle-filled fs-8"></i>
          													<span className="me-1 font-semibold text-gray-9">14</span>
          													Absent
          												</p>
          											</div>
          											<div>
          												<p className="flex items-center"><i className="me-1 text-yellow-600 ti ti-circle-filled fs-8"></i>
          													<span className="me-1 font-semibold text-gray-9">68</span>
          													Sick Leave
          												</p>
          											</div>
          										</div>
          									</div>
          									<div className="col-md-6">
          										<div className="mb-3 flex justify-content-md-end">
          											<div id="leaves_chart"></div>
          										</div>
          									</div>
          									<div className="col-md-12">
          										<div className="mt-2 form-check">
          											<input className="form-check-input" type="checkbox" id="todo1" />
          											<label className="form-check-label" htmlFor="todo1">Better than  <span className="text-gray-9">85%</span> of Employees</label>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="flex col-xl-3">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h5>Leave Details</h5>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="border inline-flex items-center btn btn-white btn-sm" data-bs-toggle="dropdown">
          											<i className="me-1 ti ti-calendar"></i>2024
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">2024</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">2023</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">2022</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="items-center row">
          									<div className="col-sm-6">
          										<div className="mb-4">
          											<span className="mb-1 block">Total Leaves</span>
          											<h4>16</h4>
          										</div>
          									</div>
          									<div className="col-sm-6">
          										<div className="mb-4">
          											<span className="mb-1 block">Taken</span>
          											<h4>10</h4>
          										</div>
          									</div>
          									<div className="col-sm-6">
          										<div className="mb-4">
          											<span className="mb-1 block">Absent</span>
          											<h4>2</h4>
          										</div>
          									</div>
          									<div className="col-sm-6">
          										<div className="mb-4">
          											<span className="mb-1 block">Request</span>
          											<h4>0</h4>
          										</div>
          									</div>
          									<div className="col-sm-6">
          										<div className="mb-4">
          											<span className="mb-1 block">Worked Days</span>
          											<h4>240</h4>
          										</div>
          									</div>
          									<div className="col-sm-6">
          										<div className="mb-4">
          											<span className="mb-1 block">Loss of Pay</span>
          											<h4>2</h4>
          										</div>
          									</div>
          									<div className="col-sm-12">
          										<div>
          											<a href="#" className="w-full btn btn-dark" data-bs-toggle="modal" data-bs-target="#add_leaves">Apply New Leave</a>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				<div className="row">
          					<div className="flex col-xl-4">
          						<div className="flex-1 card border-primary attendance-bg">
          							<div className="card-body">
          								<div className="mb-4 text-center">
          									<h6 className="mb-1 font-medium text-gray-5">Attendance</h6>
          									<h4>08:35 AM, 11 Mar 2025</h4>
          								</div>
          								<div className="mx-auto mb-3 attendance-circle-progress attendance-progress"  data-value='65'>
          									<span className="progress-left">
          										<span className="progress-bar border-success"></span>
          									</span>
          									<span className="progress-right">
          										<span className="progress-bar border-success"></span>
          									</span>
          									<div className="text-center w-full total-work-hours">
          										<span className="mb-1 text-sm block">Total Hours</span>
          										<h6>5:45:32</h6>
          									</div>
          								</div>
          								<div className="text-center">
          									<div className="mb-3 badge badge-dark badge-md">Production :  3.45 hrs</div>
          									<h6 className="mb-4 font-medium flex items-center justify-center">
          										<i className="me-1 text-primary ti ti-fingerprint"></i>
          										Punch In at  10.00 AM
          									</h6>
          									<a href="#" className="w-full btn btn-primary">Punch Out</a>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="flex col-xl-8">
          						<div className="flex-1 row">
          							<div className="col-xl-3 col-md-6">
          								<div className="card">
          									<div className="card-body">
          										<div className="mb-3 pb-2 border-b">
          											<span className="mb-2 bg-primary avatar avatar-sm"><i className="ti ti-clock-stop"></i></span>
          											<h2 className="mb-2">8.36 / <span className="text-xl text-gray-5"> 9</span></h2>
          											<p className="font-medium truncate">Total Hours Today</p>
          										</div>
          										<div>
          											<p className="text-sm flex items-center">
          												<span className="flex-shrink-0 me-2 bg-green-600 rounded-full avatar avatar-xs">
          													<i className="text-xs ti ti-arrow-up"></i>
          												</span>
          												<span>5% This Week</span>
          											</p>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="col-xl-3 col-md-6">
          								<div className="card">
          									<div className="card-body">
          										<div className="mb-3 pb-2 border-b">
          											<span className="mb-2 bg-gray-900 avatar avatar-sm"><i className="ti ti-clock-up"></i></span>
          											<h2 className="mb-2">10 / <span className="text-xl text-gray-5"> 40</span></h2>
          											<p className="font-medium truncate">Total Hours Week</p>
          										</div>
          										<div>
          											<p className="text-sm flex items-center">
          												<span className="flex-shrink-0 me-2 bg-green-600 rounded-full avatar avatar-xs">
          													<i className="text-xs ti ti-arrow-up"></i>
          												</span>
          												<span>7% Last Week</span>
          											</p>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="col-xl-3 col-md-6">
          								<div className="card">
          									<div className="card-body">
          										<div className="mb-3 pb-2 border-b">
          											<span className="mb-2 bg-blue-600 avatar avatar-sm"><i className="ti ti-calendar-up"></i></span>
          											<h2 className="mb-2">75 / <span className="text-xl text-gray-5"> 98</span></h2>
          											<p className="font-medium truncate">Total Hours Month</p>
          										</div>
          										<div>
          											<p className="text-sm flex items-center truncate">
          												<span className="flex-shrink-0 me-2 bg-red-600 rounded-full avatar avatar-xs">
          													<i className="text-xs ti ti-arrow-down"></i>
          												</span>
          												<span>8% Last Month</span>
          											</p>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="col-xl-3 col-md-6">
          								<div className="card">
          									<div className="card-body">
          										<div className="mb-3 pb-2 border-b">
          											<span className="mb-2 avatar avatar-sm bg-pink"><i className="ti ti-calendar-star"></i></span>
          											<h2 className="mb-2">16 / <span className="text-xl text-gray-5"> 28</span></h2>
          											<p className="font-medium truncate">Overtime this Month</p>
          										</div>
          										<div>
          											<p className="text-sm flex items-center truncate">
          												<span className="flex-shrink-0 me-2 bg-red-600 rounded-full avatar avatar-xs">
          													<i className="text-xs ti ti-arrow-down"></i>
          												</span>
          												<span>6% Last Month</span>
          											</p>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="col-md-12">
          								<div className="card">
          									<div className="card-body">
          										<div className="row">
          											<div className="col-xl-3">
          												<div className="mb-4">
          													<p className="mb-1 flex items-center"><i className="me-1 ti ti-point-filled text-dark-transparent"></i>Total Working hours</p>
          													<h3>12h 36m</h3>
          												</div>
          											</div>
          											<div className="col-xl-3">
          												<div className="mb-4">
          													<p className="mb-1 flex items-center"><i className="me-1 text-green-600 ti ti-point-filled"></i>Productive Hours</p>
          													<h3>08h 36m</h3>
          												</div>
          											</div>
          											<div className="col-xl-3">
          												<div className="mb-4">
          													<p className="mb-1 flex items-center"><i className="me-1 text-yellow-600 ti ti-point-filled"></i>Break hours</p>
          													<h3>22m 15s</h3>
          												</div>
          											</div>
          											<div className="col-xl-3">
          												<div className="mb-4">
          													<p className="mb-1 flex items-center"><i className="me-1 text-blue-600 ti ti-point-filled"></i>Overtime</p>
          													<h3>02h 15m</h3>
          												</div>
          											</div>
          										</div>
          										<div className="row">
          											<div className="col-md-12">
          												<div className="mb-3 progress bg-transparent-dark" style="height: 24px;">
          													<div className="bg-white rounded progress-bar" role="progressbar" style="width: 18%;"></div>
          													<div className="rounded me-2 bg-green-600 progress-bar" role="progressbar" style="width: 18%;"></div>
          													<div className="rounded me-2 bg-yellow-600 progress-bar" role="progressbar" style="width: 5%;"></div>
          													<div className="rounded me-2 bg-green-600 progress-bar" role="progressbar" style="width: 28%;"></div>
          													<div className="rounded me-2 bg-yellow-600 progress-bar" role="progressbar" style="width: 17%;"></div>
          													<div className="rounded me-2 bg-green-600 progress-bar" role="progressbar" style="width: 22%;"></div>
          													<div className="rounded me-2 bg-yellow-600 progress-bar" role="progressbar" style="width: 5%;"></div>
          													<div className="rounded me-2 bg-blue-600 progress-bar" role="progressbar" style="width: 3%;"></div>
          													<div className="rounded bg-blue-600 progress-bar" role="progressbar" style="width: 2%;"></div>
          													<div className="bg-white rounded progress-bar" role="progressbar" style="width: 18%;"></div>
          												</div>
          												
          											</div>
          											<div className="co-md-12">
          												<div className="flex-wrap flex items-center justify-between row-gap-2">
          													<span className="text-xs">06:00</span>
          													<span className="text-xs">07:00</span>
          													<span className="text-xs">08:00</span>
          													<span className="text-xs">09:00</span>
          													<span className="text-xs">10:00</span>
          													<span className="text-xs">11:00</span>
          													<span className="text-xs">12:00</span>
          													<span className="text-xs">01:00</span>
          													<span className="text-xs">02:00</span>
          													<span className="text-xs">03:00</span>
          													<span className="text-xs">04:00</span>
          													<span className="text-xs">05:00</span>
          													<span className="text-xs">06:00</span>
          													<span className="text-xs">07:00</span>
          													<span className="text-xs">08:00</span>
          													<span className="text-xs">09:00</span>
          													<span className="text-xs">10:00</span>
          													<span className="text-xs">11:00</span>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				<div className="row">
          					<div className="flex col-xl-6">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h5>Projects</h5>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="border-0 border inline-flex items-center btn btn-white dropdown-toggle btn-sm" data-bs-toggle="dropdown">
          											Ongoing Projects
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">All Projects</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Ongoing Projects</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="row">
          									<div className="col-md-6">
          										<div className="mb-4 card shadow-none mb-md-0">
          											<div className="card-body">
          												<div className="mb-3 flex items-center justify-between">
          													<h6>Office Management</h6>
          													<div className="dropdown">
          														<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          															<i className="ti ti-dots-vertical"></i>
          														</a>
          														<ul className="p-3 dropdown-menu dropdown-menu-end">
          															<li>
          																<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
          															</li>
          															<li>
          																<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          															</li>
          														</ul>
          													</div>
          												</div>
          												<div>
          													<div className="mb-3 flex items-center">
          														<a href="javascript:void(0);" className="avatar">
          															<img src="/assets/img/users/user-32.jpg" className="rounded-full img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-normal"><a href="javascript:void(0);">Anthony Lewis</a></h6>
          															<span className="text-sm block">Project Leader</span>
          														</div>
          													</div>
          													<div className="mb-3 flex items-center">
          														<a href="javascript:void(0);" className="rounded-full avatar bg-soft-primary">
          															<i className="text-primary text-base ti ti-calendar"></i>
          														</a>
          														<div className="ms-2">
          															<h6 className="font-normal">14 Jan 2024</h6>
          															<span className="text-sm block">Deadline</span>
          														</div>
          													</div>
          													<div className="border rounded p-2 mb-3 flex items-center justify-between bg-transparent-light border-dashed">
          														<div className="flex items-center">
          															<span className="me-1 rounded-full avatar avatar-sm bg-success-transparent"><i className="text-base ti ti-checklist"></i></span>
          															<p>Tasks : <span className="text-gray-9">6 </span> /10</p>
          														</div>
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
          																+2
          															</a>
          														</div>
          													</div>
          													<div className="p-2 rounded flex items-center justify-between bg-soft-secondary">
          														<p className="mb-0 text-secondary truncate">Time Spent</p>
          														<h5 className="text-secondary truncate">65/120 <span className="text-sm font-normal">Hrs</span></h5>
          													</div>
          												</div>
          											</div>
          										</div>
          									</div>
          									<div className="col-md-6">
          										<div className="mb-0 card shadow-none">
          											<div className="card-body">
          												<div className="mb-3 flex items-center justify-between">
          													<h6>Office Management</h6>
          													<div className="dropdown">
          														<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          															<i className="ti ti-dots-vertical"></i>
          														</a>
          														<ul className="p-3 dropdown-menu dropdown-menu-end">
          															<li>
          																<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
          															</li>
          															<li>
          																<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          															</li>
          														</ul>
          													</div>
          												</div>
          												<div>
          													<div className="mb-3 flex items-center">
          														<a href="javascript:void(0);" className="avatar">
          															<img src="/assets/img/users/user-33.jpg" className="rounded-full img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-normal"><a href="javascript:void(0);">Anthony Lewis</a></h6>
          															<span className="text-sm block">Project Leader</span>
          														</div>
          													</div>
          													<div className="mb-3 flex items-center">
          														<a href="javascript:void(0);" className="rounded-full avatar bg-soft-primary">
          															<i className="text-primary text-base ti ti-calendar"></i>
          														</a>
          														<div className="ms-2">
          															<h6 className="font-normal">14 Jan 2024</h6>
          															<span className="text-sm block">Deadline</span>
          														</div>
          													</div>
          													<div className="border rounded p-2 mb-3 flex items-center justify-between bg-transparent-light border-dashed">
          														<div className="flex items-center">
          															<span className="me-1 rounded-full avatar avatar-sm bg-success-transparent"><i className="text-base ti ti-checklist"></i></span>
          															<p>Tasks : <span className="text-gray-9">6 </span> /10</p>
          														</div>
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
          																+2
          															</a>
          														</div>
          													</div>
          													<div className="p-2 rounded flex items-center justify-between bg-soft-secondary">
          														<p className="mb-0 text-secondary truncate">Time Spent</p>
          														<h5 className="text-secondary truncate">65/120 <span className="text-sm font-normal">Hrs</span></h5>
          													</div>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="flex col-xl-6">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h5>Tasks</h5>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="border-0 border inline-flex items-center btn btn-white dropdown-toggle btn-sm" data-bs-toggle="dropdown">
          											All Projects
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">All Projects</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Ongoing Projects</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="list-group list-group-flush">
          									<div className="border rounded mb-3 p-2 list-group-item">
          										<div className="items-center row row-gap-3">
          											<div className="col-md-8">
          												<div className="flex items-center todo-inbox-check">
          													<span><i className="me-2 ti ti-grid-dots"></i></span>
          													<div className="form-check">
          														<input className="form-check-input" type="checkbox" />
          													</div>
          													<span className="me-2 flex items-center rating-select"><i className="ti ti-star-filled filled"></i></span>
          													<div className="strike-info">
          														<h4 className="text-sm truncate">Patient appointment booking</h4>
          													</div>
          												</div>
          											</div>
          											<div className="col-md-4">
          												<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          													<span className="me-2 inline-flex items-center badge bg-soft-pink"><i className="me-1 fas fa-circle fs-6"></i>Onhold</span>
          													<div className="flex items-center">
          														<div className="avatar-list-stacked avatar-group-sm">
          															<span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-13.jpg" alt="img" />
          															</span>
          															<span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          															</span>
          															<span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          															</span>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          									</div>
          									<div className="border rounded mb-3 p-2 list-group-item">
          										<div className="items-center row row-gap-3">
          											<div className="col-md-8">
          												<div className="flex items-center todo-inbox-check">
          													<span><i className="me-2 ti ti-grid-dots"></i></span>
          													<div className="form-check">
          														<input className="form-check-input" type="checkbox" />
          													</div>
          													<span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          													<div className="strike-info">
          														<h4 className="text-sm truncate">Appointment booking with payment</h4>
          													</div>
          												</div>
          											</div>
          											<div className="col-md-4">
          												<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          													<span className="me-2 flex items-center badge bg-transparent-purple"><i className="me-1 fas fa-circle fs-6"></i>Inprogress</span>
          													<div className="flex items-center">
          														<div className="avatar-list-stacked avatar-group-sm">
          															<span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-20.jpg" alt="img" />
          															</span>
          															<span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-21.jpg" alt="img" />
          															</span>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          									</div>
          									<div className="border rounded mb-3 p-2 list-group-item">
          										<div className="items-center row row-gap-3">
          											<div className="col-md-8">
          												<div className="flex items-center todo-inbox-check">
          													<span><i className="me-2 ti ti-grid-dots"></i></span>
          													<div className="form-check">
          														<input className="form-check-input" type="checkbox" />
          													</div>
          													<span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          													<div className="strike-info">
          														<h4 className="text-sm truncate">Patient and Doctor video conferencing</h4>
          													</div>
          												</div>
          											</div>
          											<div className="col-md-4">
          												<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          													<span className="me-2 items-center badge badge-soft-success"><i className="me-1 fas fa-circle fs-6"></i>Completed</span>
          													<div className="flex items-center">
          														<div className="avatar-list-stacked avatar-group-sm">
          															<span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-28.jpg" alt="img" />
          															</span>
          															<span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          															</span>
          															<span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-24.jpg" alt="img" />
          															</span>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          									</div>
          									<div className="border rounded mb-3 p-2 list-group-item">
          										<div className="items-center row row-gap-3">
          											<div className="col-md-8">
          												<div className="flex items-center todo-inbox-check todo-strike-content">
          													<span><i className="me-2 ti ti-grid-dots"></i></span>
          													<div className="form-check">
          														<input className="form-check-input" type="checkbox" checked="" />
          													</div>
          													<span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          													<div className="strike-info">
          														<h4 className="text-sm truncate">Private chat module</h4>
          													</div>
          												</div>
          											</div>
          											<div className="col-md-4">
          												<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          													<span className="me-2 flex items-center badge badge-secondary-transparent"><i className="me-1 fas fa-circle fs-6"></i>Pending</span>
          													<div className="flex items-center">
          														<div className="avatar-list-stacked avatar-group-sm">
          															<span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-23.jpg" alt="img" />
          															</span>
          															<span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-24.jpg" alt="img" />
          															</span>
          															<span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-25.jpg" alt="img" />
          															</span>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          									</div>
          									<div className="border rounded p-2 list-group-item">
          										<div className="items-center row row-gap-3">
          											<div className="col-md-8">
          												<div className="flex items-center todo-inbox-check">
          													<span><i className="me-2 ti ti-grid-dots"></i></span>
          													<div className="form-check">
          														<input className="form-check-input" type="checkbox" />
          													</div>
          													<span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          													<div className="strike-info">
          														<h4 className="text-sm truncate">Go-Live and Post-Implementation Support</h4>
          													</div>
          												</div>
          											</div>
          											<div className="col-md-4">
          												<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          													<span className="me-2 flex items-center badge bg-transparent-purple"><i className="me-1 fas fa-circle fs-6"></i>Inprogress</span>
          													<div className="flex items-center">
          														<div className="avatar-list-stacked avatar-group-sm">
          															<span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-28.jpg" alt="img" />
          															</span>
          															<span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          															</span>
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
          				</div>
          				<div className="row">
          					<div className="flex col-xl-5">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h5>Performance</h5>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="border inline-flex items-center btn btn-white btn-sm" data-bs-toggle="dropdown">
          											<i className="me-1 ti ti-calendar"></i>2024
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">2024</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">2023</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">2022</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="card-body">
          								<div>
          									<div className="rounded p-2 bg-gray-100 flex items-center">
          										<h3 className="me-2">98%</h3>
          										<span className="me-1 badge badge-outline-success bg-success-transparent rounded-pill">12%</span>
          										<span>vs last years</span>
          									</div>
          									<div id="performance_chart2"></div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="flex col-xl-4">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h5>My Skills</h5>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="border inline-flex items-center btn btn-white btn-sm" data-bs-toggle="dropdown">
          											<i className="me-1 ti ti-calendar"></i>2024
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">2024</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">2023</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">2022</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="card-body">
          								<div>
          									<div className="border rounded p-2 mb-2 border-dashed bg-transparent-light">
          										<div className="flex items-center justify-between">
          											<div className="flex items-center">
          												<span className="border me-2 rounded-xl block border-2 h-12 border-primary"></span>
          												<div>
          													<h6 className="mb-1 font-medium">Figma</h6>
          													<p>Updated : 15 May 2025</p>
          												</div>
          											</div>
          											<div className="circle-progress circle-progress-md"  data-value='95'>
          												<span className="progress-left">
          													<span className="progress-bar border-primary"></span>
          												</span>
          												<span className="progress-right">
          													<span className="progress-bar border-primary"></span>
          												</span>
          												<div className="progress-value">95%</div>
          											</div>
          										</div>
          									</div>
          									<div className="border rounded p-2 mb-2 border-dashed bg-transparent-light">
          										<div className="flex items-center justify-between">
          											<div className="flex items-center">
          												<span className="border me-2 rounded-xl block border-2 h-12 border-success"></span>
          												<div>
          													<h6 className="mb-1 font-medium">HTML</h6>
          													<p>Updated : 12 May 2025</p>
          												</div>
          											</div>
          											<div className="circle-progress circle-progress-md"  data-value='85'>
          												<span className="progress-left">
          													<span className="progress-bar border-success"></span>
          												</span>
          												<span className="progress-right">
          													<span className="progress-bar border-success"></span>
          												</span>
          												<div className="progress-value">85%</div>
          											</div>
          										</div>
          									</div>
          									<div className="border rounded p-2 mb-2 border-dashed bg-transparent-light">
          										<div className="flex items-center justify-between">
          											<div className="flex items-center">
          												<span className="border me-2 rounded-xl block border-2 h-12 border-purple"></span>
          												<div>
          													<h6 className="mb-1 font-medium">CSS</h6>
          													<p>Updated : 12 May 2025</p>
          												</div>
          											</div>
          											<div className="circle-progress circle-progress-md"  data-value='70'>
          												<span className="progress-left">
          													<span className="progress-bar border-purple"></span>
          												</span>
          												<span className="progress-right">
          													<span className="progress-bar border-purple"></span>
          												</span>
          												<div className="progress-value">70%</div>
          											</div>
          										</div>
          									</div>
          									<div className="border rounded p-2 mb-2 border-dashed bg-transparent-light">
          										<div className="flex items-center justify-between">
          											<div className="flex items-center">
          												<span className="border me-2 rounded-xl block border-2 h-12 border-info"></span>
          												<div>
          													<h6 className="mb-1 font-medium">Wordpress</h6>
          													<p>Updated : 15 May 2025</p>
          												</div>
          											</div>
          											<div className="circle-progress circle-progress-md"  data-value='61'>
          												<span className="progress-left">
          													<span className="progress-bar border-info"></span>
          												</span>
          												<span className="progress-right">
          													<span className="progress-bar border-info"></span>
          												</span>
          												<div className="progress-value">61%</div>
          											</div>
          										</div>
          									</div>
          									<div className="border rounded p-2 border-dashed bg-transparent-light">
          										<div className="flex items-center justify-between">
          											<div className="flex items-center">
          												<span className="border me-2 rounded-xl block border-2 h-12 border-dark"></span>
          												<div>
          													<h6 className="mb-1 font-medium">Javascript</h6>
          													<p>Updated : 13 May 2025</p>
          												</div>
          											</div>
          											<div className="circle-progress circle-progress-md"  data-value='58'>
          												<span className="progress-left">
          													<span className="progress-bar border-dark"></span>
          												</span>
          												<span className="progress-right">
          													<span className="progress-bar border-dark"></span>
          												</span>
          												<div className="progress-value">58%</div>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="flex col-xl-3">
          						<div className="flex-1">
          							<div className="mb-3 bg-gray-900 card card-bg-5">
          								<div className="card-body">
          									<div className="text-center">
          										<h5 className="text-white mb-4">Team Birthday</h5>
          										<span className="mb-2 avatar avatar-xl avatar-rounded">
          											<img src="/assets/img/users/user-35.jpg" alt="Img" />
          										</span>
          										<div className="mb-3">
          											<h6 className="text-white mb-1 font-medium">Andrew Jermia</h6>
          											<p>IOS Developer</p>
          										</div>
          										<a href="#" className="btn btn-sm btn-primary">Send Wishes</a>
          									</div>
          								</div>
          							</div>
          							<div className="mb-3 bg-secondary card">
          								<div className="p-3 flex items-center justify-between card-body">
          									<div>
          										<h5 className="text-white mb-1">Leave Policy</h5>
          										<p className="text-white">Last Updated : Today</p>
          									</div>
          									<a href="#" className="px-3 btn btn-white btn-sm">View All</a>
          								</div>
          							</div>
          							<div className="bg-yellow-600 card">
          								<div className="p-3 flex items-center justify-between card-body">
          									<div>
          										<h5 className="mb-1">Next Holiday</h5>
          										<p className="text-gray-9">Diwali, 15 Sep 2025</p>
          									</div>
          									<a href="/holidays" className="px-3 btn btn-white btn-sm">View All</a>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				<div className="row">
          					<div className="flex col-xl-4">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between">
          									<h5>Team Members</h5>
          									<div>
          										<a href="#" className="btn btn-light btn-sm">View All</a>
          									</div>
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="mb-4 flex items-center justify-between">
          									<div className="flex items-center">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          											<img src="/assets/img/users/user-27.jpg" className="border rounded-full border-2" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="mb-1 text-sm font-medium truncate"><a href="#">Alexander Jermai</a></h6>
          											<p className="text-sm">UI/UX Designer</p>
          										</div>
          									</div>
          									<div className="flex items-center">
          										<a href="#" className="me-2 btn btn-light btn-icon btn-sm"><i className="text-base ti ti-phone"></i></a>
          										<a href="#" className="me-2 btn btn-light btn-icon btn-sm"><i className="text-base ti ti-mail-bolt"></i></a>
          										<a href="#" className="btn btn-light btn-icon btn-sm"><i className="text-base ti ti-brand-hipchat"></i></a>
          									</div>
          								</div>
          								<div className="mb-4 flex items-center justify-between">
          									<div className="flex items-center">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          											<img src="/assets/img/users/user-42.jpg" className="border rounded-full border-2" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="mb-1 text-sm font-medium truncate"><a href="#">Doglas Martini</a></h6>
          											<p className="text-sm">Product Designer</p>
          										</div>
          									</div>
          									<div className="flex items-center">
          										<a href="#" className="me-2 btn btn-light btn-icon btn-sm"><i className="text-base ti ti-phone"></i></a>
          										<a href="#" className="me-2 btn btn-light btn-icon btn-sm"><i className="text-base ti ti-mail-bolt"></i></a>
          										<a href="#" className="btn btn-light btn-icon btn-sm"><i className="text-base ti ti-brand-hipchat"></i></a>
          									</div>
          								</div>
          								<div className="mb-4 flex items-center justify-between">
          									<div className="flex items-center">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          											<img src="/assets/img/users/user-43.jpg" className="border rounded-full border-2" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="mb-1 text-sm font-medium truncate"><a href="#">Daniel Esbella</a></h6>
          											<p className="text-sm">Project Manager</p>
          										</div>
          									</div>
          									<div className="flex items-center">
          										<a href="#" className="me-2 btn btn-light btn-icon btn-sm"><i className="text-base ti ti-phone"></i></a>
          										<a href="#" className="me-2 btn btn-light btn-icon btn-sm"><i className="text-base ti ti-mail-bolt"></i></a>
          										<a href="#" className="btn btn-light btn-icon btn-sm"><i className="text-base ti ti-brand-hipchat"></i></a>
          									</div>
          								</div>
          								<div className="mb-4 flex items-center justify-between">
          									<div className="flex items-center">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          											<img src="/assets/img/users/user-11.jpg" className="border rounded-full border-2" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="mb-1 text-sm font-medium truncate"><a href="#">Daniel Esbella</a></h6>
          											<p className="text-sm">Team Lead</p>
          										</div>
          									</div>
          									<div className="flex items-center">
          										<a href="#" className="me-2 btn btn-light btn-icon btn-sm"><i className="text-base ti ti-phone"></i></a>
          										<a href="#" className="me-2 btn btn-light btn-icon btn-sm"><i className="text-base ti ti-mail-bolt"></i></a>
          										<a href="#" className="btn btn-light btn-icon btn-sm"><i className="text-base ti ti-brand-hipchat"></i></a>
          									</div>
          								</div>
          								<div className="mb-4 flex items-center justify-between">
          									<div className="flex items-center">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          											<img src="/assets/img/users/user-44.jpg" className="border rounded-full border-2" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="mb-1 text-sm font-medium truncate"><a href="#">Stephan Peralt</a></h6>
          											<p className="text-sm">Team Lead</p>
          										</div>
          									</div>
          									<div className="flex items-center">
          										<a href="#" className="me-2 btn btn-light btn-icon btn-sm"><i className="text-base ti ti-phone"></i></a>
          										<a href="#" className="me-2 btn btn-light btn-icon btn-sm"><i className="text-base ti ti-mail-bolt"></i></a>
          										<a href="#" className="btn btn-light btn-icon btn-sm"><i className="text-base ti ti-brand-hipchat"></i></a>
          									</div>
          								</div>
          								<div className="flex items-center justify-between">
          									<div className="flex items-center">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          											<img src="/assets/img/users/user-54.jpg" className="border rounded-full border-2" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="mb-1 text-sm font-medium truncate"><a href="#">Andrew Jermia</a></h6>
          											<p className="text-sm">Project  Lead</p>
          										</div>
          									</div>
          									<div className="flex items-center">
          										<a href="#" className="me-2 btn btn-light btn-icon btn-sm"><i className="text-base ti ti-phone"></i></a>
          										<a href="#" className="me-2 btn btn-light btn-icon btn-sm"><i className="text-base ti ti-mail-bolt"></i></a>
          										<a href="#" className="btn btn-light btn-icon btn-sm"><i className="text-base ti ti-brand-hipchat"></i></a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="flex col-xl-4">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between">
          									<h5>Notifications</h5>
          									<div>
          										<a href="#" className="btn btn-light btn-sm">View All</a>
          									</div>
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="mb-4 flex items-start">
          									<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          										<img src="/assets/img/users/user-27.jpg" className="border rounded-full border-2" alt="img" />
          									</a>
          									<div className="ms-2">
          										<h6 className="mb-1 text-sm font-medium truncate">Lex Murphy requested access to UNIX </h6>
          										<p className="mb-2 text-sm">Today at 9:42 AM</p>
          										<div className="flex items-center">
          											<a href="#" className="border flex-shrink-0 me-2 avatar avatar-sm"><img src="/assets/img/social/pdf-icon.svg" className="w-auto h-auto" alt="Img" /></a>
          											<h6 className="font-normal"><a href="#">EY_review.pdf</a></h6>
          										</div>
          									</div>
          								</div>
          								<div className="mb-4 flex items-start">
          									<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          										<img src="/assets/img/users/user-28.jpg" className="border rounded-full border-2" alt="img" />
          									</a>
          									<div className="ms-2">
          										<h6 className="mb-1 text-sm font-medium truncate">Lex Murphy requested access to UNIX </h6>
          										<p className="mb-0 text-sm">Today at 10:00 AM</p>
          									</div>
          								</div>
          								<div className="mb-4 flex items-start">
          									<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          										<img src="/assets/img/users/user-29.jpg" className="border rounded-full border-2" alt="img" />
          									</a>
          									<div className="ms-2">
          										<h6 className="mb-1 text-sm font-medium truncate">Lex Murphy requested access to UNIX </h6>
          										<p className="mb-2 text-sm">Today at 10:50 AM</p>
          										<div className="flex items-center">
          											<a href="#" className="me-2 btn btn-primary btn-sm">Approve</a>
          											<a href="#" className="btn btn-outline-primary btn-sm">Decline</a>
          										</div>
          									</div>
          								</div>
          								<div className="mb-4 flex items-start">
          									<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          										<img src="/assets/img/users/user-30.jpg" className="border rounded-full border-2" alt="img" />
          									</a>
          									<div className="ms-2">
          										<h6 className="mb-1 text-sm font-medium truncate">Lex Murphy requested access to UNIX </h6>
          										<p className="mb-0 text-sm">Today at 12:00 PM</p>
          									</div>
          								</div>
          								<div className="flex items-start">
          									<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          										<img src="/assets/img/users/user-33.jpg" className="border rounded-full border-2" alt="img" />
          									</a>
          									<div className="ms-2">
          										<h6 className="mb-1 text-sm font-medium truncate">Lex Murphy requested access to UNIX </h6>
          										<p className="mb-0 text-sm">Today at 05:00 PM</p>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="flex col-xl-4">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h5>Meetings Schedule</h5>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="border inline-flex items-center btn btn-white btn-sm" data-bs-toggle="dropdown">
          											<i className="me-1 ti ti-calendar"></i>Today
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Today</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Month</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Year</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="card-body schedule-timeline">
          								<div className="flex items-start">
          									<div className="flex items-center active-time">
          										<span>09:25 AM</span>
          										<span><i className="text-primary text-xl ti ti-point-filled"></i></span>
          									</div>
          									<div className="pb-4 ps-3 flex-1 timeline-flow">
          										<div className="p-2 rounded bg-gray-100">
          											<p className="mb-1 font-medium text-gray-9">Marketing Strategy Presentation</p>
          											<span>Marketing</span>
          										</div>
          									</div>
          								</div>
          								<div className="flex items-start">
          									<div className="flex items-center active-time">
          										<span>09:20 AM</span>
          										<span><i className="text-secondary text-xl ti ti-point-filled"></i></span>
          									</div>
          									<div className="pb-4 ps-3 flex-1 timeline-flow">
          										<div className="p-2 rounded bg-gray-100">
          											<p className="mb-1 font-medium text-gray-9">Design Review Hospital, doctors Management Project</p>
          											<span>Review</span>
          										</div>
          									</div>
          								</div>
          								<div className="flex items-start">
          									<div className="flex items-center active-time">
          										<span>09:18 AM</span>
          										<span><i className="text-yellow-600 text-xl ti ti-point-filled"></i></span>
          									</div>
          									<div className="pb-4 ps-3 flex-1 timeline-flow">
          										<div className="p-2 rounded bg-gray-100">
          											<p className="mb-1 font-medium text-gray-9">Birthday Celebration of Employee</p>
          											<span>Celebration</span>
          										</div>
          									</div>
          								</div>
          								<div className="flex items-start">
          									<div className="flex items-center active-time">
          										<span>09:10 AM</span>
          										<span><i className="text-green-600 text-xl ti ti-point-filled"></i></span>
          									</div>
          									<div className="ps-3 flex-1 timeline-flow">
          										<div className="p-2 rounded bg-gray-100">
          											<p className="mb-1 font-medium text-gray-9">Update of Project Flow</p>
          											<span>Development</span>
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
    </MainWrapper>
  );
}
