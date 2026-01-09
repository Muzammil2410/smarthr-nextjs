import { MainWrapper } from "@/components/layout/main-wrapper";

export default function TimesheetsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Timesheets</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Employee
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Timesheets</li>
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_timesheet" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Today’s Work</a>
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Timesheet</h5>
          						<div className="flex-wrap flex items-center my-xl-auto right-content row-gap-3">
          							<div className="me-3 dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Select Project
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Office Management</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Project Management</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Hospital Administration</a>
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
          										<th>Employee</th>
          										<th>Date </th>
          										<th>Project</th>
          										<th>Assigned Hours</th>
          										<th>Worked Hours</th>
          										<th></th>
          									</tr>
          								</thead>
          								<tbody>
          									<tr>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-32.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Anthony Lewis</a></h6>
          													<span className="text-xs font-normal">UI/UX Team</span>
          												</div>
          											</div>
          										</td>
          										<td>
          											14 Jan 2024
          										</td>
          										<td>
          											<p className="text-sm font-medium flex items-center text-gray-9">Office Management <a href="#" className="ms-1" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Worked on the Management
          												design & Development"><i className="text-blue-600 ti ti-info-circle"></i></a></p>
          										</td>
          										<td>32</td>
          										<td>
          											13
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_timesheet"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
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
          										<td>
          											21 Jan 2024
          										</td>
          										<td>
          											<p className="text-sm font-medium flex items-center text-gray-9">Project Management <a href="#" className="ms-1" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Worked on the Management
          												design & Development"><i className="text-blue-600 ti ti-info-circle"></i></a></p>
          										</td>
          										<td>45</td>
          										<td>
          											14
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_timesheet"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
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
          										<td>
          											20 Feb 2024
          										</td>
          										<td>
          											<p className="text-sm font-medium flex items-center text-gray-9">Project Management <a href="#" className="ms-1" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Worked on the Management
          												design & Development"><i className="text-blue-600 ti ti-info-circle"></i></a></p>
          										</td>
          										<td>45</td>
          										<td>
          											22
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_timesheet"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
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
          										<td>
          											15 Mar 2024
          										</td>
          										<td>
          											<p className="text-sm font-medium flex items-center text-gray-9">Hospital Administration<a href="#" className="ms-1" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Worked on the Management
          												design & Development"><i className="text-blue-600 ti ti-info-circle"></i></a></p>
          										</td>
          										<td>45</td>
          										<td>
          											78
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_timesheet"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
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
          										<td>
          											12 Apr 2024
          										</td>
          										<td>
          											<p className="text-sm font-medium flex items-center text-gray-9">Office Management <a href="#" className="ms-1" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Worked on the Management
          												design & Development"><i className="text-blue-600 ti ti-info-circle"></i></a></p>
          										</td>
          										<td>36</td>
          										<td>
          											45
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_timesheet"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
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
          										<td>
          											20 Apr 2024
          										</td>
          										<td>
          											<p className="text-sm font-medium flex items-center text-gray-9">Hospital Administration <a href="#" className="ms-1" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Worked on the Management
          												design & Development"><i className="text-blue-600 ti ti-info-circle"></i></a></p>
          										</td>
          										<td>49</td>
          										<td>
          											14
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_timesheet"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-35.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Elliot Murray</a></h6>
          													<span className="text-xs font-normal">Developer</span>
          												</div>
          											</div>
          										</td>
          										<td>
          											06 Jul 2024
          										</td>
          										<td>
          											<p className="text-sm font-medium flex items-center text-gray-9">Video Calling App<a href="#" className="ms-1" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Worked on the Management
          												design & Development"><i className="text-blue-600 ti ti-info-circle"></i></a></p>
          										</td>
          										<td>57</td>
          										<td>
          											16
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_timesheet"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-36.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Rebecca Smtih</a></h6>
          													<span className="text-xs font-normal">UI/UX Team</span>
          												</div>
          											</div>
          										</td>
          										<td>
          											02 Sep 2024
          										</td>
          										<td>
          											<p className="text-sm font-medium flex items-center text-gray-9">Office Management <a href="#" className="ms-1" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Worked on the Management
          												design & Development"><i className="text-blue-600 ti ti-info-circle"></i></a></p>
          										</td>
          										<td>21</td>
          										<td>
          											18
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_timesheet"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-37.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Connie Waters</a></h6>
          													<span className="text-xs font-normal">Management</span>
          												</div>
          											</div>
          										</td>
          										<td>
          											15 Nov 2024
          										</td>
          										<td>
          											<p className="text-sm font-medium flex items-center text-gray-9">Project Management<a href="#" className="ms-1" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Worked on the Management
          												design & Development"><i className="text-blue-600 ti ti-info-circle"></i></a></p>
          										</td>
          										<td>32</td>
          										<td>
          											19
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_timesheet"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-38.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Connie Waters</a></h6>
          													<span className="text-xs font-normal">Management</span>
          												</div>
          											</div>
          										</td>
          										<td>
          											15 Nov 2024
          										</td>
          										<td>
          											<p className="text-sm font-medium flex items-center text-gray-9">Project Management<a href="#" className="ms-1" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Worked on the Management
          												design & Development"><i className="text-blue-600 ti ti-info-circle"></i></a></p>
          										</td>
          										<td>32</td>
          										<td>
          											19
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_timesheet"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
