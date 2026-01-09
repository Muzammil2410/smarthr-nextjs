import { MainWrapper } from "@/components/layout/main-wrapper";

export default function AttendanceAdminPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Attendance Admin</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Employee
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Attendance Admin</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
          								<a href="/attendance-employee" className="me-1 btn btn-icon btn-sm"><i
          										className="ti ti-brand-days-counter"></i></a>
          								<a href="/attendance-admin" className="text-white bg-primary btn btn-icon btn-sm active"><i
          										className="ti ti-calendar-event"></i></a>
          							</div>
          						</div>
          						<div className="me-2 mb-2">
          							<div className="dropdown">
          								<a href="javascript:void(0);"
          									className="inline-flex items-center dropdown-toggle btn btn-white"
          									data-bs-toggle="dropdown">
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
          						<div className="mb-2">
          							<a href="#" className="flex items-center btn btn-primary"
          								data-bs-target="#attendance_report" data-bs-toggle="modal"><i
          									className="me-2 ti ti-file-analytics"></i>Report</a>
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          				<div className="border-0 card">
          					<div className="card-body">
          						<div className="mb-4 items-center row">
          							<div className="col-md-5">
          								<div className="mb-3 mb-md-0">
          									<h4 className="mb-1">Attendance Details Today</h4>
          									<p>Data from the 800+ total no of employees</p>
          								</div>
          							</div>
          							<div className="col-md-7">
          								<div className="flex items-center justify-content-md-end">
          									<h6>Total Absenties today</h6>
          									<div className="ms-4 avatar-list-stacked avatar-group-sm">
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg"
          												alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg"
          												alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg"
          												alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-06.jpg"
          												alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-07.jpg"
          												alt="img" />
          										</span>
          										<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white"
          											href="javascript:void(0);">
          											+1
          										</a>
          									</div>
          								</div>
          							</div>
          						</div>
          						<div className="border rounded">
          							<div className="row gx-0">
          								<div className="border-r col-md col-sm-4">
          									<div className="p-3">
          										<span className="mb-1 font-medium block">Present</span>
          										<div className="flex items-center justify-between">
          											<h5>250</h5>
          											<span className="inline-flex items-center badge badge-success">
          												<i className="me-1 ti ti-arrow-wave-right-down"></i>
          												+1%
          											</span>
          										</div>
          									</div>
          								</div>
          								<div className="border-r col-md col-sm-4">
          									<div className="p-3">
          										<span className="mb-1 font-medium block">Late Login</span>
          										<div className="flex items-center justify-between">
          											<h5>45</h5>
          											<span className="inline-flex items-center badge badge-danger">
          												<i className="me-1 ti ti-arrow-wave-right-down"></i>
          												-1%
          											</span>
          										</div>
          									</div>
          								</div>
          								<div className="border-r col-md col-sm-4">
          									<div className="p-3">
          										<span className="mb-1 font-medium block">Uninformed</span>
          										<div className="flex items-center justify-between">
          											<h5>15</h5>
          											<span className="inline-flex items-center badge badge-danger">
          												<i className="me-1 ti ti-arrow-wave-right-down"></i>
          												-12%
          											</span>
          										</div>
          									</div>
          								</div>
          								<div className="border-r col-md col-sm-4">
          									<div className="p-3">
          										<span className="mb-1 font-medium block">Permisson</span>
          										<div className="flex items-center justify-between">
          											<h5>03</h5>
          											<span className="inline-flex items-center badge badge-success">
          												<i className="me-1 ti ti-arrow-wave-right-down"></i>
          												+1%
          											</span>
          										</div>
          									</div>
          								</div>
          								<div className="col-md col-sm-4">
          									<div className="p-3">
          										<span className="mb-1 font-medium block">Absent</span>
          										<div className="flex items-center justify-between">
          											<h5>12</h5>
          											<span className="inline-flex items-center badge badge-danger">
          												<i className="me-1 ti ti-arrow-wave-right-down"></i>
          												-19%
          											</span>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Admin Attendance</h5>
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
          								<a href="javascript:void(0);"
          									className="inline-flex items-center dropdown-toggle btn btn-white"
          									data-bs-toggle="dropdown">
          									Department
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Finance</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Application
          											Development</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">IT Management</a>
          									</li>
          								</ul>
          							</div>
          							<div className="me-3 dropdown">
          								<a href="javascript:void(0);"
          									className="inline-flex items-center dropdown-toggle btn btn-white"
          									data-bs-toggle="dropdown">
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
          								<a href="javascript:void(0);"
          									className="inline-flex items-center dropdown-toggle btn btn-white"
          									data-bs-toggle="dropdown">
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
          										<th className="no-sort">
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" id="select-all" />
          											</div>
          										</th>
          										<th>Employee</th>
          										<th>Status</th>
          										<th>Check In</th>
          										<th>Check Out</th>
          										<th>Break</th>
          										<th>Late</th>
          										<th>Production Hours</th>
          										<th></th>
          									</tr>
          								</thead>
          								<tbody>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-49.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Anthony Lewis</a></h6>
          													<span className="text-xs font-normal">UI/UX Team</span>
          												</div>
          											</div>
          										</td>
          										<td><span
          												className="inline-flex items-center badge badge-success-transparent"><i
          													className="me-1 ti ti-point-filled"></i>Present</span></td>
          										<td>09:00 AM</td>
          										<td>
          											06:45 PM
          										</td>
          										<td>30 Min</td>
          										<td>
          											32 Min
          										</td>
          										<td><span className="inline-flex items-center badge badge-success"><i
          													className="me-1 ti ti-clock-hour-11"></i>8.55 Hrs</span></td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal"
          													data-bs-target="#edit_attendance"><i className="ti ti-edit"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-09.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Brian Villalobos</a></h6>
          													<span className="text-xs font-normal">Development</span>
          												</div>
          											</div>
          										</td>
          										<td><span
          												className="inline-flex items-center badge badge-success-transparent"><i
          													className="me-1 ti ti-point-filled"></i>Present</span></td>
          										<td>09:00 AM</td>
          										<td>
          											06:12 PM
          										</td>
          										<td>20 Min</td>
          										<td>
          											20 Min
          										</td>
          										<td><span className="inline-flex items-center badge badge-danger"><i
          													className="me-1 ti ti-clock-hour-11"></i>7.54 Hrs</span></td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal"
          													data-bs-target="#edit_attendance"><i className="ti ti-edit"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-01.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Harvey Smith</a></h6>
          													<span className="text-xs font-normal">HR</span>
          												</div>
          											</div>
          										</td>
          										<td><span
          												className="inline-flex items-center badge badge-success-transparent"><i
          													className="me-1 ti ti-point-filled"></i>Present</span></td>
          										<td>09:00 AM</td>
          										<td>
          											06:13 PM
          										</td>
          										<td>50 Min</td>
          										<td>
          											23 Min
          										</td>
          										<td><span className="inline-flex items-center badge badge-success"><i
          													className="me-1 ti ti-clock-hour-11"></i>8.45 Hrs</span></td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal"
          													data-bs-target="#edit_attendance"><i className="ti ti-edit"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-33.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Stephan Peralt</a></h6>
          													<span className="text-xs font-normal">Management</span>
          												</div>
          											</div>
          										</td>
          										<td><span
          												className="inline-flex items-center badge badge-success-transparent"><i
          													className="me-1 ti ti-point-filled"></i>Present</span></td>
          										<td>09:00 AM</td>
          										<td>
          											06:23 PM
          										</td>
          										<td>41 Min</td>
          										<td>
          											50 Min
          										</td>
          										<td><span className="inline-flex items-center badge badge-success"><i
          													className="me-1 ti ti-clock-hour-11"></i>8.35 Hrs</span></td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal"
          													data-bs-target="#edit_attendance"><i className="ti ti-edit"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-34.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Doglas Martini</a></h6>
          													<span className="text-xs font-normal">Development</span>
          												</div>
          											</div>
          										</td>
          										<td><span
          												className="inline-flex items-center badge badge-success-transparent"><i
          													className="me-1 ti ti-point-filled"></i>Present</span></td>
          										<td>09:00 AM</td>
          										<td>
          											06:43 PM
          										</td>
          										<td>23 Min</td>
          										<td>
          											10 Min
          										</td>
          										<td><span className="inline-flex items-center badge badge-success"><i
          													className="me-1 ti ti-clock-hour-11"></i>8.22 Hrs</span></td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal"
          													data-bs-target="#edit_attendance"><i className="ti ti-edit"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-02.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Linda Ray</a></h6>
          													<span className="text-xs font-normal">UI/UX Team</span>
          												</div>
          											</div>
          										</td>
          										<td><span
          												className="inline-flex items-center badge badge-success-transparent"><i
          													className="me-1 ti ti-point-filled"></i>Present</span></td>
          										<td>09:00 AM</td>
          										<td>
          											07:15 PM
          										</td>
          										<td>03 Min</td>
          										<td>
          											30 Min
          										</td>
          										<td><span className="inline-flex items-center badge badge-success"><i
          													className="me-1 ti ti-clock-hour-11"></i>8.32 Hrs</span></td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal"
          													data-bs-target="#edit_attendance"><i className="ti ti-edit"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-35.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Elliot Murray</a></h6>
          													<span className="text-xs font-normal">UI/UX Team</span>
          												</div>
          											</div>
          										</td>
          										<td><span
          												className="inline-flex items-center badge badge-success-transparent"><i
          													className="me-1 ti ti-point-filled"></i>Present</span></td>
          										<td>09:00 AM</td>
          										<td>
          											07:13 PM
          										</td>
          										<td>32 Min</td>
          										<td>
          											41 Min
          										</td>
          										<td><span className="inline-flex items-center badge badge-info"><i
          													className="me-1 ti ti-clock-hour-11"></i>9.15 Hrs</span></td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal"
          													data-bs-target="#edit_attendance"><i className="ti ti-edit"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-30.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Rebecca Smtih</a></h6>
          													<span className="text-xs font-normal">UI/UX Team</span>
          												</div>
          											</div>
          										</td>
          										<td><span
          												className="inline-flex items-center badge badge-success-transparent"><i
          													className="me-1 ti ti-point-filled"></i>Present</span></td>
          										<td>09:00 AM</td>
          										<td>
          											09:17 PM
          										</td>
          										<td>14 Min</td>
          										<td>
          											12 Min
          										</td>
          										<td><span className="inline-flex items-center badge badge-success"><i
          													className="me-1 ti ti-clock-hour-11"></i>9.25 Hrs</span></td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal"
          													data-bs-target="#edit_attendance"><i className="ti ti-edit"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-36.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Connie Waters</a></h6>
          													<span className="text-xs font-normal">Management</span>
          												</div>
          											</div>
          										</td>
          										<td><span
          												className="inline-flex items-center badge badge-success-transparent"><i
          													className="me-1 ti ti-point-filled"></i>Present</span></td>
          										<td>09:00 AM</td>
          										<td>
          											08:15 PM
          										</td>
          										<td>12 Min</td>
          										<td>
          											03 Min
          										</td>
          										<td><span className="inline-flex items-center badge badge-success"><i
          													className="me-1 ti ti-clock-hour-11"></i>8.35 Hrs</span></td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal"
          													data-bs-target="#edit_attendance"><i className="ti ti-edit"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-38.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Lori Broaddus</a></h6>
          													<span className="text-xs font-normal">Finance</span>
          												</div>
          											</div>
          										</td>
          										<td><span
          												className="inline-flex items-center badge badge-danger-transparent"><i
          													className="me-1 ti ti-point-filled"></i>Absent</span></td>
          										<td>-</td>
          										<td>
          											-
          										</td>
          										<td>-</td>
          										<td>
          											-
          										</td>
          										<td><span className="inline-flex items-center badge badge-danger"><i
          													className="me-1 ti ti-clock-hour-11"></i>0.00 Hrs</span></td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal"
          													data-bs-target="#edit_attendance"><i className="ti ti-edit"></i></a>
          											</div>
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
