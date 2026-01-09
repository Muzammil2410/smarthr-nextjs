import { MainWrapper } from "@/components/layout/main-wrapper";

export default function AttendanceEmployeePage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Employee Attendance</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Employee
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Employee Attendance</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
          								<a href="/attendance-admin" className="text-white me-1 bg-primary btn btn-icon btn-sm active"><i className="ti ti-brand-days-counter"></i></a>
          								<a href="/attendance-admin" className="btn btn-icon btn-sm"><i className="ti ti-calendar-event"></i></a>
          							</div>
          						</div>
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
          							<a href="#" className="flex items-center btn btn-primary" data-bs-toggle="modal" data-bs-target="#attendance_report"><i className="me-2 ti ti-file-analytics"></i>Report</a>
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          				<div className="row">
          					<div className="flex col-xl-3 col-lg-4">
          						<div className="flex-1 card">
          							<div className="card-body">
          								<div className="mb-3 text-center">
          									<h6 className="mb-2 font-medium text-gray-5">Good Morning, Adrian</h6>
          									<h4>08:35 AM, 11 Mar 2025</h4>
          								</div>
          								<div className="mx-auto mb-3 attendance-circle-progress"  data-value='65'>
          									<span className="progress-left">
          										<span className="progress-bar border-success"></span>
          									</span>
          									<span className="progress-right">
          										<span className="progress-bar border-success"></span>
          									</span>
          									<div className="avatar avatar-xxl avatar-rounded">
          										<img src="/assets/img/profiles/avatar-27.jpg" alt="Img" />
          									</div>
          								</div>
          								<div className="text-center">
          									<div className="mb-3 badge badge-md badge-primary">Production :  3.45 hrs</div>
          									<h6 className="mb-3 font-medium flex items-center justify-center">
          										<i className="me-1 text-primary ti ti-fingerprint"></i>
          										Punch In at  10.00 AM
          									</h6>
          									<a href="#" className="w-full btn btn-dark">Punch Out</a>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="flex col-xl-9 col-lg-8">
          						<div className="flex-1 row">
          							<div className="col-xl-3 col-md-6">
          								<div className="card">
          									<div className="card-body">
          										<div className="mb-2 pb-2 border-b">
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
          										<div className="mb-2 pb-2 border-b">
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
          										<div className="mb-2 pb-2 border-b">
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
          										<div className="mb-2 pb-2 border-b">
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
          												<div className="mb-3">
          													<p className="mb-1 flex items-center"><i className="me-1 ti ti-point-filled text-dark-transparent"></i>Total Working hours</p>
          													<h3>12h 36m</h3>
          												</div>
          											</div>
          											<div className="col-xl-3">
          												<div className="mb-3">
          													<p className="mb-1 flex items-center"><i className="me-1 text-green-600 ti ti-point-filled"></i>Productive Hours</p>
          													<h3>08h 36m</h3>
          												</div>
          											</div>
          											<div className="col-xl-3">
          												<div className="mb-3">
          													<p className="mb-1 flex items-center"><i className="me-1 text-yellow-600 ti ti-point-filled"></i>Break hours</p>
          													<h3>22m 15s</h3>
          												</div>
          											</div>
          											<div className="col-xl-3">
          												<div className="mb-3">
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
          
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Employee Attendance</h5>
          						<div className="flex-wrap flex items-center my-xl-auto right-content row-gap-3">
          							<div className="me-3">
          								<div className="relative input-icon-end">
          									<input type="text" className="form-control date-range bookingrange" placeholder="dd/mm/yyyy - dd/mm/yyyy" />
          									<span className="input-icon-addon">
          										<i className="ti ti-chevron-down"></i>
          									</span>
          								</div>
          							</div>
          							<div className="me-3 dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Select Status
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Present</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Absent</a>
          									</li>
          								</ul>
          							</div>
          							<div className="dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Sort By : Last 7 Days
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Recently Added</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Ascending</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Desending</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last Month</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last 7 Days</a>
          									</li>
          								</ul>
          							</div>
          						</div>
          					</div>
          					<div className="p-0 card-body">
          						<div className="custom-datatable-filter table-responsive">
          							<table className="table datatable">
          								<thead className="thead-light">
          									<tr>
          										<th>Date</th>
          										<th>Check In</th>
          										<th>Status</th>
          										<th>Check Out</th>
          										<th>Break</th>
          										<th>Late</th>
          										<th>Overtime</th>
          										<th>Production Hours</th>
          									</tr>
          								</thead>
          								<tbody>
          									<tr>
          										<td>
          											14 Jan 2024
          										</td>
          										<td>09:00 AM</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success-transparent">
          												<i className="me-1 ti ti-point-filled"></i>Present
          											</span>
          										</td>
          										<td>
          											06:45 PM
          										</td>
          										<td>30 Min</td>
          										<td>
          											32 Min
          										</td>
          										<td>20 Min</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success">
          												<i className="me-1 ti ti-clock-hour-11"></i>8.55 Hrs
          											</span>
          										</td>										
          									</tr>
          									<tr>
          										<td>
          											21 Jan 2024
          										</td>
          										<td>09:00 AM</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success-transparent">
          												<i className="me-1 ti ti-point-filled"></i>Present
          											</span>
          										</td>
          										<td>
          											06:12 PM
          										</td>
          										<td>20 Min</td>
          										<td>
          											-
          										</td>
          										<td>45 Min</td>
          										<td>
          											<span className="inline-flex items-center badge badge-danger">
          												<i className="me-1 ti ti-clock-hour-11"></i>7.54 Hrs
          											</span>
          										</td>										
          									</tr>
          									<tr>
          										<td>
          											20 Feb 2024
          										</td>
          										<td>09:00 AM</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success-transparent">
          												<i className="me-1 ti ti-point-filled"></i>Present
          											</span>
          										</td>
          										<td>
          											06:13 PM
          										</td>
          										<td>50 Min</td>
          										<td>
          											-
          										</td>
          										<td>33 Min</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success">
          												<i className="me-1 ti ti-clock-hour-11"></i>8.45 Hrs
          											</span>
          										</td>										
          									</tr>
          									<tr>
          										<td>
          											15 Mar 2024
          										</td>
          										<td>09:00 AM</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success-transparent">
          												<i className="me-1 ti ti-point-filled"></i>Present
          											</span>
          										</td>
          										<td>
          											06:23 PM
          										</td>
          										<td>41 Min</td>
          										<td>
          											-
          										</td>
          										<td>50 Min</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success">
          												<i className="me-1 ti ti-clock-hour-11"></i>8.35 Hrs
          											</span>
          										</td>										
          									</tr>
          									<tr>
          										<td>
          											12 Apr 2024
          										</td>
          										<td>09:00 AM</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success-transparent">
          												<i className="me-1 ti ti-point-filled"></i>Present
          											</span>
          										</td>
          										<td>
          											06:43 PM
          										</td>
          										<td>23 Min</td>
          										<td>
          											-
          										</td>
          										<td>10 Min</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success">
          												<i className="me-1 ti ti-clock-hour-11"></i>8.22 Hrs
          											</span>
          										</td>										
          									</tr>
          									<tr>
          										<td>
          											20 Apr 2024
          										</td>
          										<td>09:00 AM</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success-transparent">
          												<i className="me-1 ti ti-point-filled"></i>Present
          											</span>
          										</td>
          										<td>
          											07:15 PM
          										</td>
          										<td>03 Min</td>
          										<td>
          											-
          										</td>
          										<td>-</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success">
          												<i className="me-1 ti ti-clock-hour-11"></i>8.32 Hrs
          											</span>
          										</td>										
          									</tr>
          									<tr>
          										<td>
          											06 Jul 2024
          										</td>
          										<td>09:00 AM</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success-transparent">
          												<i className="me-1 ti ti-point-filled"></i>Present
          											</span>
          										</td>
          										<td>
          											07:13 PM
          										</td>
          										<td>32 Min</td>
          										<td>
          											-
          										</td>
          										<td>-</td>
          										<td>
          											<span className="inline-flex items-center badge badge-info">
          												<i className="me-1 ti ti-clock-hour-11"></i>9.15 Hrs
          											</span>
          										</td>										
          									</tr>
          									<tr>
          										<td>
          											02 Sep 2024
          										</td>
          										<td>09:00 AM</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success-transparent">
          												<i className="me-1 ti ti-point-filled"></i>Present
          											</span>
          										</td>
          										<td>
          											09:17 PM
          										</td>
          										<td>14 Min</td>
          										<td>
          											12 Min
          										</td>
          										<td>-</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success">
          												<i className="me-1 ti ti-clock-hour-11"></i>8.35Hrs
          											</span>
          										</td>										
          									</tr>
          									<tr>
          										<td>
          											10 Dec 2024
          										</td>
          										<td>09:00 AM</td>
          										<td>
          											<span className="inline-flex items-center badge badge-danger-transparent">
          												<i className="me-1 ti ti-point-filled"></i>Absent
          											</span>
          										</td>
          										<td>
          											09:23 PM
          										</td>
          										<td>10 Min</td>
          										<td>
          											-
          										</td>
          										<td>45 Min</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success">
          												<i className="me-1 ti ti-clock-hour-11"></i>9.25 Hrs
          											</span>
          										</td>										
          									</tr>
          									<tr>
          										<td>
          											15 Nov 2024
          										</td>
          										<td>09:00 AM</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success-transparent">
          												<i className="me-1 ti ti-point-filled"></i>Present
          											</span>
          										</td>
          										<td>
          											08:15 PM
          										</td>
          										<td>12 Min</td>
          										<td>
          											-
          										</td>
          										<td>-</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success">
          												<i className="me-1 ti ti-clock-hour-11"></i>8.35Hrs
          											</span>
          										</td>										
          									</tr>
          								</tbody>
          							</table>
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
