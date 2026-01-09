import { MainWrapper } from "@/components/layout/main-wrapper";

export default function ClientDetailsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          		<div className="page-wrapper">
          			<div className="content">
          				<div className="mb-4 justify-between items-center row">
          					<div className="col-md-12">
          						<div className="flex justify-between items-center">
          							<h6 className="mb-3 font-medium inline-flex items-center mb-sm-0"><a href="/clients">
          								<i className="me-2 ti ti-arrow-left"></i>Clients</a>
          							</h6>
          							<div className="ms-2 head-icons">
          								<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          									<i className="ti ti-chevrons-up"></i>
          								</a>
          							</div>
          						</div>
          					</div>
          
          				</div>
          				<div className="row">
          					<div className="col-xl-4 theiaStickySidebar">
          						<div className="card card-bg-1">
          							<div className="p-0 card-body">
          								<span className="border mb-2 flex avatar avatar-xl avatar-rounded border-2 border-white m-auto">
          									<img src="/assets/img/users/user-13.jpg" className="w-auto h-auto" alt="Img" />
          								</span>
          								<div className="text-center px-3 pb-3 border-b">
          									<div className="mb-3">
          										<h5 className="mb-1 flex items-center justify-center">Stephan Peralt<i className="ms-1 text-green-600 ti ti-discount-check-filled"></i></h5>
          										<p className="mb-1 text-gray-900">EcoVision Enterprises</p>
          										<span className="font-medium badge badge-soft-secondary">Operational Manager</span>
          									</div>
          									<div>
          										<div className="mb-2 flex items-center justify-between">
          											<span className="inline-flex items-center">
          												<i className="me-2 ti ti-id"></i>
          												Client ID
          											</span>
          											<p className="text-gray-900">CLT-0024</p>
          										</div>
          										<div className="flex items-center justify-between">
          											<span className="inline-flex items-center">
          												<i className="me-2 ti ti-calendar-check"></i>
          												Added on
          											</span>
          											<p className="text-gray-900">1st Jan 2023</p>
          										</div>
          										<div className="mt-3 row gx-2">
          											<div className="col-6">
          												<div>
          													<a href="/voice-call" className="w-full btn btn-dark"><i className="me-1 ti ti-phone-call"></i>Call</a>
          												</div>
          											</div>
          											<div className="col-6">
          												<div>
          													<a href="/chat" className="w-full btn btn-primary"><i className="me-1 ti ti-message-heart"></i>Message</a>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="p-3 border-b">
          									<div className="mb-2 flex items-center justify-between">
          										<h6>Basic information</h6>
          										<a href="javascript:void(0);" className="btn btn-icon btn-sm" data-bs-toggle="modal" data-bs-target="#edit_client"><i className="ti ti-edit"></i></a>
          									</div>
          									<div className="mb-2 flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-phone"></i>
          											Phone
          										</span>
          										<p className="text-gray-900">(163) 2459 315</p>
          									</div>
          									<div className="mb-2 flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-mail-check"></i>
          											Email
          										</span>
          										<a href="javascript:void(0);" className="text-blue-600 inline-flex items-center">perralt12@example.com<i className="ms-2 text-gray-900 ti ti-copy"></i></a>
          									</div>
          									<div className="flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-map-pin-check"></i>
          											Address
          										</span>
          										<p className="text-gray-900 text-right">1861 Bayonne Ave, <br /> Manchester, NJ, 08759</p>
          									</div>
          								</div>
          								<div className="p-3">
          									<div className="mb-2 flex items-center justify-between">
          										<h6>Social Links</h6>
          										<a href="javascript:void(0);" className="btn btn-icon btn-sm"><i className="ti ti-edit"></i></a>
          									</div>
          									<div className="flex items-center">
          										<a href="javascript:void(0);" className="me-2"><img src="/assets/img/social/social-01.svg" alt="Img" /></a>
          										<a href="javascript:void(0);" className="me-2"><img src="/assets/img/social/social-06.svg" alt="Img" /></a>
          										<a href="javascript:void(0);" className="me-2"><img src="/assets/img/social/social-02.svg" alt="Img" /></a>
          										<a href="javascript:void(0);" className="me-2"><img src="/assets/img/social/social-03.svg" alt="Img" /></a>
          										<a href="javascript:void(0);" className="me-2"><img src="/assets/img/social/social-04.svg" alt="Img" /></a>
          										<a href="javascript:void(0);" className="me-2"><img src="/assets/img/social/social-05.svg" alt="Img" /></a>									
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-8">
          						<div>
          							<div className="bg-white rounded">
          								<ul className="flex-wrap mb-4 nav nav-tabs nav-tabs-bottom nav-justified" role="tablist">
          									<li className="nav-item" role="presentation">
          										<a className="font-medium flex items-center justify-center nav-link active" href="#bottom-justified-tab1" data-bs-toggle="tab" aria-selected="false" role="tab">
          											<i className="me-1 ti ti-star"></i>
          											Overview
          										</a>
          									</li>
          									<li className="nav-item" role="presentation">
          										<a className="font-medium flex items-center justify-center nav-link" href="#bottom-justified-tab2" data-bs-toggle="tab" aria-selected="false" role="tab">
          											<i className="me-1 ti ti-box"></i>
          											Projects
          										</a>
          									</li>
          									<li className="nav-item" role="presentation">
          										<a className="font-medium flex items-center justify-center nav-link" href="#bottom-justified-tab3" data-bs-toggle="tab" aria-selected="true" role="tab">
          											<i className="me-1 ti ti-basket-code"></i>
          											Tasks
          										</a>
          									</li>
          									<li className="nav-item" role="presentation">
          										<a className="font-medium flex items-center justify-center nav-link" href="#bottom-justified-tab4" data-bs-toggle="tab" aria-selected="true" role="tab">
          											<i className="me-1 ti ti-file-invoice"></i>
          											Invoices 
          										</a>
          									</li>
          									<li className="nav-item" role="presentation">
          										<a className="font-medium flex items-center justify-center nav-link" href="#bottom-justified-tab5" data-bs-toggle="tab" aria-selected="true" role="tab">
          											<i className="me-1 ti ti-file-description"></i>
          											Notes
          										</a>
          									</li>
          									<li className="nav-item" role="presentation">
          										<a className="font-medium flex items-center justify-center nav-link" href="#bottom-justified-tab6" data-bs-toggle="tab" aria-selected="true" role="tab">
          											<i className="me-1 ti ti-folder-open"></i>
          											Documents
          										</a>
          									</li>
          								</ul>
          							</div>
          							<div className="tab-content custom-accordion-items client-accordion">
          								<div className="tab-pane active show" id="bottom-justified-tab1" role="tabpanel">
          									<div className="accordion accordions-items-seperate" id="accordionExample">
          										<div className="accordion-item">
          											<div className="accordion-header" id="headingOne">
          												<div className="bg-white accordion-button" data-bs-toggle="collapse" data-bs-target="#primaryBorderOne" aria-expanded="true" aria-controls="primaryBorderOne" role="button">
          													<h5>Projects</h5>
          												</div>
          											</div>
          											<div id="primaryBorderOne" className="border-t accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
          												<div className="pb-0 accordion-body">
          													<div className="row">
          														<div className="col-xxl-6 col-lg-12 col-md-6">
          															<div className="card">
          																<div className="card-body">
          																	<div className="pb-3 mb-3 flex items-center border-b">
          																		<a href="/project-details" className="flex-shrink-0 me-2">
          																			<img src="/assets/img/social/project-01.svg" alt="Img" />
          																		</a>
          																		<div>
          																			<h6 className="mb-1"><a href="/project-details">Hospital Administration</a></h6>
          																			<div className="flex items-center">
          																				<span>8 tasks</span>
          																				<span className="mx-1"><i className="text-primary ti ti-point-filled"></i></span>
          																				<span>15  Completed</span>
          																			</div>
          																		</div>
          																	</div>
          																	<div className="row">
          																		<div className="col-sm-4">
          																			<div className="mb-3">
          																				<span className="mb-1 block">Deadline</span>
          																				<p className="text-gray-900">31 July 2025</p>
          																			</div>
          																		</div>
          																		<div className="col-sm-4">
          																			<div className="mb-3">
          																				<span className="mb-1 block">Value</span>
          																				<p className="text-gray-900">$549987</p>
          																			</div>
          																		</div>
          																		<div className="col-sm-4">
          																			<div className="mb-3">
          																				<span className="mb-1 block">Project Lead</span>
          																				<h6 className="font-normal flex items-center">
          																					<img className="me-1 rounded-full avatar avatar-xs" src="/assets/img/profiles/avatar-01.jpg" alt="Img" />
          																					Leona
          																				</h6>
          																			</div>
          																		</div>
          																	</div>
          																	<div className="p-2 bg-gray-100">
          																		<div className="items-center row">
          																			<div className="col-6">
          																				<span className="font-medium flex items-center">
          																					<i className="me-2 text-primary ti ti-clock"></i>Total 565 Hrs
          																				</span>
          																			</div>
          																			<div className="col-6">
          																				<div>
          																					<div className="mb-1 flex items-center justify-between">
          																						<small className="text-gray-900">495 Hrs</small>
          																						<small className="text-gray-900">70 Hrs</small>
          																					</div>
          																					<div className="progress progress-xs">
          																						<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 75%"></div>
          																						<div className="bg-green-600 progress-bar" role="progressbar" style="width: 25%"></div>							
          																					</div>
          																				</div>
          																			</div>
          																		</div>
          																	</div>
          																</div>
          															</div>
          														</div>
          														<div className="col-xxl-6 col-lg-12 col-md-6">
          															<div className="card">
          																<div className="card-body">
          																	<div className="pb-3 mb-3 flex items-center border-b">
          																		<a href="/project-details" className="flex-shrink-0 me-2">
          																			<img src="/assets/img/social/project-02.svg" alt="Img" />
          																		</a>
          																		<div>
          																			<h6 className="mb-1"><a href="/project-details">Video Calling App</a></h6>
          																			<div className="flex items-center">
          																				<span>22 tasks</span>
          																				<span className="mx-1"><i className="text-primary ti ti-point-filled"></i></span>
          																				<span>15 Completed</span>
          																			</div>
          																		</div>
          																	</div>
          																	<div className="row">
          																		<div className="col-sm-4">
          																			<div className="mb-3">
          																				<span className="mb-1 block">Deadline</span>
          																				<p className="text-gray-900">16 Jan 2025</p>
          																			</div>
          																		</div>
          																		<div className="col-sm-4">
          																			<div className="mb-3">
          																				<span className="mb-1 block">Value</span>
          																				<p className="text-gray-900">$279987</p>
          																			</div>
          																		</div>
          																		<div className="col-sm-4">
          																			<div className="mb-3">
          																				<span className="mb-1 block">Project Lead</span>
          																				<h6 className="font-normal flex items-center">
          																					<img className="me-1 rounded-full avatar avatar-xs" src="/assets/img/profiles/avatar-02.jpg" alt="Img" />
          																					Mathis
          																				</h6>
          																			</div>
          																		</div>
          																	</div>
          																	<div className="p-2 bg-gray-100">
          																		<div className="items-center row">
          																			<div className="col-6">
          																				<span className="font-medium flex items-center">
          																					<i className="me-2 text-primary ti ti-clock"></i>Total 700 Hrs
          																				</span>
          																			</div>
          																			<div className="col-6">
          																				<div>
          																					<div className="mb-1 flex items-center justify-between">
          																						<small className="text-gray-900">605 Hrs</small>
          																						<small className="text-gray-900">95 Hrs</small>
          																					</div>
          																					<div className="progress progress-xs">
          																						<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 75%"></div>
          																						<div className="bg-green-600 progress-bar" role="progressbar" style="width: 25%"></div>							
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
          										<div className="accordion-item">
          											<div className="accordion-header" id="headingTwo">
          												<div className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#primaryBorderTwo" aria-expanded="false" aria-controls="primaryBorderTwo" role="button">
          													<h5>Tasks</h5>
          												</div>
          											</div>
          											<div id="primaryBorderTwo" className="border-t accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
          												<div className="accordion-body">
          													<div className="list-group list-group-flush">
          														<div className="border rounded mb-2 p-2 list-group-item">
          															<div className="items-center row row-gap-3">
          																<div className="col-md-7">
          																	<div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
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
          														<div className="border rounded p-2 list-group-item">
          															<div className="items-center row row-gap-3">
          																<div className="col-md-7">
          																	<div className="flex-wrap flex items-center todo-inbox-check row-gap-3 todo-strike-content">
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
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="accordion-item">
          											<div className="accordion-header" id="headingThree">
          												<div className="accordion-button collapsed" data-bs-toggle="collapse" role="button" data-bs-target="#primaryBorderThree" aria-expanded="false" aria-controls="primaryBorderThree">
          													<h5>Invoices</h5>
          												</div>
          											</div>
          											<div id="primaryBorderThree" className="border-t accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
          												<div className="accordion-body">
          													<div className="mb-3 items-center row g-3">
          														<div className="col-sm-8">
          															<h6>Total No of Invoice : 45</h6>
          														</div>
          														<div className="col-sm-4">
          															<div className="relative input-icon">
          																<span className="input-icon-addon">
          																	<i className="ti ti-search"></i>
          																</span>
          																<input type="text" className="form-control" placeholder="Search" />
          															</div>
          														</div>
          													</div>
          													<div className="mb-3 list-group list-group-flush">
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
          													<div className="text-center">
          														<a href="#" className="btn btn-primary btn-sm">Load More</a>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="accordion-item">
          											<div className="accordion-header" id="headingFour">
          												<div className="accordion-button collapsed" data-bs-toggle="collapse" role="button" data-bs-target="#primaryBorderFour" aria-expanded="false" aria-controls="primaryBorderFour">
          													<h5>Notes</h5>
          												</div>
          											</div>
          											<div id="primaryBorderFour" className="border-t accordion-collapse collapse" aria-labelledby="headingFour" data-bs-parent="#accordionExample">
          												<div className="accordion-body">
          													<div className="mb-3 items-center row g-3">
          														<div className="col-sm-8">
          															<h6>Total No of Notes : 45</h6>
          														</div>
          														<div className="col-sm-4">
          															<div className="relative input-icon">
          																<span className="input-icon-addon">
          																	<i className="ti ti-search"></i>
          																</span>
          																<input type="text" className="form-control" placeholder="Search" />
          															</div>
          														</div>
          													</div>
          													<div className="row">
          														<div className="flex col-md-4 col-sm-6">
          															<div className="flex-1 card">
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
          																	<h6 className="mb-2 flex items-center"><i className="me-1 text-primary ti ti-point-filled"></i>Changes & design</h6>
          																	<p className="truncate line-clamb-3">An office management app project streamlines administrative tasks by integrating 
          																		tools for scheduling, communication, and 
          																		task management, enhancing overall productivity and efficiency.
          																	</p>
          																</div>
          															</div>
          														</div>
          														<div className="flex col-md-4 col-sm-6">
          															<div className="flex-1 card">
          																<div className="card-body">
          																	<div className="mb-2 flex items-center justify-between">
          																		<h6 className="font-medium text-gray-5">16 May 2025</h6>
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
          																	<h6 className="mb-2 flex items-center"><i className="me-1 text-green-600 ti ti-point-filled"></i>Phase 1  Completion</h6>
          																	<p className="truncate line-clamb-3">
          																		An office management app project streamlines administrative tasks by integrating tools for
          																		scheduling, communication, and task
          																		management, enhancing overall productivity and efficiency.
          																	</p>
          																</div>
          															</div>
          														</div>
          														<div className="flex col-md-4 col-sm-6">
          															<div className="flex-1 card">
          																<div className="card-body">
          																	<div className="mb-2 flex items-center justify-between">
          																		<h6 className="font-medium text-gray-5">17 May 2025</h6>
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
          																	<h6 className="mb-2 flex items-center"><i className="me-1 text-red-600 ti ti-point-filled"></i>Phase 2  Completion</h6>
          																	<p className="truncate line-clamb-3">
          																		An office management app project streamlines administrative tasks by integrating tools for
          																		scheduling, communication, and task
          																		management, enhancing overall productivity and efficiency.
          																	</p>
          																</div>
          															</div>
          														</div>
          														<div className="col-md-12">
          															<div className="text-center">
          																<a href="#" className="btn btn-primary btn-sm">Load More</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="accordion-item">
          											<div className="accordion-header" id="headingFive">
          												<div className="accordion-button collapsed" data-bs-toggle="collapse" role="button" data-bs-target="#primaryBorderFive" aria-expanded="false" aria-controls="primaryBorderFive">
          													<h5>Documents</h5>
          												</div>
          											</div>
          											<div id="primaryBorderFive" className="border-t accordion-collapse collapse" aria-labelledby="headingFive" data-bs-parent="#accordionExample">
          												<div className="accordion-body">
          													<div className="mb-3 items-center row g-3">
          														<div className="col-sm-4">
          															<h6>Total No of Documents : 45</h6>
          														</div>
          														<div className="col-sm-8">
          															<div className="flex items-center">
          																<div className="me-2 dropdown">
          																	<a href="javascript:void(0);" className="dropdown-toggle btn btn-white" data-bs-toggle="dropdown" aria-expanded="false">
          																		Sort By : Docs Type
          																	</a>
          																	<ul className="p-3 dropdown-menu dropdown-menu-end">
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm dropdown-item">Docs</a>
          																		</li>
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm dropdown-item">Pdf</a>
          																		</li>
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm dropdown-item">Image</a>
          																		</li>
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm dropdown-item">Folder</a>
          																		</li>
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm dropdown-item">Xml</a>
          																		</li>
          																	</ul>
          																</div>
          																<div className="relative flex-1 input-icon">
          																	<span className="input-icon-addon">
          																		<i className="ti ti-search"></i>
          																	</span>
          																	<input type="text" className="form-control" placeholder="Search" />
          																</div>
          															</div>
          														</div>
          													</div>
          													<div className="border custom-datatable-filter table-responsive no-datatable-length">
          														<table className="table datatable">
          															<thead className="thead-light">
          																<tr>
          																	<th>Name</th>
          																	<th>Size</th>
          																	<th>Type</th>
          																	<th>Modified</th>
          																	<th>Share</th>
          																	<th></th>
          																</tr>
          															</thead>
          															<tbody>
          																<tr>
          																	<td>
          																		<div className="flex items-center file-name-icon">
          																			<a href="#" className="bg-gray-100 avatar avatar-md"  data-bs-toggle="offcanvas" data-bs-target="#preview" >
          																				<img src="/assets/img/icons/file-01.svg" className="img-fluid"
          																					alt="img" /></a>
          																			<div className="ms-2">
          																				<p className="mb-0 font-medium text-title"><a href="#"  data-bs-toggle="offcanvas" data-bs-target="#preview" >Secret</a></p>
          																			</div>
          																		</div>
          																	</td>
          																	<td>7.6 MB</td>
          																	<td>Doc</td>
          																	<td>
          																		<p className="mb-0 text-title">Mar 15, 2025</p>
          																		<span>05:00:14 PM</span>
          																	</td>
          																	<td>
          																		<div className="avatar-list-stacked avatar-group-sm">
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-27.jpg" alt="img" />
          																			</span>
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																			</span>
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-12.jpg" alt="img" />
          																			</span>
          																		</div>
          																	</td>
          																	<td>
          																		<div className="flex items-center">
          																			<div className="me-2 rating-select">
          																				<a href="javascript:void(0);"><i className="ti ti-star"></i></a>
          																			</div>
          																			<div className="dropdown">
          																				<a href="#"
          																					className="flex items-center justify-center"
          																					data-bs-toggle="dropdown" aria-expanded="false">
          																					<i className="text-sm ti ti-dots"></i>
          																				</a>
          																				<ul className="p-3 dropdown-menu dropdown-menu-right">
          																					<li>
          																						<a className="rounded-sm dropdown-item" href="#">
          																							<i className="me-2 ti ti-trash"></i>Permanent Delete
          																						</a>
          																					</li>
          																					<li>
          																						<a className="rounded-sm dropdown-item" href="#">
          																							<i className="me-2 ti ti-edit-circle"></i>Restore File
          																						</a>
          																					</li>
          																				</ul>
          																			</div>
          																		</div>
          																	</td>
          																</tr>
          																<tr>
          																	<td>
          																		<div className="flex items-center file-name-icon">
          																			<a href="#" className="bg-gray-100 avatar avatar-md"  data-bs-toggle="offcanvas" data-bs-target="#preview" >
          																				<img src="/assets/img/icons/file-02.svg" className="img-fluid"
          																					alt="img" /></a>
          																			<div className="ms-2">
          																				<p className="mb-0 font-medium text-title"><a href="#"  data-bs-toggle="offcanvas" data-bs-target="#preview" >Sophie Headrick</a></p>
          																			</div>
          																		</div>
          																	</td>
          																	<td>7.4 MB</td>
          																	<td>PDF</td>
          																	<td>
          																		<p className="mb-0 text-title">Jan 8, 2025</p>
          																		<span>08:20:13 PM</span>
          																	</td>
          																	<td>
          																		<div className="avatar-list-stacked avatar-group-sm">
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          																			</span>
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																			</span>
          																		</div>
          																	</td>
          																	<td>
          																		<div className="flex items-center">
          																			<div className="me-2 rating-select">
          																				<a href="javascript:void(0);"><i className="ti ti-star"></i></a>
          																			</div>
          																			<div className="dropdown">
          																				<a href="#"
          																					className="flex items-center justify-center"
          																					data-bs-toggle="dropdown" aria-expanded="false">
          																					<i className="text-sm ti ti-dots"></i>
          																				</a>
          																				<ul className="p-3 dropdown-menu dropdown-menu-right">
          																					<li>
          																						<a className="rounded-sm dropdown-item" href="#">
          																							<i className="me-2 ti ti-trash"></i>Permanent Delete
          																						</a>
          																					</li>
          																					<li>
          																						<a className="rounded-sm dropdown-item" href="#">
          																							<i className="me-2 ti ti-edit-circle"></i>Restore File
          																						</a>
          																					</li>
          																				</ul>
          																			</div>
          																		</div>
          																	</td>
          																</tr>
          																<tr>
          																	<td>
          																		<div className="flex items-center file-name-icon">
          																			<a href="#" className="bg-gray-100 avatar avatar-md" data-bs-toggle="offcanvas" data-bs-target="#preview" >
          																				<img src="/assets/img/icons/file-03.svg" className="img-fluid"
          																					alt="img" /></a>
          																			<div className="ms-2">
          																				<p className="mb-0 font-medium text-title"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#preview" >Gallery</a></p>
          																			</div>
          																		</div>
          																	</td>
          																	<td>6.1 MB</td>
          																	<td>Image</td>
          																	<td>
          																		<p className="mb-0 text-title">Aug 6, 2025</p>
          																		<span>04:10:12 PM</span>
          																	</td>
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
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-06.jpg" alt="img" />
          																			</span>
          																			<a className="bg-primary avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          																				+1
          																			</a>
          																		</div>
          																	</td>
          																	<td>
          																		<div className="flex items-center">
          																			<div className="me-2 rating-select">
          																				<a href="javascript:void(0);"><i className="ti ti-star"></i></a>
          																			</div>
          																			<div className="dropdown">
          																				<a href="#"
          																					className="flex items-center justify-center"
          																					data-bs-toggle="dropdown" aria-expanded="false">
          																					<i className="text-sm ti ti-dots"></i>
          																				</a>
          																				<ul className="p-3 dropdown-menu dropdown-menu-right">
          																					<li>
          																						<a className="rounded-sm dropdown-item" href="#">
          																							<i className="me-2 ti ti-trash"></i>Permanent Delete
          																						</a>
          																					</li>
          																					<li>
          																						<a className="rounded-sm dropdown-item" href="#">
          																							<i className="me-2 ti ti-edit-circle"></i>Restore File
          																						</a>
          																					</li>
          																				</ul>
          																			</div>
          																		</div>
          																	</td>
          																</tr>
          																<tr>
          																	<td>
          																		<div className="flex items-center file-name-icon">
          																			<a href="#" className="bg-gray-100 avatar avatar-md" data-bs-toggle="offcanvas" data-bs-target="#preview" >
          																				<img src="/assets/img/icons/file-04.svg" className="img-fluid"
          																					alt="img" /></a>
          																			<div className="ms-2">
          																				<p className="mb-0 font-medium text-title"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#preview" >Doris Crowley</a></p>
          																			</div>
          																		</div>
          																	</td>
          																	<td>5.2 MB</td>
          																	<td>Folder</td>
          																	<td>
          																		<p className="mb-0 text-title">Jan 6, 2025</p>
          																		<span>03:40:14 PM</span>
          																	</td>
          																	<td>
          																		<div className="avatar-list-stacked avatar-group-sm">
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-06.jpg" alt="img" />
          																			</span>
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-10.jpg" alt="img" />
          																			</span>
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          																			</span>
          																		</div>
          																	</td>
          																	<td>
          																		<div className="flex items-center">
          																			<div className="me-2 rating-select">
          																				<a href="javascript:void(0);"><i className="ti ti-star"></i></a>
          																			</div>
          																			<div className="dropdown">
          																				<a href="#"
          																					className="flex items-center justify-center"
          																					data-bs-toggle="dropdown" aria-expanded="false">
          																					<i className="text-sm ti ti-dots"></i>
          																				</a>
          																				<ul className="p-3 dropdown-menu dropdown-menu-right">
          																					<li>
          																						<a className="rounded-sm dropdown-item" href="#">
          																							<i className="me-2 ti ti-trash"></i>Permanent Delete
          																						</a>
          																					</li>
          																					<li>
          																						<a className="rounded-sm dropdown-item" href="#">
          																							<i className="me-2 ti ti-edit-circle"></i>Restore File
          																						</a>
          																					</li>
          																				</ul>
          																			</div>
          																		</div>
          																	</td>
          																</tr>
          																<tr>
          																	<td>
          																		<div className="flex items-center file-name-icon">
          																			<a href="#" className="bg-gray-100 avatar avatar-md" data-bs-toggle="offcanvas" data-bs-target="#preview" >
          																				<img src="/assets/img/icons/file-05.svg" className="img-fluid"
          																					alt="img" /></a>
          																			<div className="ms-2">
          																				<p className="mb-0 font-medium text-title"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#preview" >Cheat_codez</a></p>
          																			</div>
          																		</div>
          																	</td>
          																	<td>8 MB</td>
          																	<td>Xml</td>
          																	<td>
          																		<p className="mb-0 text-title">Oct 12, 2025</p>
          																		<span>05:00:14 PM</span>
          																	</td>
          																	<td>
          																		<div className="avatar-list-stacked avatar-group-sm">
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-04.jpg" alt="img" />
          																			</span>
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-28.jpg" alt="img" />
          																			</span>
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          																			</span>
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          																			</span>
          																		</div>
          																	</td>
          																	<td>
          																		<div className="flex items-center">
          																			<div className="me-2 rating-select">
          																				<a href="javascript:void(0);"><i className="ti ti-star"></i></a>
          																			</div>
          																			<div className="dropdown">
          																				<a href="#"
          																					className="flex items-center justify-center"
          																					data-bs-toggle="dropdown" aria-expanded="false">
          																					<i className="text-sm ti ti-dots"></i>
          																				</a>
          																				<ul className="p-3 dropdown-menu dropdown-menu-right">
          																					<li>
          																						<a className="rounded-sm dropdown-item" href="#">
          																							<i className="me-2 ti ti-trash"></i>Permanent Delete
          																						</a>
          																					</li>
          																					<li>
          																						<a className="rounded-sm dropdown-item" href="#">
          																							<i className="me-2 ti ti-edit-circle"></i>Restore File
          																						</a>
          																					</li>
          																				</ul>
          																			</div>
          																		</div>
          																	</td>
          																</tr>
          															</tbody>
          														</table>
          													</div>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="tab-pane" id="bottom-justified-tab2" role="tabpanel">
          									<div className="accordion accordions-items-seperate">
          										<div className="accordion-item">
          											<div className="accordion-header" id="headingOne2">
          												<div className="bg-white accordion-button" data-bs-toggle="collapse" data-bs-target="#primaryBorderOne2" aria-expanded="true" aria-controls="primaryBorderOne2" role="button">
          													<h5>Projects</h5>
          												</div>
          											</div>
          											<div id="primaryBorderOne2" className="border-t accordion-collapse collapse show" aria-labelledby="headingOne2">
          												<div className="pb-0 accordion-body">
          													<div className="row">
          														<div className="col-xxl-6 col-lg-12 col-md-6">
          															<div className="card">
          																<div className="card-body">
          																	<div className="pb-3 mb-3 flex items-center border-b">
          																		<a href="/project-details" className="flex-shrink-0 me-2">
          																			<img src="/assets/img/social/project-01.svg" alt="Img" />
          																		</a>
          																		<div>
          																			<h6 className="mb-1"><a href="/project-details">Hospital Administration</a></h6>
          																			<div className="flex items-center">
          																				<span>8 tasks</span>
          																				<span className="mx-1"><i className="text-primary ti ti-point-filled"></i></span>
          																				<span>15  Completed</span>
          																			</div>
          																		</div>
          																	</div>
          																	<div className="row">
          																		<div className="col-sm-4">
          																			<div className="mb-3">
          																				<span className="mb-1 block">Deadline</span>
          																				<p className="text-gray-900">31 July 2025</p>
          																			</div>
          																		</div>
          																		<div className="col-sm-4">
          																			<div className="mb-3">
          																				<span className="mb-1 block">Value</span>
          																				<p className="text-gray-900">$549987</p>
          																			</div>
          																		</div>
          																		<div className="col-sm-4">
          																			<div className="mb-3">
          																				<span className="mb-1 block">Project Lead</span>
          																				<h6 className="font-normal flex items-center">
          																					<img className="me-1 rounded-full avatar avatar-xs" src="/assets/img/profiles/avatar-01.jpg" alt="Img" />
          																					Leona
          																				</h6>
          																			</div>
          																		</div>
          																	</div>
          																	<div className="p-2 bg-gray-100">
          																		<div className="items-center row">
          																			<div className="col-6">
          																				<span className="font-medium flex items-center">
          																					<i className="me-2 text-primary ti ti-clock"></i>Total 565 Hrs
          																				</span>
          																			</div>
          																			<div className="col-6">
          																				<div>
          																					<div className="mb-1 flex items-center justify-between">
          																						<small className="text-gray-900">495 Hrs</small>
          																						<small className="text-gray-900">70 Hrs</small>
          																					</div>
          																					<div className="progress progress-xs">
          																						<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 75%"></div>
          																						<div className="bg-green-600 progress-bar" role="progressbar" style="width: 25%"></div>							
          																					</div>
          																				</div>
          																			</div>
          																		</div>
          																	</div>
          																</div>
          															</div>
          														</div>
          														<div className="col-xxl-6 col-lg-12 col-md-6">
          															<div className="card">
          																<div className="card-body">
          																	<div className="pb-3 mb-3 flex items-center border-b">
          																		<a href="/project-details" className="flex-shrink-0 me-2">
          																			<img src="/assets/img/social/project-02.svg" alt="Img" />
          																		</a>
          																		<div>
          																			<h6 className="mb-1"><a href="/project-details">Video Calling App</a></h6>
          																			<div className="flex items-center">
          																				<span>22 tasks</span>
          																				<span className="mx-1"><i className="text-primary ti ti-point-filled"></i></span>
          																				<span>15 Completed</span>
          																			</div>
          																		</div>
          																	</div>
          																	<div className="row">
          																		<div className="col-sm-4">
          																			<div className="mb-3">
          																				<span className="mb-1 block">Deadline</span>
          																				<p className="text-gray-900">16 Jan 2025</p>
          																			</div>
          																		</div>
          																		<div className="col-sm-4">
          																			<div className="mb-3">
          																				<span className="mb-1 block">Value</span>
          																				<p className="text-gray-900">$279987</p>
          																			</div>
          																		</div>
          																		<div className="col-sm-4">
          																			<div className="mb-3">
          																				<span className="mb-1 block">Project Lead</span>
          																				<h6 className="font-normal flex items-center">
          																					<img className="me-1 rounded-full avatar avatar-xs" src="/assets/img/profiles/avatar-02.jpg" alt="Img" />
          																					Mathis
          																				</h6>
          																			</div>
          																		</div>
          																	</div>
          																	<div className="p-2 bg-gray-100">
          																		<div className="items-center row">
          																			<div className="col-6">
          																				<span className="font-medium flex items-center">
          																					<i className="me-2 text-primary ti ti-clock"></i>Total 700 Hrs
          																				</span>
          																			</div>
          																			<div className="col-6">
          																				<div>
          																					<div className="mb-1 flex items-center justify-between">
          																						<small className="text-gray-900">605 Hrs</small>
          																						<small className="text-gray-900">95 Hrs</small>
          																					</div>
          																					<div className="progress progress-xs">
          																						<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 75%"></div>
          																						<div className="bg-green-600 progress-bar" role="progressbar" style="width: 25%"></div>							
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
          								</div>
          								<div className="tab-pane" id="bottom-justified-tab3" role="tabpanel">
          									<div className="accordion accordions-items-seperate">
          										<div className="accordion-item">
          											<div className="accordion-header" id="headingTwo2">
          												<div className="accordion-button collapsed" data-bs-toggle="collapse" role="button" data-bs-target="#primaryBorderTwo2" aria-expanded="true" aria-controls="primaryBorderTwo2">
          													<h5>Tasks</h5>
          												</div>
          											</div>
          											<div id="primaryBorderTwo2" className="border-t accordion-collapse collapse show" aria-labelledby="headingTwo2">
          												<div className="accordion-body">
          													<div className="list-group list-group-flush">
          														<div className="border rounded mb-2 p-2 list-group-item">
          															<div className="items-center row row-gap-3">
          																<div className="col-md-7">
          																	<div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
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
          														<div className="border rounded p-2 list-group-item">
          															<div className="items-center row row-gap-3">
          																<div className="col-md-7">
          																	<div className="flex-wrap flex items-center todo-inbox-check row-gap-3 todo-strike-content">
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
          													</div>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="tab-pane" id="bottom-justified-tab4" role="tabpanel">
          									<div className="accordion accordions-items-seperate">
          										<div className="accordion-item">
          											<div className="accordion-header" id="headingThree2">
          												<div className="accordion-button collapsed" data-bs-toggle="collapse" role="button" data-bs-target="#primaryBorderThree2" aria-expanded="true" aria-controls="primaryBorderThree2">
          													<h5>Invoices</h5>
          												</div>
          											</div>
          											<div id="primaryBorderThree2" className="border-t accordion-collapse collapse show" aria-labelledby="headingThree2">
          												<div className="accordion-body">
          													<div className="mb-3 items-center row g-3">
          														<div className="col-sm-8">
          															<h6>Total No of Invoice : 45</h6>
          														</div>
          														<div className="col-sm-4">
          															<div className="relative input-icon">
          																<span className="input-icon-addon">
          																	<i className="ti ti-search"></i>
          																</span>
          																<input type="text" className="form-control" placeholder="Search" />
          															</div>
          														</div>
          													</div>
          													<div className="mb-3 list-group list-group-flush">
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
          													<div className="text-center">
          														<a href="#" className="btn btn-primary btn-sm">Load More</a>
          													</div>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="tab-pane" id="bottom-justified-tab5" role="tabpanel">
          									<div className="accordion accordions-items-seperate">
          										<div className="accordion-item">
          											<div className="accordion-header" id="headingFour2">
          												<div className="accordion-button collapsed" data-bs-toggle="collapse" role="button" data-bs-target="#primaryBorderFour2" aria-expanded="true" aria-controls="primaryBorderFour2">
          													<h5>Notes</h5>
          												</div>
          											</div>
          											<div id="primaryBorderFour2" className="border-t accordion-collapse collapse show" aria-labelledby="headingFour2">
          												<div className="accordion-body">
          													<div className="mb-3 items-center row g-3">
          														<div className="col-sm-8">
          															<h6>Total No of Notes : 45</h6>
          														</div>
          														<div className="col-sm-4">
          															<div className="relative input-icon">
          																<span className="input-icon-addon">
          																	<i className="ti ti-search"></i>
          																</span>
          																<input type="text" className="form-control" placeholder="Search" />
          															</div>
          														</div>
          													</div>
          													<div className="row">
          														<div className="flex col-md-4 col-sm-6">
          															<div className="flex-1 card">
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
          																	<h6 className="mb-2 flex items-center"><i className="me-1 text-primary ti ti-point-filled"></i>Changes & design</h6>
          																	<p className="truncate line-clamb-3">An office management app project streamlines administrative tasks by integrating 
          																		tools for scheduling, communication, and 
          																		task management, enhancing overall productivity and efficiency.
          																	</p>
          																</div>
          															</div>
          														</div>
          														<div className="flex col-md-4 col-sm-6">
          															<div className="flex-1 card">
          																<div className="card-body">
          																	<div className="mb-2 flex items-center justify-between">
          																		<h6 className="font-medium text-gray-5">16 May 2025</h6>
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
          																	<h6 className="mb-2 flex items-center"><i className="me-1 text-green-600 ti ti-point-filled"></i>Phase 1  Completion</h6>
          																	<p className="truncate line-clamb-3">
          																		An office management app project streamlines administrative tasks by integrating tools for
          																		scheduling, communication, and task
          																		management, enhancing overall productivity and efficiency.
          																	</p>
          																</div>
          															</div>
          														</div>
          														<div className="flex col-md-4 col-sm-6">
          															<div className="flex-1 card">
          																<div className="card-body">
          																	<div className="mb-2 flex items-center justify-between">
          																		<h6 className="font-medium text-gray-5">17 May 2025</h6>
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
          																	<h6 className="mb-2 flex items-center"><i className="me-1 text-red-600 ti ti-point-filled"></i>Phase 2  Completion</h6>
          																	<p className="truncate line-clamb-3">
          																		An office management app project streamlines administrative tasks by integrating tools for
          																		scheduling, communication, and task
          																		management, enhancing overall productivity and efficiency.
          																	</p>
          																</div>
          															</div>
          														</div>
          														<div className="col-md-12">
          															<div className="text-center">
          																<a href="#" className="btn btn-primary btn-sm">Load More</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="tab-pane" id="bottom-justified-tab6" role="tabpanel">
          									<div className="accordion accordions-items-seperate">
          										<div className="accordion-item">
          											<div className="accordion-header" id="headingFive2">
          												<div className="accordion-button collapsed" data-bs-toggle="collapse" role="button" data-bs-target="#primaryBorderFive2" aria-expanded="true" aria-controls="primaryBorderFive2">
          													<h5>Documents</h5>
          												</div>
          											</div>
          											<div id="primaryBorderFive2" className="border-t accordion-collapse collapse show" aria-labelledby="headingFive2">
          												<div className="accordion-body">
          													<div className="mb-3 items-center row g-3">
          														<div className="col-sm-4">
          															<h6>Total No of Documents : 45</h6>
          														</div>
          														<div className="col-sm-8">
          															<div className="flex items-center">
          																<div className="me-2 dropdown">
          																	<a href="javascript:void(0);" className="dropdown-toggle btn btn-white" data-bs-toggle="dropdown" aria-expanded="false">
          																		Sort By : Docs Type
          																	</a>
          																	<ul className="p-3 dropdown-menu dropdown-menu-end">
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm dropdown-item">Docs</a>
          																		</li>
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm dropdown-item">Pdf</a>
          																		</li>
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm dropdown-item">Image</a>
          																		</li>
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm dropdown-item">Folder</a>
          																		</li>
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm dropdown-item">Xml</a>
          																		</li>
          																	</ul>
          																</div>
          																<div className="relative flex-1 input-icon">
          																	<span className="input-icon-addon">
          																		<i className="ti ti-search"></i>
          																	</span>
          																	<input type="text" className="form-control" placeholder="Search" />
          																</div>
          															</div>
          														</div>
          													</div>
          													<div className="border custom-datatable-filter table-responsive no-datatable-length">
          														<table className="table datatable">
          															<thead className="thead-light">
          																<tr>
          																	<th>Name</th>
          																	<th>Size</th>
          																	<th>Type</th>
          																	<th>Modified</th>
          																	<th>Share</th>
          																	<th></th>
          																</tr>
          															</thead>
          															<tbody>
          																<tr>
          																	<td>
          																		<div className="flex items-center file-name-icon">
          																			<a href="#" className="bg-gray-100 avatar avatar-md"  data-bs-toggle="offcanvas" data-bs-target="#preview" >
          																				<img src="/assets/img/icons/file-01.svg" className="img-fluid"
          																					alt="img" /></a>
          																			<div className="ms-2">
          																				<p className="mb-0 font-medium text-title"><a href="#"  data-bs-toggle="offcanvas" data-bs-target="#preview" >Secret</a></p>
          																			</div>
          																		</div>
          																	</td>
          																	<td>7.6 MB</td>
          																	<td>Doc</td>
          																	<td>
          																		<p className="mb-0 text-title">Mar 15, 2025</p>
          																		<span>05:00:14 PM</span>
          																	</td>
          																	<td>
          																		<div className="avatar-list-stacked avatar-group-sm">
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-27.jpg" alt="img" />
          																			</span>
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																			</span>
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-12.jpg" alt="img" />
          																			</span>
          																		</div>
          																	</td>
          																	<td>
          																		<div className="flex items-center">
          																			<div className="me-2 rating-select">
          																				<a href="javascript:void(0);"><i className="ti ti-star"></i></a>
          																			</div>
          																			<div className="dropdown">
          																				<a href="#"
          																					className="flex items-center justify-center"
          																					data-bs-toggle="dropdown" aria-expanded="false">
          																					<i className="text-sm ti ti-dots"></i>
          																				</a>
          																				<ul className="p-3 dropdown-menu dropdown-menu-right">
          																					<li>
          																						<a className="rounded-sm dropdown-item" href="#">
          																							<i className="me-2 ti ti-trash"></i>Permanent Delete
          																						</a>
          																					</li>
          																					<li>
          																						<a className="rounded-sm dropdown-item" href="#">
          																							<i className="me-2 ti ti-edit-circle"></i>Restore File
          																						</a>
          																					</li>
          																				</ul>
          																			</div>
          																		</div>
          																	</td>
          																</tr>
          																<tr>
          																	<td>
          																		<div className="flex items-center file-name-icon">
          																			<a href="#" className="bg-gray-100 avatar avatar-md"  data-bs-toggle="offcanvas" data-bs-target="#preview" >
          																				<img src="/assets/img/icons/file-02.svg" className="img-fluid"
          																					alt="img" /></a>
          																			<div className="ms-2">
          																				<p className="mb-0 font-medium text-title"><a href="#"  data-bs-toggle="offcanvas" data-bs-target="#preview" >Sophie Headrick</a></p>
          																			</div>
          																		</div>
          																	</td>
          																	<td>7.4 MB</td>
          																	<td>PDF</td>
          																	<td>
          																		<p className="mb-0 text-title">Jan 8, 2025</p>
          																		<span>08:20:13 PM</span>
          																	</td>
          																	<td>
          																		<div className="avatar-list-stacked avatar-group-sm">
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          																			</span>
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																			</span>
          																		</div>
          																	</td>
          																	<td>
          																		<div className="flex items-center">
          																			<div className="me-2 rating-select">
          																				<a href="javascript:void(0);"><i className="ti ti-star"></i></a>
          																			</div>
          																			<div className="dropdown">
          																				<a href="#"
          																					className="flex items-center justify-center"
          																					data-bs-toggle="dropdown" aria-expanded="false">
          																					<i className="text-sm ti ti-dots"></i>
          																				</a>
          																				<ul className="p-3 dropdown-menu dropdown-menu-right">
          																					<li>
          																						<a className="rounded-sm dropdown-item" href="#">
          																							<i className="me-2 ti ti-trash"></i>Permanent Delete
          																						</a>
          																					</li>
          																					<li>
          																						<a className="rounded-sm dropdown-item" href="#">
          																							<i className="me-2 ti ti-edit-circle"></i>Restore File
          																						</a>
          																					</li>
          																				</ul>
          																			</div>
          																		</div>
          																	</td>
          																</tr>
          																<tr>
          																	<td>
          																		<div className="flex items-center file-name-icon">
          																			<a href="#" className="bg-gray-100 avatar avatar-md" data-bs-toggle="offcanvas" data-bs-target="#preview" >
          																				<img src="/assets/img/icons/file-03.svg" className="img-fluid"
          																					alt="img" /></a>
          																			<div className="ms-2">
          																				<p className="mb-0 font-medium text-title"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#preview" >Gallery</a></p>
          																			</div>
          																		</div>
          																	</td>
          																	<td>6.1 MB</td>
          																	<td>Image</td>
          																	<td>
          																		<p className="mb-0 text-title">Aug 6, 2025</p>
          																		<span>04:10:12 PM</span>
          																	</td>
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
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-06.jpg" alt="img" />
          																			</span>
          																			<a className="bg-primary avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          																				+1
          																			</a>
          																		</div>
          																	</td>
          																	<td>
          																		<div className="flex items-center">
          																			<div className="me-2 rating-select">
          																				<a href="javascript:void(0);"><i className="ti ti-star"></i></a>
          																			</div>
          																			<div className="dropdown">
          																				<a href="#"
          																					className="flex items-center justify-center"
          																					data-bs-toggle="dropdown" aria-expanded="false">
          																					<i className="text-sm ti ti-dots"></i>
          																				</a>
          																				<ul className="p-3 dropdown-menu dropdown-menu-right">
          																					<li>
          																						<a className="rounded-sm dropdown-item" href="#">
          																							<i className="me-2 ti ti-trash"></i>Permanent Delete
          																						</a>
          																					</li>
          																					<li>
          																						<a className="rounded-sm dropdown-item" href="#">
          																							<i className="me-2 ti ti-edit-circle"></i>Restore File
          																						</a>
          																					</li>
          																				</ul>
          																			</div>
          																		</div>
          																	</td>
          																</tr>
          																<tr>
          																	<td>
          																		<div className="flex items-center file-name-icon">
          																			<a href="#" className="bg-gray-100 avatar avatar-md" data-bs-toggle="offcanvas" data-bs-target="#preview" >
          																				<img src="/assets/img/icons/file-04.svg" className="img-fluid"
          																					alt="img" /></a>
          																			<div className="ms-2">
          																				<p className="mb-0 font-medium text-title"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#preview" >Doris Crowley</a></p>
          																			</div>
          																		</div>
          																	</td>
          																	<td>5.2 MB</td>
          																	<td>Folder</td>
          																	<td>
          																		<p className="mb-0 text-title">Jan 6, 2025</p>
          																		<span>03:40:14 PM</span>
          																	</td>
          																	<td>
          																		<div className="avatar-list-stacked avatar-group-sm">
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-06.jpg" alt="img" />
          																			</span>
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-10.jpg" alt="img" />
          																			</span>
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          																			</span>
          																		</div>
          																	</td>
          																	<td>
          																		<div className="flex items-center">
          																			<div className="me-2 rating-select">
          																				<a href="javascript:void(0);"><i className="ti ti-star"></i></a>
          																			</div>
          																			<div className="dropdown">
          																				<a href="#"
          																					className="flex items-center justify-center"
          																					data-bs-toggle="dropdown" aria-expanded="false">
          																					<i className="text-sm ti ti-dots"></i>
          																				</a>
          																				<ul className="p-3 dropdown-menu dropdown-menu-right">
          																					<li>
          																						<a className="rounded-sm dropdown-item" href="#">
          																							<i className="me-2 ti ti-trash"></i>Permanent Delete
          																						</a>
          																					</li>
          																					<li>
          																						<a className="rounded-sm dropdown-item" href="#">
          																							<i className="me-2 ti ti-edit-circle"></i>Restore File
          																						</a>
          																					</li>
          																				</ul>
          																			</div>
          																		</div>
          																	</td>
          																</tr>
          																<tr>
          																	<td>
          																		<div className="flex items-center file-name-icon">
          																			<a href="#" className="bg-gray-100 avatar avatar-md" data-bs-toggle="offcanvas" data-bs-target="#preview" >
          																				<img src="/assets/img/icons/file-05.svg" className="img-fluid"
          																					alt="img" /></a>
          																			<div className="ms-2">
          																				<p className="mb-0 font-medium text-title"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#preview" >Cheat_codez</a></p>
          																			</div>
          																		</div>
          																	</td>
          																	<td>8 MB</td>
          																	<td>Xml</td>
          																	<td>
          																		<p className="mb-0 text-title">Oct 12, 2025</p>
          																		<span>05:00:14 PM</span>
          																	</td>
          																	<td>
          																		<div className="avatar-list-stacked avatar-group-sm">
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-04.jpg" alt="img" />
          																			</span>
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-28.jpg" alt="img" />
          																			</span>
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          																			</span>
          																			<span className="avatar avatar-rounded">
          																				<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          																			</span>
          																		</div>
          																	</td>
          																	<td>
          																		<div className="flex items-center">
          																			<div className="me-2 rating-select">
          																				<a href="javascript:void(0);"><i className="ti ti-star"></i></a>
          																			</div>
          																			<div className="dropdown">
          																				<a href="#"
          																					className="flex items-center justify-center"
          																					data-bs-toggle="dropdown" aria-expanded="false">
          																					<i className="text-sm ti ti-dots"></i>
          																				</a>
          																				<ul className="p-3 dropdown-menu dropdown-menu-right">
          																					<li>
          																						<a className="rounded-sm dropdown-item" href="#">
          																							<i className="me-2 ti ti-trash"></i>Permanent Delete
          																						</a>
          																					</li>
          																					<li>
          																						<a className="rounded-sm dropdown-item" href="#">
          																							<i className="me-2 ti ti-edit-circle"></i>Restore File
          																						</a>
          																					</li>
          																				</ul>
          																			</div>
          																		</div>
          																	</td>
          																</tr>
          															</tbody>
          														</table>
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
          				<p>Designed &amp; Developed By <a href="#" className="text-primary">Dreams</a></p>
          			</div>
          		</div>
          		
        </div>
      </div>
    </MainWrapper>
  );
}
