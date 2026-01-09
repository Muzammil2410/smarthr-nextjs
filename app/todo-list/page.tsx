import { MainWrapper } from "@/components/layout/main-wrapper";

export default function TodoListPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Todo</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Application
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Todo</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="border rounded p-1 me-2 flex items-center">
          							<a href="/todo-list" className="text-white bg-primary btn btn-icon btn-sm active"><i className="ti ti-list-tree"></i></a>
          							<a href="/todo" className="btn btn-icon btn-sm"><i className="ti ti-table"></i></a>
          						</div>
          						<div className="">
          							<a href="#" className="flex items-center btn btn-primary" data-bs-toggle="modal" data-bs-target="#add_todo"><i className="me-2 ti ti-circle-plus"></i>Create New</a>
          						</div>
          						<div className="ms-2 mb-0 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5 className="flex items-center">Todo Lists <span className="ms-2 badge bg-soft-pink">200 Employees</span></h5>
          						<div className="flex-wrap flex items-center row-gap-3">
          							<div className="me-2 relative input-icon-start">
          								<span className="icon-addon">
          									<i className="ti ti-calendar"></i>
          								</span>
          								<input type="text" className="form-control date-range bookingrange" placeholder="dd/mm/yyyy - dd/mm/yyyy" />
          							</div>
          							<div className="me-2 relative input-icon w-120">
          								<span className="input-icon-addon">
          									<i className="ti ti-calendar"></i>
          								</span>
          								<input type="text" className="form-control datetimepicker" placeholder="Due Date" />
          							</div>
          							<div className="me-2 dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									 Tags
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">All Tags</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Urgent</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">High</a>
          									</li>
          									<li>	
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Medium</a>
          									</li>
          								</ul>
          							</div>
          							<div className="me-2 dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Assignee
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Sophie</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Cameron</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Doris</a>
          									</li>
          									<li>	
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Rufana</a>
          									</li>
          								</ul>
          							</div>
          							<div className="me-2 dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Select Status
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Completed</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Pending</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Inprogress</a>
          									</li>
          									<li>	
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Onhold</a>
          									</li>
          								</ul>
          							</div>
          							<div className="dropdown">
          								<a href="javascript:void(0);" className="text-xs inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									<span className="me-1 text-xs inline-flex">Sort By : </span>
          									Last 7 Days
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last 7 Days</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last 1 month</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last 1 year</a>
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
          										<th>Company Name</th>
          										<th>Tags</th>
          										<th>Assignee</th>
          										<th>Created On</th>
          										<th>Progress</th>
          										<th>Due Date</th>
          										<th>Status</th>
          										<th className="no-sort">Action</th>
          									</tr>
          								</thead>
          								<tbody>
          									<tr>
          										<td>
          											<div className="flex items-center">
          												<div className="form-check form-check-md">
          													<input className="form-check-input" type="checkbox" />
          												</div>
          												<span className="mx-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          												<span className="flex items-center"><i className="me-2 text-red-600 ti ti-square-rounded"></i></span>
          											</div>
          										</td>
          										<td>
          											<p className="font-medium text-gray-900">Respond to any pending messages</p>
          										</td>
          										<td>
          											<span className="badge badge-info">Social</span>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          												</span>
          											</div>
          										</td>
          										<td>14 Jan 2024</td>
          										<td>
          											<span className="mb-1 block">Progress : 100%</span>
          											<div className="mb-2 progress progress-xs flex-grow-1" style="width: 190px;">
          												<div className="rounded bg-green-600 progress-bar" role="progressbar" style="width: 100%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
          											</div>
          										</td>
          										<td>14 Jan 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-soft-success">
          												<i className="me-1 ti ti-circle-filled fs-5"></i>
          												Completed
          											</span>
          										</td>
          										<td>
          											<div className="flex items-center">
          												<a href="#" className="btn btn-sm btn-icon" data-bs-toggle="modal" data-bs-target="#edit_todo">
          													<i className="ti ti-edit"></i>
          												</a>
          												<a href="#" className="btn btn-sm btn-icon" data-bs-toggle="modal" data-bs-target="#delete_modal">
          													<i className="ti ti-trash"></i>
          												</a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center">
          												<div className="form-check form-check-md">
          													<input className="form-check-input" type="checkbox" />
          												</div>
          												<span className="mx-2 flex items-center rating-select"><i className="ti ti-star-filled filled"></i></span>
          												<span className="flex items-center"><i className="me-2 ti ti-square-rounded text-purple"></i></span>
          											</div>
          										</td>
          										<td>
          											<p className="font-medium text-gray-900">Update calendar and schedule</p>
          										</td>
          										<td>
          											<span className="badge badge-purple">Meetings</span>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          												</span>
          											</div>
          										</td>
          										<td>21 Jan 2024</td>
          										<td>
          											<span className="mb-1 block">Progress : 15%</span>
          											<div className="mb-2 progress progress-xs flex-grow-1" style="width: 190px;">
          												<div className="rounded bg-red-600 progress-bar" role="progressbar" style="width: 15%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
          											</div>
          										</td>
          										<td>21 Jan 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-soft-dark">
          												<i className="me-1 ti ti-circle-filled fs-5"></i>
          												Pending
          											</span>
          										</td>
          										<td>
          											<div className="flex items-center">
          												<a href="#" className="btn btn-sm btn-icon" data-bs-toggle="modal" data-bs-target="#edit_todo">
          													<i className="ti ti-edit"></i>
          												</a>
          												<a href="#" className="btn btn-sm btn-icon" data-bs-toggle="modal" data-bs-target="#delete_modal">
          													<i className="ti ti-trash"></i>
          												</a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center">
          												<div className="form-check form-check-md">
          													<input className="form-check-input" type="checkbox" />
          												</div>
          												<span className="mx-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          												<span className="flex items-center"><i className="me-2 ti ti-square-rounded text-purple"></i></span>
          											</div>
          										</td>
          										<td>
          											<p className="font-medium text-gray-900">Respond to any pending messages</p>
          										</td>
          										<td>
          											<span className="badge bg-pink">Research</span>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-04.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-06.jpg" alt="img" />
          												</span>
          											</div>
          										</td>
          										<td>20 Feb 2024</td>
          										<td>
          											<span className="mb-1 block">Progress : 45%</span>
          											<div className="mb-2 progress progress-xs flex-grow-1" style="width: 190px;">
          												<div className="rounded bg-yellow-600 progress-bar" role="progressbar" style="width: 45%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
          											</div>
          										</td>
          										<td>20 Feb 2024</td>
          										<td>
          											<span className="inline-flex items-center badge bg-transparent-purple">
          												<i className="me-1 ti ti-circle-filled fs-5"></i>
          												Inprogress
          											</span>
          										</td>
          										<td>
          											<div className="flex items-center">
          												<a href="#" className="btn btn-sm btn-icon" data-bs-toggle="modal" data-bs-target="#edit_todo">
          													<i className="ti ti-edit"></i>
          												</a>
          												<a href="#" className="btn btn-sm btn-icon" data-bs-toggle="modal" data-bs-target="#delete_modal">
          													<i className="ti ti-trash"></i>
          												</a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center">
          												<div className="form-check form-check-md">
          													<input className="form-check-input" type="checkbox" />
          												</div>
          												<span className="mx-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          												<span className="flex items-center"><i className="me-2 text-yellow-600 ti ti-square-rounded"></i></span>
          											</div>
          										</td>
          										<td>
          											<p className="font-medium text-gray-900">Attend team meeting at 10:00 AM</p>
          										</td>
          										<td>
          											<span className="badge bg-skyblue">Web Design</span>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-06.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-07.jpg" alt="img" />
          												</span>
          											</div>
          										</td>
          										<td>15 Mar 2024</td>
          										<td>
          											<span className="mb-1 block">Progress : 40%</span>
          											<div className="mb-2 progress progress-xs flex-grow-1" style="width: 190px;">
          												<div className="rounded bg-yellow-600 progress-bar" role="progressbar" style="width: 40%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
          											</div>
          										</td>
          										<td>15 Mar 2024</td>
          										<td>
          											<span className="inline-flex items-center badge bg-transparent-purple">
          												<i className="me-1 ti ti-circle-filled fs-5"></i>
          												Inprogress
          											</span>
          										</td>
          										<td>
          											<div className="flex items-center">
          												<a href="#" className="btn btn-sm btn-icon" data-bs-toggle="modal" data-bs-target="#edit_todo">
          													<i className="ti ti-edit"></i>
          												</a>
          												<a href="#" className="btn btn-sm btn-icon" data-bs-toggle="modal" data-bs-target="#delete_modal">
          													<i className="ti ti-trash"></i>
          												</a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center">
          												<div className="form-check form-check-md">
          													<input className="form-check-input" type="checkbox" />
          												</div>
          												<span className="mx-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          												<span className="flex items-center"><i className="me-2 ti ti-square-rounded text-purple"></i></span>
          											</div>
          										</td>
          										<td>
          											<p className="font-medium text-gray-900">Check and respond to emails</p>
          										</td>
          										<td>
          											<span className="badge badge-secondary">Reminder</span>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-08.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-09.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-10.jpg" alt="img" />
          												</span>
          											</div>
          										</td>
          										<td>12 Apr 2024</td>
          										<td>
          											<span className="mb-1 block">Progress : 65%</span>
          											<div className="mb-2 progress progress-xs flex-grow-1" style="width: 190px;">
          												<div className="rounded progress-bar bg-purple" role="progressbar" style="width: 65%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
          											</div>
          										</td>
          										<td>12 Apr 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-soft-dark">
          												<i className="me-1 ti ti-circle-filled fs-5"></i>
          												Pending
          											</span>
          										</td>
          										<td>
          											<div className="flex items-center">
          												<a href="#" className="btn btn-sm btn-icon" data-bs-toggle="modal" data-bs-target="#edit_todo">
          													<i className="ti ti-edit"></i>
          												</a>
          												<a href="#" className="btn btn-sm btn-icon" data-bs-toggle="modal" data-bs-target="#delete_modal">
          													<i className="ti ti-trash"></i>
          												</a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center">
          												<div className="form-check form-check-md">
          													<input className="form-check-input" type="checkbox" />
          												</div>
          												<span className="mx-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          												<span className="flex items-center"><i className="me-2 text-yellow-600 ti ti-square-rounded"></i></span>
          											</div>
          										</td>
          										<td>
          											<p className="font-medium text-gray-900">Coordinate with department head</p>
          										</td>
          										<td>
          											<span className="badge badge-danger">Internal</span>
          										</td>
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
          										<td>20 Apr 2024</td>
          										<td>
          											<span className="mb-1 block">Progress : 85%</span>
          											<div className="mb-2 progress progress-xs flex-grow-1" style="width: 190px;">
          												<div className="rounded progress-bar bg-pink" role="progressbar" style="width: 85%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
          											</div>
          										</td>
          										<td>20 Apr 2024</td>
          										<td>
          											<span className="inline-flex items-center badge bg-soft-pink">
          												<i className="me-1 ti ti-circle-filled fs-5"></i>
          												Onhold
          											</span>
          										</td>
          										<td>
          											<div className="flex items-center">
          												<a href="#" className="btn btn-sm btn-icon" data-bs-toggle="modal" data-bs-target="#edit_todo">
          													<i className="ti ti-edit"></i>
          												</a>
          												<a href="#" className="btn btn-sm btn-icon" data-bs-toggle="modal" data-bs-target="#delete_modal">
          													<i className="ti ti-trash"></i>
          												</a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center">
          												<div className="form-check form-check-md">
          													<input className="form-check-input" type="checkbox" />
          												</div>
          												<span className="mx-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          												<span className="flex items-center"><i className="me-2 text-green-600 ti ti-square-rounded"></i></span>
          											</div>
          										</td>
          										<td>
          											<p className="font-medium text-gray-900">Plan tasks for the next day</p>
          										</td>
          										<td>
          											<span className="badge badge-info">Social</span>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          												</span>
          											</div>
          										</td>
          										<td>06 Jul 2024</td>
          										<td>
          											<span className="mb-1 block">Progress : 100%</span>
          											<div className="mb-2 progress progress-xs flex-grow-1" style="width: 190px;">
          												<div className="rounded bg-green-600 progress-bar" role="progressbar" style="width: 100%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
          											</div>
          										</td>
          										<td>06 Jul 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-soft-success">
          												<i className="me-1 ti ti-circle-filled fs-5"></i>
          												Completed
          											</span>
          										</td>
          										<td>
          											<div className="flex items-center">
          												<a href="#" className="btn btn-sm btn-icon" data-bs-toggle="modal" data-bs-target="#edit_todo">
          													<i className="ti ti-edit"></i>
          												</a>
          												<a href="#" className="btn btn-sm btn-icon" data-bs-toggle="modal" data-bs-target="#delete_modal">
          													<i className="ti ti-trash"></i>
          												</a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center">
          												<div className="form-check form-check-md">
          													<input className="form-check-input" type="checkbox" />
          												</div>
          												<span className="mx-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          												<span className="flex items-center"><i className="me-2 text-green-600 ti ti-square-rounded"></i></span>
          											</div>
          										</td>
          										<td>
          											<p className="font-medium text-gray-900">Finalize project proposal</p>
          										</td>
          										<td>
          											<span className="badge badge-success">Projects</span>
          										</td>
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
          										<td>02 Sep 2024</td>
          										<td>
          											<span className="mb-1 block">Progress : 65%</span>
          											<div className="mb-2 progress progress-xs flex-grow-1" style="width: 190px;">
          												<div className="rounded bg-red-600 progress-bar" role="progressbar" style="width: 65%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
          											</div>
          										</td>
          										<td>02 Sep 2024</td>
          										<td>
          											<span className="inline-flex items-center badge bg-soft-pink">
          												<i className="me-1 ti ti-circle-filled fs-5"></i>
          												Onhold
          											</span>
          										</td>
          										<td>
          											<div className="flex items-center">
          												<a href="#" className="btn btn-sm btn-icon" data-bs-toggle="modal" data-bs-target="#edit_todo">
          													<i className="ti ti-edit"></i>
          												</a>
          												<a href="#" className="btn btn-sm btn-icon" data-bs-toggle="modal" data-bs-target="#delete_modal">
          													<i className="ti ti-trash"></i>
          												</a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center">
          												<div className="form-check form-check-md">
          													<input className="form-check-input" type="checkbox" />
          												</div>
          												<span className="mx-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          												<span className="flex items-center"><i className="me-2 ti ti-square-rounded text-purple"></i></span>
          											</div>
          										</td>
          										<td>
          											<p className="font-medium text-gray-900">Submit to supervisor by EOD</p>
          										</td>
          										<td>
          											<span className="badge badge-secondary">Reminder</span>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-20.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-21.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-22.jpg" alt="img" />
          												</span>
          											</div>
          										</td>
          										<td>15 Nov 2024</td>
          										<td>
          											<span className="mb-1 block">Progress : 75%</span>
          											<div className="mb-2 progress progress-xs flex-grow-1" style="width: 190px;">
          												<div className="rounded progress-bar bg-purple" role="progressbar" style="width: 75%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
          											</div>
          										</td>
          										<td>15 Nov 2024</td>
          										<td>
          											<span className="inline-flex items-center badge bg-transparent-purple">
          												<i className="me-1 ti ti-circle-filled fs-5"></i>
          												Inprogress
          											</span>
          										</td>
          										<td>
          											<div className="flex items-center">
          												<a href="#" className="btn btn-sm btn-icon" data-bs-toggle="modal" data-bs-target="#edit_todo">
          													<i className="ti ti-edit"></i>
          												</a>
          												<a href="#" className="btn btn-sm btn-icon" data-bs-toggle="modal" data-bs-target="#delete_modal">
          													<i className="ti ti-trash"></i>
          												</a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center">
          												<div className="form-check form-check-md">
          													<input className="form-check-input" type="checkbox" />
          												</div>
          												<span className="mx-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          												<span className="flex items-center"><i className="me-2 text-green-600 ti ti-square-rounded"></i></span>
          											</div>
          										</td>
          										<td>
          											<p className="font-medium text-gray-900">Prepare presentation slides</p>
          										</td>
          										<td>
          											<span className="badge bg-pink">Research</span>
          										</td>
          										<td>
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
          										</td>
          										<td>10 Dec 2024</td>
          										<td>
          											<span className="mb-1 block">Progress : 90%</span>
          											<div className="mb-2 progress progress-xs flex-grow-1" style="width: 190px;">
          												<div className="rounded progress-bar bg-pink" role="progressbar" style="width: 90%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
          											</div>
          										</td>
          										<td>10 Dec 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-soft-dark">
          												<i className="me-1 ti ti-circle-filled fs-5"></i>
          												Pending
          											</span>
          										</td>
          										<td>
          											<div className="flex items-center">
          												<a href="#" className="btn btn-sm btn-icon" data-bs-toggle="modal" data-bs-target="#edit_todo">
          													<i className="ti ti-edit"></i>
          												</a>
          												<a href="#" className="btn btn-sm btn-icon" data-bs-toggle="modal" data-bs-target="#delete_modal">
          													<i className="ti ti-trash"></i>
          												</a>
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
          				<p>Designed &amp; Developed By <a href="#" className="text-primary">Dreams</a></p>
          			</div>
        </div>
      </div>
    </MainWrapper>
  );
}
