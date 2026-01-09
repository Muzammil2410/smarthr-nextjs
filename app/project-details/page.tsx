import { MainWrapper } from "@/components/layout/main-wrapper";

export default function ProjectDetailsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          		<div className="page-wrapper">
          			<div className="content">
          
          				<div className="mb-4 items-center row">
          					<div className="flex-wrap hidden sm:block hidden md:flex justify-between items-center">
          						<h6 className="mb-3 font-medium inline-flex items-center mb-sm-0"><a href="/projects">
          							<i className="me-2 ti ti-arrow-left"></i>Back to List</a>
          						</h6>
          						<div className="flex">
          							<div className="text-right">
          								<a href="#" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="me-1 ti ti-edit"></i>Edit Project</a>
          							</div>
          							<div className="ms-2 text-right head-icons">
          								<a href="javascript:void(0);" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          									<i className="ti ti-chevrons-up"></i>
          								</a>
          							</div>
          						</div>
          					</div>
          				</div>
          
          				<div className="row">
          					<div className="col-xxl-3 col-xl-4 theiaStickySidebar">
          						<div className="card">
          							<div className="card-body">
          								<h5 className="mb-3">Project Details</h5>
          								<div className="mb-4 list-group details-list-group">
          									<div className="list-group-item">
          										<span>Client</span>
          										<p className="text-gray-9">EcoVision Enterprises</p>
          									</div>
          									<div className="list-group-item">
          										<div className="flex items-center justify-between">
          											<span>Project Total Cost</span>
          											<p className="text-gray-9">$1400</p>
          										</div>
          									</div>
          									<div className="list-group-item">
          										<div className="flex items-center justify-between">
          											<span>Hours of Work</span>
          											<p className="text-gray-9">150 hrs</p>
          										</div>
          									</div>
          									<div className="list-group-item">
          										<div className="flex items-center justify-between">
          											<span>Created on</span>
          											<p className="text-gray-9">14 Nov 2026</p>
          										</div>
          									</div>
          									<div className="list-group-item">
          										<div className="flex items-center justify-between">
          											<span>Started on</span>
          											<p className="text-gray-9">15 Jan 2026</p>
          										</div>
          									</div>
          									<div className="list-group-item">
          										<div className="flex items-center justify-between">
          											<span>Due Date</span>
          											<div className="flex items-center">
          												<p className="mb-0 text-gray-9">15 Nov 2026</p>
          												<span className="ms-2 inline-flex items-center badge badge-danger"><i className="ti ti-clock-stop"></i>1</span>
          											</div>
          											
          										</div>
          									</div>
          									<div className="list-group-item">
          										<div className="flex items-center justify-between">
          											<span>Created by</span>
          											<div className="flex items-center">
          												<span className="me-2 avatar avatar-sm avatar-rounded">
          													<img src="/assets/img/profiles/avatar-02.jpg" alt="Img" />
          												</span>
          												<p className="mb-0 text-gray-9">Cameron</p>
          											</div>
          											
          										</div>
          									</div>
          									<div className="list-group-item">
          										<div className="flex items-center justify-between">
          											<span>Priority</span>
          											<div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          													<span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span> High
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>High</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-warning"><i className="text-yellow-600 ti ti-point-filled"></i></span>Medium</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Low</a>
          													</li>
          												</ul>
          											</div>
          										</div>
          									</div>
          								</div>
          								<h5 className="mb-3">Tasks Details</h5>
          								<div className="p-2 rounded bg-gray-100">
          									<span className="mb-1 block">Tasks Done</span>
          									<h4 className="mb-2">0 / 0</h4>
          									<div className="mb-2 progress progress-xs">
          										<div className="progress-bar" role="progressbar"></div>						
          									</div>
          									<p>0% Completed</p>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-9 col-xl-8">
          						<div className="card">
          							<div className="card-body">
          								<div className="rounded p-3 mb-3 bg-gray-100">
          									<div className="flex items-center">
          										<a href="/project-details" className="flex-shrink-0 me-2">
          											<img src="/assets/img/social/project-01.svg" alt="Img" />
          										</a>
          										<div>
          											<h6 className="mb-1"><a href="/project-details">Hospital Administration</a></h6>
          											<p>Project ID : <span className="text-primary"> PRO-0004</span></p>
          										</div>
          									</div>
          								</div>
          								<div className="items-center row">
          									<div className="col-sm-3">
          										<p className="mb-3 flex items-center"><i className="me-2 ti ti-square-rounded"></i>Status</p>
          									</div>
          									<div className="col-sm-9">
          										<span className="mb-3 inline-flex items-center badge badge-soft-purple"><i className="me-1 ti ti-point-filled"></i>InProgress</span>
          									</div>
          									<div className="col-sm-3">
          										<p className="mb-3 flex items-center"><i className="me-2 ti ti-users-group"></i>Team</p>
          									</div>
          									<div className="col-sm-9">
          										<div className="mb-3 flex items-center">
          											<div className="p-1 rounded me-2 flex items-center bg-gray-100">
          												<a href="#" className="border flex-shrink-0 me-2 avatar avatar-sm avatar-rounded border-white">
          													<img src="/assets/img/profiles/avatar-12.jpg" alt="Img" />
          												</a>
          												<h6 className="text-xs"><a href="#">Lewis</a></h6>
          											</div>
          											<div className="p-1 rounded me-2 flex items-center bg-gray-100">
          												<a href="#" className="border flex-shrink-0 me-2 avatar avatar-sm avatar-rounded border-white">
          													<img src="/assets/img/users/user-19.jpg" alt="Img" />
          												</a>
          												<h6 className="text-xs"><a href="#">Leona</a></h6>
          											</div>
          											<div className="p-1 rounded me-2 flex items-center bg-gray-100">
          												<a href="#" className="border flex-shrink-0 me-2 avatar avatar-sm avatar-rounded border-white">
          													<img src="/assets/img/users/user-33.jpg" alt="Img" />
          												</a>
          												<h6 className="text-xs"><a href="#">Pineiro</a></h6>
          											</div>
          											<div className="p-1 rounded me-2 flex items-center bg-gray-100">
          												<a href="#" className="border flex-shrink-0 me-2 avatar avatar-sm avatar-rounded border-white">
          													<img src="/assets/img/users/user-37.jpg" alt="Img" />
          												</a>
          												<h6 className="text-xs"><a href="#">Moseley</a></h6>
          											</div>
          											<div>
          												<a href="#" className="text-xs flex items-center"><i className="me-1 ti ti-circle-plus"></i>Add New</a>
          											</div>
          										</div>
          									</div>
          									<div className="col-sm-3">
          										<p className="mb-3 flex items-center"><i className="me-2 ti ti-user-shield"></i>Team Lead</p>
          									</div>
          									<div className="col-sm-9">
          										<div className="mb-3 flex items-center">
          											<div className="p-1 rounded me-2 flex items-center bg-gray-100">
          												<a href="#" className="border flex-shrink-0 me-2 avatar avatar-sm avatar-rounded border-white">
          													<img src="/assets/img/users/user-42.jpg" alt="Img" />
          												</a>
          												<h6 className="text-xs"><a href="#">Ruth</a></h6>
          											</div>
          											<div className="p-1 rounded me-2 flex items-center bg-gray-100">
          												<a href="#" className="border flex-shrink-0 me-2 avatar avatar-sm avatar-rounded border-white">
          													<img src="/assets/img/users/user-44.jpg" alt="Img" />
          												</a>
          												<h6 className="text-xs"><a href="#">Meredith</a></h6>
          											</div>
          											<div>
          												<a href="#" className="text-xs flex items-center"><i className="me-1 ti ti-circle-plus"></i>Add New</a>
          											</div>
          										</div>
          									</div>
          									<div className="col-sm-3">
          										<p className="mb-3 flex items-center"><i className="me-2 ti ti-user-star"></i>Project Manager</p>
          									</div>
          									<div className="col-sm-9">
          										<div className="mb-3 flex items-center">
          											<div className="p-1 rounded me-2 flex items-center bg-gray-100">
          												<a href="#" className="border flex-shrink-0 me-2 avatar avatar-sm avatar-rounded border-white">
          													<img src="/assets/img/users/user-45.jpg" alt="Img" />
          												</a>
          												<h6 className="text-xs"><a href="#">Dwight</a></h6>
          											</div>
          											<div>
          												<a href="#" className="text-xs flex items-center"><i className="me-1 ti ti-circle-plus"></i>Add New</a>
          											</div>
          										</div>
          									</div>
          									<div className="col-sm-3">
          										<p className="mb-3 flex items-center"><i className="me-2 ti ti-bookmark"></i>Tags</p>
          									</div>
          									<div className="col-sm-9">
          										<div className="mb-3 flex items-center">
          											<a href="#" className="me-2 badge task-tag bg-pink rounded-pill">Admin Panel</a>
          											<a href="#" className="badge task-tag badge-info rounded-pill">High Tech</a>
          										</div>
          									</div>
          									<div className="col-sm-12">
          										<div className="mb-3">
          											<h6 className="mb-1">Description</h6>
          											<p>The Enhanced Patient Management System (EPMS) project aims to modernize and streamline 
          												the patient management processes within. By integrating advanced technologies and optimizing existing
          												workflows, the project seeks to improve patient care, enhance operational 
          												efficiency, and ensure compliance with regulatory standards.
          											</p>
          										</div>
          									</div>
          									<div className="col-md-12">
          										<div className="p-3 rounded flex items-center justify-between bg-soft-secondary">
          											<p className="mb-0 text-secondary">Time Spent on this project</p>
          											<h3 className="text-secondary">65/120 <span className="text-base">Hrs</span></h3>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          						<div className="custom-accordion-items">
          							<div className="accordion accordions-items-seperate" id="accordionExample">
          								<div className="accordion-item">
          									<div className="accordion-header" id="headingTwo">
          										<div className="accordion-button">
          											<h5>Tasks</h5>
          											<div className="ms-auto">
          												<a href="#" className="flex items-center collapsed collapse-arrow" data-bs-toggle="collapse" data-bs-target="#primaryBorderTwo" aria-expanded="false" aria-controls="primaryBorderTwo">
          													<i className="text-lg ti ti-chevron-down"></i>
          												</a>
          											</div>
          										</div>
          									</div>
          									<div id="primaryBorderTwo" className="border-t accordion-collapse collapse show" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
          										<div className="accordion-body">
          											<div className="list-group list-group-flush">
          												<div className="border rounded mb-2 p-2 list-group-item">
          													<div className="items-center row row-gap-3">
          														<div className="col-md-7">
          															<div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
          																<span><i className="me-2 ti ti-grid-dots"></i></span>
          																<div className="me-2 form-check form-check-md">
          																	<input className="form-check-input" type="checkbox" />
          																</div>
          																<span className="me-2 flex items-center rating-select"><i className="ti ti-star-filled filled"></i></span>
          																<div className="strike-info">
          																	<h4 className="text-sm">Patient appointment booking</h4>
          																</div>
          															</div>
          														</div>
          														<div className="col-md-5">
          															<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          																<span className="me-3 inline-flex items-center badge bg-soft-pink"><i className="me-1 fas fa-circle fs-6"></i>Onhold</span>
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
          																	<div className="ms-2 dropdown">
          																		<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																			<i className="ti ti-dots-vertical"></i>
          																		</a>
          																		<ul className="p-3 dropdown-menu dropdown-menu-end">
          																			<li>
          																				<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_todo"><i className="me-2 ti ti-edit"></i>Edit</a>
          																			</li>
          																			<li>
          																				<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																			</li>
          																			<li>
          																				<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
          																			</li>
          																		</ul>
          																	</div>
          																</div>
          															</div>
          														</div>
          													</div>
          												</div>
          												<div className="border rounded mb-2 p-2 list-group-item">
          													<div className="items-center row row-gap-3">
          														<div className="col-md-7">
          															<div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
          																<span><i className="me-2 ti ti-grid-dots"></i></span>
          																<div className="me-2 form-check form-check-md">
          																	<input className="form-check-input" type="checkbox" />
          																</div>
          																<span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          																<div className="strike-info">
          																	<h4 className="text-sm">Appointment booking with payment gateway</h4>
          																</div>
          															</div>
          														</div>
          														<div className="col-md-5">
          															<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          																<span className="me-3 flex items-center badge bg-transparent-purple"><i className="me-1 fas fa-circle fs-6"></i>Inprogress</span>
          																<div className="flex items-center">
          																	<div className="avatar-list-stacked avatar-group-sm">
          																		<span className="avatar avatar-rounded">
          																			<img className="border border-white" src="/assets/img/profiles/avatar-20.jpg" alt="img" />
          																		</span>
          																		<span className="avatar avatar-rounded">
          																			<img className="border border-white" src="/assets/img/profiles/avatar-21.jpg" alt="img" />
          																		</span>
          																	</div>
          																	<div className="ms-2 dropdown">
          																		<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																			<i className="ti ti-dots-vertical"></i>
          																		</a>
          																		<ul className="p-3 dropdown-menu dropdown-menu-end">
          																			<li>
          																				<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_todo"><i className="me-2 ti ti-edit"></i>Edit</a>
          																			</li>
          																			<li>
          																				<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																			</li>
          																			<li>
          																				<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
          																			</li>
          																		</ul>
          																	</div>
          																</div>
          															</div>
          														</div>
          													</div>
          												</div>
          												<div className="border rounded mb-2 p-2 list-group-item">
          													<div className="items-center row row-gap-3">
          														<div className="col-md-7">
          															<div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
          																<span><i className="me-2 ti ti-grid-dots"></i></span>
          																<div className="me-2 form-check form-check-md">
          																	<input className="form-check-input" type="checkbox" />
          																</div>
          																<span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          																<div className="strike-info">
          																	<h4 className="text-sm">Patient and Doctor video conferencing</h4>
          																</div>
          															</div>
          														</div>
          														<div className="col-md-5">
          															<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          																<span className="me-3 items-center badge badge-soft-success"><i className="me-1 fas fa-circle fs-6"></i>Completed</span>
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
          																	<div className="ms-2 dropdown">
          																		<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																			<i className="ti ti-dots-vertical"></i>
          																		</a>
          																		<ul className="p-3 dropdown-menu dropdown-menu-end">
          																			<li>
          																				<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_todo"><i className="me-2 ti ti-edit"></i>Edit</a>
          																			</li>
          																			<li>
          																				<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																			</li>
          																			<li>
          																				<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
          																			</li>
          																		</ul>
          																	</div>
          																</div>
          															</div>
          														</div>
          													</div>
          												</div>
          												<div className="border rounded mb-2 p-2 list-group-item">
          													<div className="items-center row row-gap-3">
          														<div className="col-md-7">
          															<div className="flex-wrap flex items-center todo-inbox-check row-gap-3 todo-strike-content">
          																<span><i className="me-2 ti ti-grid-dots"></i></span>
          																<div className="me-2 form-check form-check-md">
          																	<input className="form-check-input" type="checkbox" checked="" />
          																</div>
          																<span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          																<div className="strike-info">
          																	<h4 className="text-sm">Private chat module</h4>
          																</div>
          															</div>
          														</div>
          														<div className="col-md-5">
          															<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          																<span className="me-3 flex items-center badge badge-secondary-transparent"><i className="me-1 fas fa-circle fs-6"></i>Pending</span>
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
          																	<div className="ms-2 dropdown">
          																		<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																			<i className="ti ti-dots-vertical"></i>
          																		</a>
          																		<ul className="p-3 dropdown-menu dropdown-menu-end">
          																			<li>
          																				<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_todo"><i className="me-2 ti ti-edit"></i>Edit</a>
          																			</li>
          																			<li>
          																				<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																			</li>
          																			<li>
          																				<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
          																			</li>
          																		</ul>
          																	</div>
          																</div>
          															</div>
          														</div>
          													</div>
          												</div>
          												<div className="border rounded mb-2 p-2 list-group-item">
          													<div className="items-center row row-gap-3">
          														<div className="col-md-7">
          															<div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
          																<span><i className="me-2 ti ti-grid-dots"></i></span>
          																<div className="me-2 form-check form-check-md">
          																	<input className="form-check-input" type="checkbox" />
          																</div>
          																<span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          																<div className="strike-info">
          																	<h4 className="text-sm">Go-Live and Post-Implementation Support</h4>
          																</div>
          															</div>
          														</div>
          														<div className="col-md-5">
          															<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          																<span className="me-3 flex items-center badge bg-transparent-purple"><i className="me-1 fas fa-circle fs-6"></i>Inprogress</span>
          																<div className="flex items-center">
          																	<div className="avatar-list-stacked avatar-group-sm">
          																		<span className="avatar avatar-rounded">
          																			<img className="border border-white" src="/assets/img/profiles/avatar-28.jpg" alt="img" />
          																		</span>
          																		<span className="avatar avatar-rounded">
          																			<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																		</span>
          																	</div>
          																	<div className="ms-2 dropdown">
          																		<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																			<i className="ti ti-dots-vertical"></i>
          																		</a>
          																		<ul className="p-3 dropdown-menu dropdown-menu-end">
          																			<li>
          																				<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_todo"><i className="me-2 ti ti-edit"></i>Edit</a>
          																			</li>
          																			<li>
          																				<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																			</li>
          																			<li>
          																				<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
          																			</li>
          																		</ul>
          																	</div>
          																</div>
          															</div>
          														</div>
          													</div>
          												</div>
          												<button className="w-full text-left btn bg-primary-transparent border-dashed border-primary" data-bs-toggle="modal" data-bs-target="#add_todo">
          													<i className="me-2 ti ti-plus"></i>New task
          												</button>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="accordion-item">
          									<div className="accordion-header" id="headingThree">
          										<div className="accordion-button">
          											<div className="flex items-center flex-1">
          												<h5>Images</h5>
          												<div className="flex items-center ms-auto">
          													<a href="#" className="me-3 inline-flex items-center btn btn-primary btn-xs"><i className="me-1 ti ti-square-rounded-plus-filled"></i>Add New</a>
          													<a href="#" className="flex items-center collapsed collapse-arrow" data-bs-toggle="collapse" data-bs-target="#primaryBorderThree" aria-expanded="false" aria-controls="primaryBorderThree">
          														<i className="text-lg ti ti-chevron-down"></i>
          													</a>
          												</div>
          											</div>
          										</div>
          									</div>
          									<div id="primaryBorderThree" className="border-t accordion-collapse collapse show" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
          										<div className="accordion-body">
          											<div className="media-images-slider owl-carousel">
          												<a href="assets/img/media/media-big-08.jpg" data-fancybox="gallery" className="gallery-item">
          													<img src="/assets/img/media/media-08.jpg" className="rounded" alt="img" />
          													<div className="flex items-center hover-links">
          														<span className="avatar avatar-md avatar-rounded"><i className="ti ti-maximize"></i></span>
          														<span className="avatar avatar-md avatar-rounded"><i className="ti ti-link"></i></span>
          														<span className="avatar avatar-md avatar-rounded"><i className="ti ti-trash"></i></span>
          													</div>
          												</a>
          												<a href="assets/img/media/media-big-09.jpg" data-fancybox="gallery" className="gallery-item">
          													<img src="/assets/img/media/media-09.jpg" className="rounded" alt="img" />
          													<div className="flex items-center hover-links">
          														<span className="avatar avatar-md avatar-rounded"><i className="ti ti-maximize"></i></span>
          														<span className="avatar avatar-md avatar-rounded"><i className="ti ti-link"></i></span>
          														<span className="avatar avatar-md avatar-rounded"><i className="ti ti-trash"></i></span>
          													</div>
          												</a>
          												<a href="assets/img/media/media-big-10.jpg" data-fancybox="gallery" className="gallery-item">
          													<img src="/assets/img/media/media-10.jpg" className="rounded" alt="img" />
          													<div className="flex items-center hover-links">
          														<span className="avatar avatar-md avatar-rounded"><i className="ti ti-maximize"></i></span>
          														<span className="avatar avatar-md avatar-rounded"><i className="ti ti-link"></i></span>
          														<span className="avatar avatar-md avatar-rounded"><i className="ti ti-trash"></i></span>
          													</div>
          												</a>
          												<a href="assets/img/media/media-big-11.jpg" data-fancybox="gallery" className="gallery-item">
          													<img src="/assets/img/media/media-11.jpg" className="rounded" alt="img" />
          													<div className="flex items-center hover-links">
          														<span className="avatar avatar-md avatar-rounded"><i className="ti ti-maximize"></i></span>
          														<span className="avatar avatar-md avatar-rounded"><i className="ti ti-link"></i></span>
          														<span className="avatar avatar-md avatar-rounded"><i className="ti ti-trash"></i></span>
          													</div>
          												</a>
          												<a href="assets/img/media/media-big-12.jpg" data-fancybox="gallery" className="gallery-item">
          													<img src="/assets/img/media/media-12.jpg" className="rounded" alt="img" />
          													<div className="flex items-center hover-links">
          														<span className="avatar avatar-md avatar-rounded"><i className="ti ti-maximize"></i></span>
          														<span className="avatar avatar-md avatar-rounded"><i className="ti ti-link"></i></span>
          														<span className="avatar avatar-md avatar-rounded"><i className="ti ti-trash"></i></span>
          													</div>
          												</a>
          												<a href="assets/img/media/media-big-13.jpg" data-fancybox="gallery" className="gallery-item">
          													<img src="/assets/img/media/media-13.jpg" className="rounded" alt="img" />
          													<div className="flex items-center hover-links">
          														<span className="avatar avatar-md avatar-rounded"><i className="ti ti-maximize"></i></span>
          														<span className="avatar avatar-md avatar-rounded"><i className="ti ti-link"></i></span>
          														<span className="avatar avatar-md avatar-rounded"><i className="ti ti-trash"></i></span>
          													</div>
          												</a>
          												<a href="assets/img/media/media-big-14.jpg" data-fancybox="gallery" className="gallery-item">
          													<img src="/assets/img/media/media-14.jpg" className="rounded" alt="img" />
          													<div className="flex items-center hover-links">
          														<span className="avatar avatar-md avatar-rounded"><i className="ti ti-maximize"></i></span>
          														<span className="avatar avatar-md avatar-rounded"><i className="ti ti-link"></i></span>
          														<span className="avatar avatar-md avatar-rounded"><i className="ti ti-trash"></i></span>
          													</div>
          												</a>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="accordion-item">
          									<div className="accordion-header" id="headingFour">
          										<div className="accordion-button">
          											<div className="flex items-center flex-1">
          												<h5>Files</h5>
          												<div className="flex items-center ms-auto">
          													<a href="#" className="me-3 inline-flex items-center btn btn-primary btn-xs"><i className="me-1 ti ti-square-rounded-plus-filled"></i>Add New</a>
          													<a href="#" className="flex items-center collapsed collapse-arrow"  data-bs-toggle="collapse" data-bs-target="#primaryBorderFour" aria-expanded="false" aria-controls="primaryBorderFour">
          														<i className="text-lg ti ti-chevron-down"></i>
          													</a>
          												</div>
          											</div>
          										</div>
          									</div>
          									<div id="primaryBorderFour" className="border-t accordion-collapse collapse show" aria-labelledby="headingFour">
          										<div className="accordion-body">
          											<div className="files-carousel owl-carousel">
          												<div className="mb-0 card shadow-none">
          													<div className="card-body">
          														<div className="mb-2 pb-2 flex items-center justify-between border-b">
          															<div className="flex items-center">
          																<a href="#" className="me-2 bg-gray-100 avatar avatar-md">
          																	<img src="/assets/img/icons/file-02.svg" className="w-auto h-auto" alt="img" />
          																</a>
          																<div>
          																	<h6 className="mb-1">Project_1.docx</h6>
          																	<span>7.6 MB</span>
          																</div>
          															</div>
          															<div className="flex items-center">
          																<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-download"></i></a>
          																<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-trash"></i></a>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<p className="mb-0 font-medium">15 May 2024, 6:53 PM</p>
          															<span className="avatar avatar-sm avatar-rounded"><img src="/assets/img/profiles/avatar-02.jpg" alt="Img" /></span>
          														</div>
          													</div>
          												</div>
          												<div className="mb-0 card shadow-none">
          													<div className="card-body">
          														<div className="mb-2 pb-2 flex items-center justify-between border-b">
          															<div className="flex items-center">
          																<a href="#" className="me-2 bg-gray-100 avatar avatar-md">
          																	<img src="/assets/img/icons/file-01.svg" className="w-auto h-auto" alt="img" />
          																</a>
          																<div>
          																	<h6 className="mb-1">Proposal.pdf</h6>
          																	<span>12.6 MB</span>
          																</div>
          															</div>
          															<div className="flex items-center">
          																<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-download"></i></a>
          																<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-trash"></i></a>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<p className="mb-0 font-medium">15 May 2024, 6:53 PM</p>
          															<span className="avatar avatar-sm avatar-rounded"><img src="/assets/img/users/user-19.jpg" alt="Img" /></span>
          														</div>
          													</div>
          												</div>
          												<div className="mb-0 card shadow-none">
          													<div className="card-body">
          														<div className="mb-2 pb-2 flex items-center justify-between border-b">
          															<div className="flex items-center">
          																<a href="#" className="me-2 bg-gray-100 avatar avatar-md">
          																	<img src="/assets/img/icons/file-04.svg" className="w-auto h-auto" alt="img" />
          																</a>
          																<div>
          																	<h6 className="mb-1">Logo-Img.zip</h6>
          																	<span>6.2 MB</span>
          																</div>
          															</div>
          															<div className="flex items-center">
          																<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-download"></i></a>
          																<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-trash"></i></a>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<p className="mb-0 font-medium">15 May 2024, 6:53 PM</p>
          															<span className="avatar avatar-sm avatar-rounded"><img src="/assets/img/users/user-20.jpg" alt="Img" /></span>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="row">
          									<div className="flex col-xl-6">
          										<div className="flex-1 accordion-item">
          											<div className="accordion-header" id="headingFive">
          												<div className="accordion-button">
          													<div className="flex items-center flex-1">
          														<h5>Notes</h5>
          														<div className="flex items-center ms-auto">
          															<a href="#" className="me-3 inline-flex items-center btn btn-primary btn-xs"><i className="me-1 ti ti-square-rounded-plus-filled"></i>Add New</a>
          															<a href="#" className="flex items-center collapsed collapse-arrow"  data-bs-toggle="collapse" data-bs-target="#primaryBorderFive" aria-expanded="false" aria-controls="primaryBorderFive">
          																<i className="text-lg ti ti-chevron-down"></i>
          															</a>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div id="primaryBorderFive" className="border-t accordion-collapse collapse show" aria-labelledby="headingFive">
          												<div className="accordion-body">
          													<div className="card">
          														<div className="card-body">
          															<div className="mb-2 flex items-center justify-between">
          																<h6 className="font-medium text-gray-5">15 May 2025</h6>
          																<div className="dropdown">
          																	<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown" aria-expanded="false">
          																		<i className="ti ti-dots-vertical"></i>
          																	</a>
          																	<ul className="p-3 dropdown-menu dropdown-menu-end">
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																		</li>
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-1 ti ti-trash"></i>Delete</a>
          																		</li>
          																	</ul>
          																</div>
          															</div>
          															<h6 className="mb-2 flex items-center"><i className="me-1 text-primary ti ti-point-filled"></i>Changes &amp; design</h6>
          															<p className="truncate line-clamb-3">An office management app project streamlines administrative tasks by integrating 
          																tools for scheduling, communication, and 
          																task management, enhancing overall productivity and efficiency.
          															</p>
          														</div>
          													</div>
          													<div className="mb-0 card">
          														<div className="card-body">
          															<div className="mb-2 flex items-center justify-between">
          																<h6 className="font-medium text-gray-5">15 May 2025</h6>
          																<div className="dropdown">
          																	<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown" aria-expanded="false">
          																		<i className="ti ti-dots-vertical"></i>
          																	</a>
          																	<ul className="p-3 dropdown-menu dropdown-menu-end">
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																		</li>
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-1 ti ti-trash"></i>Delete</a>
          																		</li>
          																	</ul>
          																</div>
          															</div>
          															<h6 className="mb-2 flex items-center"><i className="me-1 text-primary ti ti-point-filled"></i>Changes &amp; design</h6>
          															<p className="truncate line-clamb-3">An office management app project streamlines administrative tasks by integrating 
          																tools for scheduling, communication, and 
          																task management, enhancing overall productivity and efficiency.
          															</p>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          									</div>
          									<div className="flex col-xl-6">
          										<div className="flex-1 accordion-item">
          											<div className="accordion-header" id="headingSix">
          												<div className="accordion-button">
          													<div className="flex items-center flex-1">
          														<h5>Activity</h5>
          														<div className="flex items-center ms-auto">
          															<a href="#" className="me-3 inline-flex items-center btn btn-primary btn-xs"><i className="me-1 ti ti-square-rounded-plus-filled"></i>Add New</a>
          															<a href="#" className="flex items-center collapsed collapse-arrow" data-bs-toggle="collapse" data-bs-target="#primaryBorderSix" aria-expanded="false" aria-controls="primaryBorderSix">
          																<i className="text-lg ti ti-chevron-down"></i>
          															</a>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div id="primaryBorderSix" className="border-t accordion-collapse collapse show" aria-labelledby="headingSix">
          												<div className="accordion-body">
          													<div className="notice-widget">
          														<div className="mb-4 flex items-center justify-between">
          															<div className="overflow-hidden flex">
          																<span className="me-3 flex-shrink-0 bg-blue-600 rounded-full avatar avatar-md">
          																	<i className="text-base ti ti-checkup-list"></i>
          																</span>
          																<div className="overflow-hidden">
          																	<p className="mb-1 truncate"><span className="font-medium text-gray-9">Andrew  </span>added a New Task</p>
          																	<p className="mb-1">15 May 2024, 6:53 PM</p>
          																</div>
          															</div>
          														</div>
          														<div className="mb-4 flex items-center justify-between">
          															<div className="overflow-hidden me-2 flex">
          																<span className="me-3 flex-shrink-0 bg-yellow-600 rounded-full avatar avatar-md">
          																	<i className="text-base ti ti-circle-dot"></i>
          																</span>
          																<div className="overflow-hidden">
          																	<p className="mb-1 truncate"><span className="font-medium text-gray-9">Jermai </span>Moved task <span className="font-medium text-gray-9"> “Private chat module”</span></p>
          																	<p className="mb-1">15 May 2024, 6:53 PM</p>
          																	<div className="flex items-center">
          																		<span className="me-2 badge badge-success"><i className="me-1 ti ti-point-filled"></i>Completed</span>
          																		<span><i className="me-2 ti ti-arrows-left-right"></i></span>
          																		<span className="badge badge-purple"><i className="me-1 ti ti-point-filled"></i>Inprogress</span>
          																	</div>
          																</div>
          															</div>
          														</div>
          														<div className="mb-4 flex items-center justify-between">
          															<div className="overflow-hidden me-2 flex">
          																<span className="me-3 flex-shrink-0 rounded-full bg-purple avatar avatar-md">
          																	<i className="text-base ti ti-checkup-list"></i>
          																</span>
          																<div className="overflow-hidden">
          																	<p className="mb-1 truncate"><span className="font-medium text-gray-9">Jermai </span>Created task <span className="font-medium text-gray-9"> “Private chat module”</span></p>
          																	<p className="mb-1">15 May 2024, 6:53 PM</p>
          																</div>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="overflow-hidden flex">
          																<span className="me-3 flex-shrink-0 bg-secondary rounded-full avatar avatar-md">
          																	<i className="text-base ti ti-photo"></i>
          																</span>
          																<div className="overflow-hidden">
          																	<p className="mb-1 truncate"><span className="font-medium text-gray-9">Hendry  </span> Updated Image <span className="font-medium text-gray-9"> “logo.jpg” </span></p>
          																	<p className="mb-1">15 May 2024, 6:53 PM</p>
          																</div>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="accordion-item">
          									<div className="accordion-header" id="headingSeven">
          										<div className="accordion-button">
          											<h5>Invoices</h5>
          											<div className="flex items-center ms-auto">
          												<a href="#" className="flex items-center collapsed collapse-arrow" data-bs-toggle="collapse" data-bs-target="#primaryBorderSeven" aria-expanded="false" aria-controls="primaryBorderSeven">
          													<i className="text-lg ti ti-chevron-down"></i>
          												</a>
          											</div>
          										</div>
          									</div>
          									<div id="primaryBorderSeven" className="border-t accordion-collapse collapse show" aria-labelledby="headingSeven" data-bs-parent="#accordionExample">
          										<div className="accordion-body">
          											<div className="list-group list-group-flush">
          												<div className="border rounded mb-2 p-2 list-group-item">
          													<div className="items-center row g-3">
          														<div className="col-sm-6">
          															<div className="flex items-center">
          																<span className="flex-shrink-0 me-2 bg-gray-100 avatar avatar-lg"><i className="text-gray-900 ti ti-file-invoice fs-24"></i></span>
          																<div>
          																	<h6 className="mb-1 font-medium">Phase 2  Completion</h6>
          																	<p><a href="#" className="text-blue-600">#INV-123 </a> 11 Sep 2025, 05:35 pm</p>
          																</div>
          															</div>
          														</div>
          														<div className="col-sm-3">
          															<div>
          																<span>Amount</span>
          																<p className="text-gray-900">$6,598</p>
          															</div>
          														</div>
          														<div className="col-sm-3">
          															<div className="flex items-center justify-content-sm-end">
          																<span className="me-4 inline-flex items-center badge badge-soft-success"><i className="me-1 ti ti-point-filled"></i>Paid</span>
          																<a href="#" className="btn btn-icon btn-sm"><i className="ti ti-edit"></i></a>
          																<a href="#" className="btn btn-icon btn-sm"><i className="ti ti-trash"></i></a>
          															</div>
          														</div>
          													</div>
          												</div>
          												<div className="border rounded mb-2 p-2 list-group-item">
          													<div className="items-center row g-3">
          														<div className="col-sm-6">
          															<div className="flex items-center">
          																<span className="flex-shrink-0 me-2 bg-gray-100 avatar avatar-lg"><i className="text-gray-900 ti ti-file-invoice fs-24"></i></span>
          																<div>
          																	<h6 className="mb-1 font-medium">Advance for Project</h6>
          																	<p><a href="#" className="text-blue-600">#INV-124 </a> 14 Sep 2025, 05:35 pm</p>
          																</div>
          															</div>
          														</div>
          														<div className="col-sm-3">
          															<div>
          																<span>Amount</span>
          																<p className="text-gray-900">$3312</p>
          															</div>
          														</div>
          														<div className="col-sm-3">
          															<div className="flex items-center justify-content-sm-end">
          																<span className="me-4 inline-flex items-center badge badge-soft-success"><i className="me-1 ti ti-point-filled"></i>Hold</span>
          																<a href="#" className="btn btn-icon btn-sm"><i className="ti ti-edit"></i></a>
          																<a href="#" className="btn btn-icon btn-sm"><i className="ti ti-trash"></i></a>
          															</div>
          														</div>
          													</div>
          												</div>
          												<div className="border rounded mb-2 p-2 list-group-item">
          													<div className="items-center row g-3">
          														<div className="col-sm-6">
          															<div className="flex items-center">
          																<span className="flex-shrink-0 me-2 bg-gray-100 avatar avatar-lg"><i className="text-gray-900 ti ti-file-invoice fs-24"></i></span>
          																<div>
          																	<h6 className="mb-1 font-medium">Changes & design Alignments</h6>
          																	<p><a href="#" className="text-blue-600">#INV-125 </a> 15 Sep 2025, 05:35 pm</p>
          																</div>
          															</div>
          														</div>
          														<div className="col-sm-3">
          															<div>
          																<span>Amount</span>
          																<p className="text-gray-900">$4154</p>
          															</div>
          														</div>
          														<div className="col-sm-3">
          															<div className="flex items-center justify-content-sm-end">
          																<span className="me-4 inline-flex items-center badge badge-soft-success"><i className="me-1 ti ti-point-filled"></i>Paid</span>
          																<a href="#" className="btn btn-icon btn-sm"><i className="ti ti-edit"></i></a>
          																<a href="#" className="btn btn-icon btn-sm"><i className="ti ti-trash"></i></a>
          															</div>
          														</div>
          													</div>
          												</div>
          												<div className="border rounded mb-2 p-2 list-group-item">
          													<div className="items-center row g-3">
          														<div className="col-sm-6">
          															<div className="flex items-center">
          																<span className="flex-shrink-0 me-2 bg-gray-100 avatar avatar-lg"><i className="text-gray-900 ti ti-file-invoice fs-24"></i></span>
          																<div>
          																	<h6 className="mb-1 font-medium">Added New Functionality</h6>
          																	<p><a href="#" className="text-blue-600">#INV-126 </a> 16 Sep 2025, 05:35 pm</p>
          																</div>
          															</div>
          														</div>
          														<div className="col-sm-3">
          															<div>
          																<span>Amount</span>
          																<p className="text-gray-900">$658</p>
          															</div>
          														</div>
          														<div className="col-sm-3">
          															<div className="flex items-center justify-content-sm-end">
          																<span className="me-4 inline-flex items-center badge badge-soft-success"><i className="me-1 ti ti-point-filled"></i>Paid</span>
          																<a href="#" className="btn btn-icon btn-sm"><i className="ti ti-edit"></i></a>
          																<a href="#" className="btn btn-icon btn-sm"><i className="ti ti-trash"></i></a>
          															</div>
          														</div>
          													</div>
          												</div>
          												<div className="border rounded p-2 list-group-item">
          													<div className="items-center row g-3">
          														<div className="col-sm-6">
          															<div className="flex items-center">
          																<span className="flex-shrink-0 me-2 bg-gray-100 avatar avatar-lg"><i className="text-gray-900 ti ti-file-invoice fs-24"></i></span>
          																<div>
          																	<h6 className="mb-1 font-medium">Phase 1  Completion</h6>
          																	<p><a href="#" className="text-blue-600">#INV-127 </a> 17 Sep 2025, 05:35 pm</p>
          																</div>
          															</div>
          														</div>
          														<div className="col-sm-3">
          															<div>
          																<span>Amount</span>
          																<p className="text-gray-900">$1259</p>
          															</div>
          														</div>
          														<div className="col-sm-3">
          															<div className="flex items-center justify-content-sm-end">
          																<span className="me-4 inline-flex items-center badge badge-soft-danger"><i className="me-1 ti ti-point-filled"></i>unpaid</span>
          																<a href="#" className="btn btn-icon btn-sm"><i className="ti ti-edit"></i></a>
          																<a href="#" className="btn btn-icon btn-sm"><i className="ti ti-trash"></i></a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="mb-4 text-right">
          								<div className="dropdown">
          									<a href="javascript:void(0);" className="bg-primary inline-flex items-center avatar avatar-lg avatar-rounded" data-bs-toggle="dropdown">
          										<i className="text-white ti ti-plus fs-24"></i>
          									</a>
          									<ul className="p-3 dropdown-menu dropdown-menu-end bg-gray-900 dropdown-menu-md dropdown-menu-dark">
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm flex items-center dropdown-item">
          												<span className="flex-shrink-0 me-2 avatar avatar-md bg-gray-800"><i className="ti ti-basket-code"></i></span>
          												<div>
          													<h6 className="text-white mb-1 font-medium">Add a Task</h6>
          													<p className="text-white">Create a new Priority tasks </p>
          												</div>
          											</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm flex items-center dropdown-item">
          												<span className="flex-shrink-0 me-2 avatar avatar-md bg-gray-800"><i className="ti ti-file-invoice"></i></span>
          												<div>
          													<h6 className="text-white mb-1 font-medium">Add Invoice</h6>
          													<p className="text-white">Create a new Billing</p>
          												</div>
          											</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm flex items-center dropdown-item">
          												<span className="flex-shrink-0 me-2 avatar avatar-md bg-gray-800"><i className="ti ti-file-description"></i></span>
          												<div>
          													<h6 className="text-white mb-1 font-medium">Notes</h6>
          													<p className="text-white">Create new note for you & team</p>
          												</div>
          											</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm flex items-center dropdown-item">
          												<span className="flex-shrink-0 me-2 avatar avatar-md bg-gray-800"><i className="ti ti-folder-open"></i></span>
          												<div>
          													<h6 className="text-white mb-1 font-medium">Add Files</h6>
          													<p className="text-white">Upload New files for this Client</p>
          												</div>
          											</a>
          										</li>
          									</ul>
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
