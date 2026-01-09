import { MainWrapper } from "@/components/layout/main-wrapper";

export default function TodoPage() {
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
          							<a href="/todo-list" className="btn btn-icon btn-sm"><i className="ti ti-list-tree"></i></a>
          							<a href="/todo" className="text-white bg-primary btn btn-icon btn-sm active"><i className="ti ti-table"></i></a>
          						</div>
          						<div className="">
          							<div className="relative input-icon-start">
          								<span className="input-icon-addon">
          									<i className="ti ti-search"></i>
          								</span>
          								<input type="text" className="form-control"  placeholder="Search Todo List" />
          							</div>
          						</div>
          						<div className="ms-2 mb-0 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          					
          				</div>
          				<div className="card">
          					<div className="card-body">
          						<div className="mb-3 row gy-3">
          							<div className="col-sm-4">
          								<div className="flex items-center">
          									<h4>Total Todo</h4>
          									<span className="ms-2 badge badge-dark rounded-pill badge-xs">+1</span>
          								</div>
          							</div>
          							<div className="col-sm-8">
          								<div className="flex items-center justify-end">
          									<p className="mb-0 me-3 pe-3 text-sm border-r">Total Task : <span className="text-gray-900"> 55 </span></p>
          									<p className="mb-0 me-3 pe-3 text-sm border-r">Pending : <span className="text-gray-900"> 15 </span></p>
          									<p className="mb-0 text-sm">Completed : <span className="text-gray-900"> 40 </span></p>
          								</div>
          							</div>
          						</div>
          						<div className="mb-3">
          							<button className="w-full text-left btn bg-primary-transparent border-dashed border-primary" data-bs-toggle="modal" data-bs-target="#add_todo">
          								<i className="me-2 ti ti-plus"></i>New task
          							</button>
          						</div>
          						<div className="mb-3 border-b row">
          							<div className="col-lg-6">
          								<div className="flex-wrap mb-3 flex items-center row-gap-3">
          									<h6 className="me-2">Priority</h6>
          									<ul className="border p-1 rounded inline-flex bg-gray-100 nav nav-pills todo-tabs" id="pills-tab" role="tablist">
          										<li className="nav-item" role="presentation">
          											<button className="py-3 flex items-center justify-center nav-link btn btn-sm btn-icon w-auto active" data-bs-toggle="pill" data-bs-target="#pills-home" type="button" role="tab" aria-selected="true">All</button>
          										</li>
          										<li className="nav-item" role="presentation">
          											<button className="py-3 flex items-center justify-center nav-link btn btn-sm btn-icon w-auto" data-bs-toggle="pill" data-bs-target="#pills-contact" type="button" role="tab" aria-selected="false">High</button>
          										</li>
          										<li className="nav-item" role="presentation">
          											<button className="py-3 flex items-center justify-center nav-link btn btn-sm btn-icon w-auto" data-bs-toggle="pill" data-bs-target="#pills-medium" type="button" role="tab" aria-selected="false">Medium</button>
          										</li>
          										<li className="nav-item" role="presentation">
          											<button className="py-3 flex items-center justify-center nav-link btn btn-sm btn-icon w-auto" data-bs-toggle="pill" data-bs-target="#pills-low" type="button" role="tab" aria-selected="false">Low</button>
          										</li>
          									</ul>
          								</div>
          							</div>
          							<div className="col-lg-6">
          								<div className="flex-wrap mb-3 flex items-center justify-content-lg-end row-gap-3">
          									<div className="me-2 relative input-icon w-120">
          										<span className="input-icon-addon">
          											<i className="ti ti-calendar text-gray-9"></i>
          										</span>
          										<input type="text" className="form-control datetimepicker" placeholder="Due Date" />
          									</div>
          									<div className="me-2 dropdown">
          										<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          											All Tags
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">All Tags</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Internal</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Projects</a>
          											</li>
          											<li>	
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Meetings</a>
          											</li>
          											<li>	
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Reminder</a>
          											</li>
          											<li>	
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Research</a>
          											</li>
          										</ul>
          									</div>
          									<div className="flex items-center">
          										<span className="me-2 inline-flex">Sort By : </span>
          										<div className="dropdown">
          											<a href="javascript:void(0);" className="border-0 p-0 inline-flex items-center text-gray-900 dropdown-toggle btn btn-white bg-transparent" data-bs-toggle="dropdown">
          												Created Date
          											</a>
          											<ul className="p-3 dropdown-menu dropdown-menu-end">
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item">Created Date</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item">Priority</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item">Due Date</a>
          												</li>
          											</ul>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          						<div className="tab-content" id="pills-tabContent">
          							<div className="tab-pane fade show active" id="pills-home" role="tabpanel">
          								<div className="accordion todo-accordion" id="accordionExample">
          									<div className="mb-3 accordion-item">
          										<div className="mb-3 items-center row row-gap-3">
          											<div className="col-lg-4 col-sm-6">
          												<div className="accordion-header" id="headingTwo">
          													<div className="accordion-button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-controls="collapseTwo">
          														<div className="flex items-center w-full">
          															<div className="me-2">
          																<a href="javascript:void(0);">
          																	<span><i className="fas fa-chevron-down"></i></span>
          																</a>
          															</div>
          															<div className="flex items-center">
          																<span><i className="me-2 ti ti-square-rounded text-purple"></i></span>
          																<h5 className="font-semibold">High</h5>
          																<span className="ms-2 bg-gray-100 badge rounded-pill">15</span>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="col-lg-8 col-sm-6">
          												<div className="flex items-center justify-content-sm-end">
          													<a href="#" className="me-2 btn btn-light" data-bs-toggle="modal" data-bs-target="#add_todo"><i className="me-2 ti ti-circle-plus"></i>Add New</a>
          													<a href="#" className="border btn btn-outline-light">See All <i className="ms-2 ti ti-arrow-right"></i></a>
          												</div>
          											</div>
          										</div>
          										<div id="collapseTwo" className="accordion-collapse collapse show" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
          											<div className="accordion-body">
          												<div className="pb-2 border-b list-group list-group-flush">
          													<div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
          														<div className="items-center row row-gap-3">
          															<div className="col-lg-6 col-md-7">
          																<div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
          																	<span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
          																	<div className="me-2 form-check form-check-md">
          																		<input className="form-check-input" type="checkbox" />
          																	</div>
          																	<span className="me-2 flex items-center rating-select"><i className="ti ti-star-filled filled"></i></span>
          																	<div className="strike-info">
          																		<h4 className="text-sm">Finalize project proposal</h4>
          																	</div>
          																	<span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>15 Jan 2025</span>
          																</div>
          															</div>
          															<div className="col-lg-6 col-md-5">
          																<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          																	<span className="me-3 badge badge-success">Projects</span>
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
          																					<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#add_todo"><i className="me-2 ti ti-edit"></i>Edit</a>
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
          													<div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
          														<div className="items-center row row-gap-3">
          															<div className="col-lg-6 col-md-7">
          																<div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
          																	<span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
          																	<div className="me-2 form-check form-check-md">
          																		<input className="form-check-input" type="checkbox" />
          																	</div>
          																	<span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          																	<div className="strike-info">
          																		<h4 className="text-sm">Submit to supervisor by EOD</h4>
          																	</div>
          																	<span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>25 May 2024</span>
          																</div>
          															</div>
          															<div className="col-lg-6 col-md-5">
          																<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          																	<span className="me-3 badge badge-danger">Internal</span>
          																	<span className="me-3 flex items-center badge bg-transparent-purple"><i className="me-1 fas fa-circle fs-6"></i>Inprogress</span>
          																	<div className="flex items-center">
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
          																		<div className="ms-2 dropdown">
          																			<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																				<i className="ti ti-dots-vertical"></i>
          																			</a>
          																			<ul className="p-3 dropdown-menu dropdown-menu-end">
          																				<li>
          																					<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#add_todo"><i className="me-2 ti ti-edit"></i>Edit</a>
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
          													<div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
          														<div className="items-center row row-gap-3">
          															<div className="col-lg-6 col-md-7">
          																<div className="flex-wrap flex items-center todo-inbox-check row-gap-3 todo-strike-content">
          																	<span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
          																	<div className="me-2 form-check form-check-md">
          																		<input className="form-check-input" type="checkbox" checked />
          																	</div>
          																	<span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          																	<div className="strike-info">
          																		<h4 className="text-sm">Prepare presentation slides</h4>
          																	</div>
          																	<span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>15 Jan 2025</span>
          																</div>
          															</div>
          															<div className="col-lg-6 col-md-5">
          																<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          																	<span className="me-3 badge badge-secondary">Reminder</span>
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
          																					<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#add_todo"><i className="me-2 ti ti-edit"></i>Edit</a>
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
          												</div>
          											</div>
          										</div>
          									</div>
          									<div className="mb-3 accordion-item">
          										<div className="mb-3 items-center row row-gap-3">
          											<div className="col-lg-4 col-sm-6">
          												<div className="accordion-header" id="headingThree">
          													<div className="accordion-button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-controls="collapseThree">
          														<div className="flex items-center w-full">
          															<div className="me-2">
          																<a href="javascript:void(0);">
          																	<span><i className="fas fa-chevron-down"></i></span>
          																</a>
          															</div>
          															<div className="flex items-center">
          																<span><i className="me-2 text-yellow-600 ti ti-square-rounded"></i></span>
          																<h5 className="font-semibold">Medium</h5>
          																<span className="ms-2 bg-gray-100 badge rounded-pill">05</span>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="col-lg-8 col-sm-6">
          												<div className="flex items-center justify-content-sm-end">
          													<a href="#" className="me-2 btn btn-light" data-bs-toggle="modal" data-bs-target="#add_todo"><i className="me-2 ti ti-circle-plus"></i>Add New</a>
          													<a href="#" className="border btn btn-outline-light">See All <i className="ms-2 ti ti-arrow-right"></i></a>
          												</div>
          											</div>
          										</div>
          										<div id="collapseThree" className="accordion-collapse collapse show" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
          											<div className="accordion-body">
          												<div className="pb-2 border-b list-group list-group-flush">
          													<div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
          														<div className="items-center row row-gap-3">
          															<div className="col-lg-6 col-md-7">
          																<div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
          																	<span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
          																	<div className="me-2 form-check form-check-md">
          																		<input className="form-check-input" type="checkbox" />
          																	</div>
          																	<span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          																	<div className="strike-info">
          																		<h4 className="text-sm">Check and respond to emails</h4>
          																	</div>
          																	<span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>Tomorrow</span>
          																</div>
          															</div>
          															<div className="col-lg-6 col-md-5">
          																<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          																	<span className="me-3 badge badge-secondary">Reminder</span>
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
          																					<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#add_todo"><i className="me-2 ti ti-edit"></i>Edit</a>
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
          													<div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
          														<div className="items-center row row-gap-3">
          															<div className="col-lg-6 col-md-7">
          																<div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
          																	<span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
          																	<div className="me-2 form-check form-check-md">
          																		<input className="form-check-input" type="checkbox" />
          																	</div>
          																	<span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          																	<div className="strike-info">
          																		<h4 className="text-sm">Coordinate with department head on progress</h4>
          																	</div>
          																	<span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>25 May 2024</span>
          																</div>
          															</div>
          															<div className="col-lg-6 col-md-5">
          																<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          																	<span className="me-3 badge badge-danger">Internal</span>
          																	<span className="me-3 flex items-center badge bg-transparent-purple"><i className="me-1 fas fa-circle fs-6"></i>Inprogress</span>
          																	<div className="flex items-center">
          																		<div className="avatar-list-stacked avatar-group-sm">
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-06.jpg" alt="img" />
          																			</span>
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-09.jpg" alt="img" />
          																			</span>
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          																			</span>
          																		</div>
          																		<div className="ms-2 dropdown">
          																			<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																				<i className="ti ti-dots-vertical"></i>
          																			</a>
          																			<ul className="p-3 dropdown-menu dropdown-menu-end">
          																				<li>
          																					<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#add_todo"><i className="me-2 ti ti-edit"></i>Edit</a>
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
          												</div>
          											</div>
          										</div>
          									</div>
          									<div className="mb-3 accordion-item">
          										<div className="mb-3 items-center row row-gap-3">
          											<div className="col-lg-4 col-sm-6">
          												<div className="accordion-header" id="headingFour">
          													<div className="accordion-button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-controls="collapseFour">
          														<div className="flex items-center w-full">
          															<div className="me-2">
          																<a href="javascript:void(0);">
          																	<span><i className="fas fa-chevron-down"></i></span>
          																</a>
          															</div>
          															<div className="flex items-center">
          																<span><i className="me-2 text-green-600 ti ti-square-rounded"></i></span>
          																<h5 className="font-semibold">Low</h5>
          																<span className="ms-2 bg-gray-100 badge rounded-pill">24</span>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="col-lg-8 col-sm-6">
          												<div className="flex items-center justify-content-sm-end">
          													<a href="#" className="me-2 btn btn-light" data-bs-toggle="modal" data-bs-target="#add_todo"><i className="me-2 ti ti-circle-plus"></i>Add New</a>
          													<a href="#" className="border btn btn-outline-light">See All <i className="ms-2 ti ti-arrow-right"></i></a>
          												</div>
          											</div>
          										</div>
          										<div id="collapseFour" className="accordion-collapse collapse show" aria-labelledby="headingFour" data-bs-parent="#accordionExample">
          											<div className="accordion-body">
          												<div className="list-group list-group-flush">
          													<div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
          														<div className="items-center row row-gap-3">
          															<div className="col-lg-6 col-md-7">
          																<div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
          																	<span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
          																	<div className="me-2 form-check form-check-md">
          																		<input className="form-check-input" type="checkbox" />
          																	</div>
          																	<span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          																	<div className="strike-info">
          																		<h4 className="text-sm">Plan tasks for the next day</h4>
          																	</div>
          																	<span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>Today</span>
          																</div>
          															</div>
          															<div className="col-lg-6 col-md-5">
          																<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          																	<span className="me-3 badge badge-info">Social</span>
          																	<span className="me-3 flex items-center badge badge-soft-secondary"><i className="me-1 fas fa-circle fs-6"></i>Pending</span>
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
          																					<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#add_todo"><i className="me-2 ti ti-edit"></i>Edit</a>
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
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="tab-pane fade" id="pills-contact" role="tabpanel">
          								<div className="accordion todo-accordion">
          									<div className="mb-3 accordion-item">
          										<div className="mb-3 items-center row row-gap-3">
          											<div className="col-lg-4 col-sm-6">
          												<div className="accordion-header" id="headingSix">
          													<div className="accordion-button" data-bs-toggle="collapse" data-bs-target="#collapseSix" aria-controls="collapseSix">
          														<div className="flex items-center w-full">
          															<div className="me-2">
          																<a href="javascript:void(0);">
          																	<span><i className="fas fa-chevron-down"></i></span>
          																</a>
          															</div>
          															<div className="flex items-center">
          																<span><i className="me-2 ti ti-square-rounded text-purple"></i></span>
          																<h5 className="font-semibold">High</h5>
          																<span className="ms-2 bg-gray-100 badge rounded-pill">15</span>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="col-lg-8 col-sm-6">
          												<div className="flex items-center justify-content-sm-end">
          													<a href="#" className="me-2 btn btn-light" data-bs-toggle="modal" data-bs-target="#add_todo"><i className="me-2 ti ti-circle-plus"></i>Add New</a>
          													<a href="#" className="border btn btn-outline-light">See All <i className="ms-2 ti ti-arrow-right"></i></a>
          												</div>
          											</div>
          										</div>
          										<div id="collapseSix" className="accordion-collapse collapse show" aria-labelledby="headingSix">
          											<div className="accordion-body">
          												<div className="list-group list-group-flush">
          													<div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
          														<div className="items-center row row-gap-3">
          															<div className="col-lg-6 col-md-7">
          																<div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
          																	<span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
          																	<div className="me-2 form-check form-check-md">
          																		<input className="form-check-input" type="checkbox" />
          																	</div>
          																	<span className="me-2 flex items-center rating-select"><i className="ti ti-star-filled filled"></i></span>
          																	<div className="strike-info">
          																		<h4 className="text-sm">Finalize project proposal</h4>
          																	</div>
          																	<span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>15 Jan 2025</span>
          																</div>
          															</div>
          															<div className="col-lg-6 col-md-5">
          																<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          																	<span className="me-3 badge badge-success">Projects</span>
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
          																					<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#add_todo"><i className="me-2 ti ti-edit"></i>Edit</a>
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
          													<div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
          														<div className="items-center row row-gap-3">
          															<div className="col-lg-6 col-md-7">
          																<div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
          																	<span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
          																	<div className="me-2 form-check form-check-md">
          																		<input className="form-check-input" type="checkbox" />
          																	</div>
          																	<span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          																	<div className="strike-info">
          																		<h4 className="text-sm">Submit to supervisor by EOD</h4>
          																	</div>
          																	<span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>25 May 2024</span>
          																</div>
          															</div>
          															<div className="col-lg-6 col-md-5">
          																<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          																	<span className="me-3 badge badge-danger">Internal</span>
          																	<span className="me-3 flex items-center badge bg-transparent-purple"><i className="me-1 fas fa-circle fs-6"></i>Inprogress</span>
          																	<div className="flex items-center">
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
          																		<div className="ms-2 dropdown">
          																			<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																				<i className="ti ti-dots-vertical"></i>
          																			</a>
          																			<ul className="p-3 dropdown-menu dropdown-menu-end">
          																				<li>
          																					<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#add_todo"><i className="me-2 ti ti-edit"></i>Edit</a>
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
          													<div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
          														<div className="items-center row row-gap-3">
          															<div className="col-lg-6 col-md-7">
          																<div className="flex-wrap flex items-center todo-inbox-check row-gap-3 todo-strike-content">
          																	<span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
          																	<div className="me-2 form-check form-check-md">
          																		<input className="form-check-input" type="checkbox" checked />
          																	</div>
          																	<span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          																	<div className="strike-info">
          																		<h4 className="text-sm">Prepare presentation slides</h4>
          																	</div>
          																	<span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>15 Jan 2025</span>
          																</div>
          															</div>
          															<div className="col-lg-6 col-md-5">
          																<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          																	<span className="me-3 badge badge-secondary">Reminder</span>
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
          																					<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#add_todo"><i className="me-2 ti ti-edit"></i>Edit</a>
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
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="tab-pane fade" id="pills-medium" role="tabpanel">
          								<div className="accordion todo-accordion">
          									<div className="mb-3 accordion-item">
          										<div className="mb-3 items-center row row-gap-3">
          											<div className="col-lg-4 col-sm-6">
          												<div className="accordion-header" id="headingSeven">
          													<div className="accordion-button" data-bs-toggle="collapse" data-bs-target="#collapseSeven" aria-controls="collapseSeven">
          														<div className="flex items-center w-full">
          															<div className="me-2">
          																<a href="javascript:void(0);">
          																	<span><i className="fas fa-chevron-down"></i></span>
          																</a>
          															</div>
          															<div className="flex items-center">
          																<span><i className="me-2 text-yellow-600 ti ti-square-rounded"></i></span>
          																<h5 className="font-semibold">Medium</h5>
          																<span className="ms-2 bg-gray-100 badge rounded-pill">05</span>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="col-lg-8 col-sm-6">
          												<div className="flex items-center justify-content-sm-end">
          													<a href="#" className="me-2 btn btn-light" data-bs-toggle="modal" data-bs-target="#add_todo"><i className="me-2 ti ti-circle-plus"></i>Add New</a>
          													<a href="#" className="border btn btn-outline-light">See All <i className="ms-2 ti ti-arrow-right"></i></a>
          												</div>
          											</div>
          										</div>
          										<div id="collapseSeven" className="accordion-collapse collapse show" aria-labelledby="headingSeven">
          											<div className="accordion-body">
          												<div className="list-group list-group-flush">
          													<div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
          														<div className="items-center row row-gap-3">
          															<div className="col-lg-6 col-md-7">
          																<div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
          																	<span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
          																	<div className="me-2 form-check form-check-md">
          																		<input className="form-check-input" type="checkbox" />
          																	</div>
          																	<span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          																	<div className="strike-info">
          																		<h4 className="text-sm">Check and respond to emails</h4>
          																	</div>
          																	<span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>Tomorrow</span>
          																</div>
          															</div>
          															<div className="col-lg-6 col-md-5">
          																<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          																	<span className="me-3 badge badge-secondary">Reminder</span>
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
          																					<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#add_todo"><i className="me-2 ti ti-edit"></i>Edit</a>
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
          													<div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
          														<div className="items-center row row-gap-3">
          															<div className="col-lg-6 col-md-7">
          																<div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
          																	<span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
          																	<div className="me-2 form-check form-check-md">
          																		<input className="form-check-input" type="checkbox" />
          																	</div>
          																	<span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          																	<div className="strike-info">
          																		<h4 className="text-sm">Coordinate with department head on progress</h4>
          																	</div>
          																	<span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>25 May 2024</span>
          																</div>
          															</div>
          															<div className="col-lg-6 col-md-5">
          																<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          																	<span className="me-3 badge badge-danger">Internal</span>
          																	<span className="me-3 flex items-center badge bg-transparent-purple"><i className="me-1 fas fa-circle fs-6"></i>Inprogress</span>
          																	<div className="flex items-center">
          																		<div className="avatar-list-stacked avatar-group-sm">
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-06.jpg" alt="img" />
          																			</span>
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-09.jpg" alt="img" />
          																			</span>
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          																			</span>
          																		</div>
          																		<div className="ms-2 dropdown">
          																			<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																				<i className="ti ti-dots-vertical"></i>
          																			</a>
          																			<ul className="p-3 dropdown-menu dropdown-menu-end">
          																				<li>
          																					<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#add_todo"><i className="me-2 ti ti-edit"></i>Edit</a>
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
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="tab-pane fade" id="pills-low" role="tabpanel">
          								<div className="accordion todo-accordion">
          									<div className="mb-3 accordion-item">
          										<div className="mb-3 items-center row row-gap-3">
          											<div className="col-lg-4 col-sm-6">
          												<div className="accordion-header" id="headingEight">
          													<div className="accordion-button" data-bs-toggle="collapse" data-bs-target="#collapseEight" aria-controls="collapseEight">
          														<div className="flex items-center w-full">
          															<div className="me-2">
          																<a href="javascript:void(0);">
          																	<span><i className="fas fa-chevron-down"></i></span>
          																</a>
          															</div>
          															<div className="flex items-center">
          																<span><i className="me-2 text-green-600 ti ti-square-rounded"></i></span>
          																<h5 className="font-semibold">Low</h5>
          																<span className="ms-2 bg-gray-100 badge rounded-pill">24</span>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="col-lg-8 col-sm-6">
          												<div className="flex items-center justify-content-sm-end">
          													<a href="#" className="me-2 btn btn-light" data-bs-toggle="modal" data-bs-target="#add_todo"><i className="me-2 ti ti-circle-plus"></i>Add New</a>
          													<a href="#" className="border btn btn-outline-light">See All <i className="ms-2 ti ti-arrow-right"></i></a>
          												</div>
          											</div>
          										</div>
          										<div id="collapseEight" className="accordion-collapse collapse show" aria-labelledby="headingEight">
          											<div className="accordion-body">
          												<div className="list-group list-group-flush">
          													<div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
          														<div className="items-center row row-gap-3">
          															<div className="col-lg-6 col-md-7">
          																<div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
          																	<span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
          																	<div className="me-2 form-check form-check-md">
          																		<input className="form-check-input" type="checkbox" />
          																	</div>
          																	<span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
          																	<div className="strike-info">
          																		<h4 className="text-sm">Plan tasks for the next day</h4>
          																	</div>
          																	<span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>Today</span>
          																</div>
          															</div>
          															<div className="col-lg-6 col-md-5">
          																<div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
          																	<span className="me-3 badge badge-info">Social</span>
          																	<span className="me-3 flex items-center badge badge-soft-secondary"><i className="me-1 fas fa-circle fs-6"></i>Pending</span>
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
          																					<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#add_todo"><i className="me-2 ti ti-edit"></i>Edit</a>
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
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          						<div className="text-center">
          							<a href="#" className="btn btn-primary"><i className="me-2 ti ti-loader"></i>Load More</a>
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
