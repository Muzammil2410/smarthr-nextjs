import { MainWrapper } from "@/components/layout/main-wrapper";

export default function LeadsDetailsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          				<div className="mb-4 items-center row">
          					<div className="col-sm-6">
          						<div className="flex-wrap flex items-center row-gap-3">
          							<h6 className="me-2 font-medium inline-flex items-center"><a href="/leads">
          								<i className="me-2 ti ti-arrow-left"></i>Leads</a>
          								<span className="ms-2 inline-flex text-gray">/ John Smith</span>
          							</h6>
          							<div className="dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          									<i className="me-1 ti ti-git-branch"></i>
          									Marketing Pipeline
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Marketing Pipeline</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Deal Pipeline</a>
          									</li>
          								</ul>
          							</div>
          						</div>
          					</div>
          					<div className="col-sm-6">
          						<div className="flex justify-content-sm-end">
          							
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
          								<span className="border bg-white mb-2 text-gray-900 rounded-full flex avatar avatar-xl m-auto">
          									JS
          								</span>
          								<div className="text-center px-3 pb-3 border-b">
          									<h5 className="mb-1 flex items-center justify-center">John Smith
          										<span className="ms-2 bg-gray-100 avatar avatar-sm avatar-rounded"><i className="text-yellow-600 text-sm ti ti-star-filled"></i></span>
          									</h5>
          									<p className="mb-1 text-gray-900">1861 Bayonne Ave, Manchester, NJ, 08759</p>
          									<p className="mb-2 inline-flex items-center text-gray-900"><i className="me-1 ti ti-building"></i>BrightWave Innovations</p>
          									<div className="flex items-center justify-center">
          										<span className="me-2 badge badge-dark-transparent"><i className="me-1 ti ti-lock"></i>Private</span>
          										<span className="badge badge-success-transparent">Closed</span>
          									</div>
          								</div>
          								<div className="p-3 border-b">
          									<div className="mb-2 flex items-center justify-between">
          										<h6>Lead information</h6>
          										<a href="javascript:void(0);" className="btn btn-icon btn-sm" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="ti ti-edit"></i></a>
          									</div>
          									<div className="mb-2 flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-gender-male"></i>
          											Date Created
          										</span>
          										<p className="text-gray-900">10 Jan  2024, 11:45 pm  </p>
          									</div>
          									<div className="mb-2 flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-phone"></i>
          											Value
          										</span>
          										<p className="text-gray-900">$4,50,000</p>
          									</div>
          									<div className="mb-2 flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-gender-male"></i>
          											Due Date
          										</span>
          										<p className="text-gray-900">25 Jan 2024, 11:45 pm  </p>
          									</div>
          									<div className="mb-2 flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-phone"></i>
          											Follow Up
          										</span>
          										<p className="text-gray-900">25 Jan 2024</p>
          									</div>
          									<div className="flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-phone"></i>
          											Source
          										</span>
          										<p className="text-gray-900">Google</p>
          									</div>
          								</div>
          								<div className="p-3 border-b">
          									<div className="mb-2 flex items-center justify-between">
          										<h6>Owner</h6>
          										<a href="javascript:void(0);" className="btn btn-icon btn-sm"><i className="ti ti-edit"></i></a>
          									</div>
          									<div className="flex items-center">
          										<span className="me-2 avatar avatar-md avatar-rounded">
          											<img src="/assets/img/profiles/avatar-05.jpg" alt="Img" />
          										</span>
          										<h6>Vaughan Lewis</h6>
          									</div>
          								</div>
          								<div className="p-3 border-b">
          									<h5 className="mb-3">Tags</h5>
          									<div className="flex items-center">
          										<span className="me-3 badge badge-soft-success">Collab</span>
          										<span className="badge badge-soft-warning">Rated</span>
          									</div>
          								</div>
          								<div className="p-3 border-b">
          									<h5 className="mb-3">Projects</h5>
          									<div className="flex items-center">
          										<span className="me-3 badge badge-dark-transparent">Devops Design</span>
          										<span className="badge badge-dark-transparent">Material Design</span>
          									</div>
          								</div>
          								<div className="p-3 border-b">
          									<h5 className="mb-3">Priority</h5>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn-sm btn btn-white" data-bs-toggle="dropdown">
          											<span className="border me-1 rounded-full flex justify-center items-center border-purple bg-soft-danger">
          												<i className="text-red-600 ti ti-point-filled"></i>
          											</span>
          											High
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">High</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Medium</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Low</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="p-3 border-b">
          									<div className="mb-3 flex items-center justify-between">
          										<h5>Contacts</h5>
          										<a href="javascript:void(0);" className="text-primary inline-flex items-center" data-bs-toggle="modal" data-bs-target="#add_company">
          											<i className="me-1 ti ti-circle-plus"></i>Add New
          										</a>
          									</div>
          									<div className="flex items-center">
          										<span className="me-2 avatar avatar-md avatar-rounded">
          											<img src="/assets/img/profiles/avatar-01.jpg" alt="Img" />
          										</span>
          										<h6>Sharon Roy</h6>
          									</div>
          								</div>
          								<div className="p-3">
          									<div className="mb-2 flex items-center justify-between">
          										<h6>Other  information</h6>
          										<a href="javascript:void(0);" className="btn btn-icon btn-sm"><i className="ti ti-edit"></i></a>
          									</div>
          									<div className="mb-2 flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-calendar-check"></i>
          											Last Modified
          										</span>
          										<p className="text-gray-900">10 Jan  2024, 11:45 pm  </p>
          									</div>
          									<div className="mb-2 flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-user-check"></i>
          											Modified By
          										</span>
          										<p className="text-gray-900 flex items-center">
          											<span className="me-2 avatar avatar-sm avatar-rounded"><img src="/assets/img/profiles/avatar-19.jpg" alt="Img" /></span>
          											Darlee Roberston
          										</p>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-8">
          						<div >
          							<div className="bg-white rounded p-3 mb-3">
          								<h4 className="mb-3 font-semibold">Lead Pipeline Status</h4>
          								<div className="pipeline-list pipeline-list-two">
          									<ul>
          										<li><a href="javascript:void(0);" className="bg-purple">Not Contacted</a></li>
          										<li><a href="javascript:void(0);" className="bg-blue-600">Contacted</a></li>
          										<li><a href="javascript:void(0);" className="bg-yellow-600">Closed</a></li>
          										<li><a href="javascript:void(0);" className="bg-red-600">Lost</a></li>
          									</ul>
          								</div>
          								<ul className="flex-wrap nav nav-tabs nav-tabs-bottom nav-justified" role="tablist">
          									<li className="nav-item" role="presentation">
          										<a className="font-medium flex items-center justify-center nav-link active" href="#bottom-justified-tab1" data-bs-toggle="tab" aria-selected="false" role="tab">
          											<i className="me-1 ti ti-activity"></i>
          											Activities
          										</a>
          									</li>
          									<li className="nav-item" role="presentation">
          										<a className="font-medium flex items-center justify-center nav-link" href="#bottom-justified-tab2" data-bs-toggle="tab" aria-selected="false" role="tab">
          											<i className="me-1 ti ti-file-description"></i>
          											Notes
          										</a>
          									</li>
          									<li className="nav-item" role="presentation">
          										<a className="font-medium flex items-center justify-center nav-link" href="#bottom-justified-tab3" data-bs-toggle="tab" aria-selected="true" role="tab">
          											<i className="me-1 ti ti-phone-call"></i>
          											Calls
          										</a>
          									</li>
          									<li className="nav-item" role="presentation">
          										<a className="font-medium flex items-center justify-center nav-link" href="#bottom-justified-tab4" data-bs-toggle="tab" aria-selected="true" role="tab">
          											<i className="me-1 ti ti-files"></i>
          											Files
          										</a>
          									</li>
          									<li className="nav-item" role="presentation">
          										<a className="font-medium flex items-center justify-center nav-link" href="#bottom-justified-tab5" data-bs-toggle="tab" aria-selected="true" role="tab">
          											<i className="me-1 ti ti-mail-check"></i>
          											Email
          										</a>
          									</li>
          								</ul>
          								
          							</div>
          							<div className="tab-content">
          								<div className="tab-pane active show" id="bottom-justified-tab1" role="tabpanel">
          									<div className="border-0 card">
          										<div className="card-header">
          											<div className="flex items-center justify-between">
          												<h5>Activities</h5>
          												<div className="dropdown">
          													<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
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
          										<div className="card-body">
          											<span className="mb-3 inline-flex items-center badge badge-soft-purple">
          												<i className="me-1 ti ti-calendar"></i>
          												15 Feb 2024
          											</span>
          											<div className="border rounded p-3 mb-3">
          												<div className="flex items-start">
          													<span className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded bg-skyblue"><i className="text-xl ti ti-message-circle-2"></i></span>
          													<div>
          														<h6 className="mb-1 font-medium">You sent 1 Message to the contact.</h6>
          														<span>10:25 pm</span>
          													</div>
          												</div>
          											</div>
          											<div className="border rounded p-3 mb-3">
          												<div className="flex items-start">
          													<span className="flex-shrink-0 me-2 bg-green-600 avatar avatar-md avatar-rounded"><i className="text-xl ti ti-phone"></i></span>
          													<div>
          														<h6 className="mb-1 font-medium">Denwar responded to your appointment schedule question by call at 09:30pm.</h6>
          														<span>09:25 pm</span>
          													</div>
          												</div>
          											</div>
          											<div className="border rounded p-3 mb-3">
          												<div className="flex items-start">
          													<span className="flex-shrink-0 me-2 bg-yellow-600 avatar avatar-md avatar-rounded"><i className="text-xl ti ti-file-description"></i></span>
          													<div>
          														<h6 className="mb-1 font-medium">Notes added by Antony</h6>
          														<p className="mb-1">Please accept my apologies for the inconvenience caused. It would be much appreciated if it's possible to reschedule to 6:00 PM, or any other day that week.</p>
          														<span>10.00 pm</span>
          													</div>
          												</div>
          											</div>
          											<span className="mb-3 inline-flex items-center badge badge-soft-purple">
          												<i className="me-1 ti ti-calendar"></i>
          												15 Feb 2024
          											</span>
          											<div className="border rounded p-3 mb-3">
          												<div className="flex items-start">
          													<span className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded bg-purple"><i className="text-xl ti ti-user-circle"></i></span>
          													<div>
          														<h6 className="mb-1 font-medium flex items-center">
          															Meeting With
          															<span className="mx-1 avatar avatar-sm avatar-rounded"><img src="/assets/img/profiles/avatar-02.jpg" alt="Img" /></span>
          															Abraham
          														</h6>
          														<span>Schedueled  on 05:00 pm</span>
          													</div>
          												</div>
          											</div>
          											<div className="border rounded p-3 mb-3">
          												<div className="flex items-start">
          													<span className="flex-shrink-0 me-2 bg-green-600 avatar avatar-md avatar-rounded"><i className="text-xl ti ti-phone"></i></span>
          													<div>
          														<h6 className="mb-1 font-medium">Drain responded to your appointment schedule question.</h6>
          														<span>09:25 pm</span>
          													</div>
          												</div>
          											</div>
          											<span className="mb-3 inline-flex items-center badge badge-soft-purple">
          												<i className="me-1 ti ti-calendar"></i>
          												Upcoming Activity
          											</span>
          											<div className="border rounded p-3">
          												<div className="mb-2 flex items-start">
          													<span className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded bg-purple"><i className="text-xl ti ti-user-circle"></i></span>
          													<div>
          														<h6 className="mb-1 font-medium">
          															Product Meeting
          														</h6>
          														<p className="mb-1">A product team meeting is a gathering of the cross-functional product team — ideally including 
          															team members from product, engineering, marketing, and customer support.
          														</p>
          														<span>Schedueled  on 05:00 pm</span>
          													</div>
          												</div>
          												<div className="rounded p-3 bg-light-500">
          													<div className="row">
          														<div className="col-md-4 col-sm-6">
          															<div>
          																<h6 className="mb-2 text-xs font-medium">Reminder</h6>
          																<div className="dropdown">
          																	<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          																		<i className="me-1 clock-hour-3"></i>
          																		Reminder
          																	</a>
          																	<ul className="p-3 dropdown-menu dropdown-menu-end">
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm dropdown-item">Reminder</a>
          																		</li>
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm dropdown-item">1 Hr</a>
          																		</li>
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm dropdown-item">10 Hr</a>
          																		</li>
          																	</ul>
          																</div>
          															</div>
          														</div>
          														<div className="col-md-4 col-sm-6">
          															<div>
          																<h6 className="mb-2 text-xs font-medium">Task Priority</h6>
          																<div className="dropdown">
          																	<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn-sm btn btn-white" data-bs-toggle="dropdown">
          																		<span className="border me-1 rounded-full flex justify-center items-center border-purple bg-soft-danger">
          																			<i className="text-red-600 ti ti-point-filled"></i>
          																		</span>
          																		High
          																	</a>
          																	<ul className="p-3 dropdown-menu dropdown-menu-end">
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm dropdown-item">High</a>
          																		</li>
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm dropdown-item">Medium</a>
          																		</li>
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm dropdown-item">Low</a>
          																		</li>
          																	</ul>
          																</div>
          															</div>
          														</div>
          														<div className="col-md-4 col-sm-6">
          															<div>
          																<h6 className="mb-2 text-xs font-medium">Assigned to</h6>
          																<div className="dropdown">
          																	<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          																		<span className="me-1 avatar avatar-xs avatar-rounded">
          																			<img src="/assets/img/profiles/avatar-02.jpg" alt="Img" />
          																		</span>
          																		John
          																	</a>
          																	<ul className="p-3 dropdown-menu dropdown-menu-end">
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm flex items-center dropdown-item">
          																				<span className="me-1 avatar avatar-xs avatar-rounded">
          																					<img src="/assets/img/profiles/avatar-02.jpg" alt="Img" />
          																				</span>
          																				John
          																			</a>
          																		</li>
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm flex items-center dropdown-item">
          																				<span className="me-1 avatar avatar-xs avatar-rounded">
          																					<img src="/assets/img/profiles/avatar-01.jpg" alt="Img" />
          																				</span>
          																				Sophie
          																			</a>
          																		</li>
          																		<li>
          																			<a href="javascript:void(0);" className="rounded-sm flex items-center dropdown-item">
          																				<span className="me-1 avatar avatar-xs avatar-rounded">
          																					<img src="/assets/img/profiles/avatar-03.jpg" alt="Img" />
          																				</span>
          																				Estelle
          																			</a>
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
          								<div className="tab-pane" id="bottom-justified-tab2" role="tabpanel">
          									<div className="border-0 card">
          										<div className="card-header">
          											<div className="flex-wrap flex items-center justify-between row-gap-3">
          												<h5>Notes</h5>
          												<div className="flex items-center">
          													<div className="me-2 dropdown">
          														<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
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
          													<a href="javascript:void(0);" className="text-primary font-medium inline-flex items-center" data-bs-toggle="modal" data-bs-target="#add_notes">
          														<i className="me-1 ti ti-circle-plus"></i>
          														Add Note
          													</a>
          												</div>
          											</div>
          										</div>
          										<div className="card-body">
          											<div className="border rounded p-3 mb-3">
          												<div className="mb-3 flex items-center justify-between">
          													<div className="flex items-center">
          														<span className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          															<img src="/assets/img/profiles/avatar-02.jpg" alt="Img" />
          														</span>
          														<div>
          															<h6 className="mb-1 font-medium">Darlee Robertson</h6>
          															<span>15 Sep 2023, 12:10 pm</span>
          														</div>
          													</div>
          													<div className="flex items-center">
          														<a href="javascript:void(0);" className="btn btn-icon btn-sm"><i className="ti ti-edit"></i></a>
          														<a href="javascript:void(0);" className="btn btn-icon btn-sm"><i className="ti ti-trash"></i></a>
          													</div>
          												</div>
          												<div>
          													<h6 className="mb-2 font-medium">Notes added by Antony</h6>
          													<p className="mb-3">A project review evaluates the success of an initiative and identifies areas for improvement. 
          														It can also evaluate a current project to determine whether 
          														it's on the right track. Or, it can determine the success of a completed project. 
          													</p>
          													<div className="flex-wrap mb-3 flex items-center gap-3">
          														<div className="border rounded p-3 flex items-center justify-between hover-border">
          															<div className="me-4 flex items-center">
          																<span className="flex-shrink-0 me-2 bg-green-600 avatar avatar-lg avatar-rounded">
          																	<i className="ti ti-file-type-xls fs-24"></i>
          																</span>
          																<div>
          																	<h6 className="font-medium">Project Specs.xls</h6>
          																	<span>365 KB</span>
          																</div>
          															</div>
          															<a href="javascript:void(0);" className="text-base btn btn-icon btn-sm"><i className="ti ti-download"></i></a>
          														</div>
          														<div className="border rounded p-3 flex items-center justify-between hover-border">
          															<div className="me-4 flex items-center">
          																<span className="flex-shrink-0 me-2 bg-green-600 avatar avatar-lg avatar-rounded">
          																	<i className="ti ti-file-type-xls fs-24"></i>
          																</span>
          																<div>
          																	<h6 className="font-medium">090224.jpg</h6>
          																	<span>365 KB</span>
          																</div>
          															</div>
          															<a href="javascript:void(0);" className="text-base btn btn-icon btn-sm"><i className="ti ti-download"></i></a>
          														</div>
          													</div>
          													<div className="notes-editor">
          														<div className="note-edit-wrap">
          															<div className="mb-3">
          																<div className="summernote">Write a new comment, send your team notification by typing @ followed by their name</div>
          															</div>
          															<div className="mb-3 flex items-center justify-end">
          																<a href="javascript:void(0);" className="border me-3 btn btn-outline-light add-cancel">Cancel</a>
          																<a href="javascript:void(0);" className="btn btn-primary">Save</a>
          															</div>
          														</div>
          														<div>
          															<a href="javascript:void(0);" className="text-primary font-medium flex items-center justify-end add-comment">
          																<i className="me-1 ti ti-circle-plus"></i>
          																Add Comment
          															</a>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="border rounded p-3 mb-3">
          												<div className="mb-3 flex items-center justify-between">
          													<div className="flex items-center">
          														<span className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          															<img src="/assets/img/profiles/avatar-03.jpg" alt="Img" />
          														</span>
          														<div>
          															<h6 className="mb-1 font-medium">Sharon Roy</h6>
          															<span>18 Sep 2023, 09:52 am</span>
          														</div>
          													</div>
          													<div className="flex items-center">
          														<a href="javascript:void(0);" className="btn btn-icon btn-sm"><i className="ti ti-edit"></i></a>
          														<a href="javascript:void(0);" className="btn btn-icon btn-sm"><i className="ti ti-trash"></i></a>
          													</div>
          												</div>
          												<div>
          													<h6 className="mb-2 font-medium">Notes added by Antony</h6>
          													<p className="mb-3">
          														A project plan typically contains a list of the essential elements of a project, 
          														such as stakeholders, scope, timelines, estimated cost and communication methods. 
          														The project manager typically lists the information based on the assignment.
          													</p>
          													<div className="flex-wrap mb-3 flex items-center gap-3">
          														<div className="border rounded p-3 flex items-center justify-between hover-border">
          															<div className="me-4 flex items-center">
          																<span className="flex-shrink-0 me-2 avatar avatar-lg bg-purple avatar-rounded">
          																	<i className="ti ti-file-description fs-24"></i>
          																</span>
          																<div>
          																	<h6 className="font-medium">Andrewpass.txt</h6>
          																	<span>365 KB</span>
          																</div>
          															</div>
          															<a href="javascript:void(0);" className="text-base btn btn-icon btn-sm"><i className="ti ti-download"></i></a>
          														</div>
          													</div>
          													<div className="rounded p-3 mb-3 bg-light-500">
          														<p className="mb-2">The best way to get a project done faster is to start sooner. A goal without a 
          															timeline is just a dream.The goal you set must be challenging. At the same time, 
          															it should be realistic and attainable, not impossible to reach.
          														</p>
          														<p className="mb-2 text-gray-900">Commented by <span className="text-primary"> Aeron</span> on 15 Sep 2023, 11:15 pm</p>
          														<a href="javascript:void(0);" className="inline-flex items-center btn btn-dark"><i className="me-1 ti ti-arrow-back-up"></i>Reply</a>
          													</div>
          													<div className="notes-editor">
          														<div className="note-edit-wrap">
          															<div className="mb-3">
          																<div className="summernote">Write a new comment, send your team notification by typing @ followed by their name</div>
          															</div>
          															<div className="mb-3 flex items-center justify-end">
          																<a href="javascript:void(0);" className="border me-3 btn btn-outline-light add-cancel">Cancel</a>
          																<a href="javascript:void(0);" className="btn btn-primary">Save</a>
          															</div>
          														</div>
          														<div>
          															<a href="javascript:void(0);" className="text-primary font-medium flex items-center justify-end add-comment">
          																<i className="me-1 ti ti-circle-plus"></i>
          																Add Comment
          															</a>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="border rounded p-3 mb-3">
          												<div className="mb-3 flex items-center justify-between">
          													<div className="flex items-center">
          														<span className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          															<img src="/assets/img/profiles/avatar-04.jpg" alt="Img" />
          														</span>
          														<div>
          															<h6 className="mb-1 font-medium">Vaughan Lewis</h6>
          															<span>20 Sep 2023, 10:26 pm</span>
          														</div>
          													</div>
          													<div className="flex items-center">
          														<a href="javascript:void(0);" className="btn btn-icon btn-sm"><i className="ti ti-edit"></i></a>
          														<a href="javascript:void(0);" className="btn btn-icon btn-sm"><i className="ti ti-trash"></i></a>
          													</div>
          												</div>
          												<div>
          													<h6 className="mb-2 font-medium">Notes added by Antony</h6>
          													<p className="mb-3">
          														Projects play a crucial role in the success of organizations, and their importance cannot 
          														be overstated. Whether it's launching a new product, improving an existing
          													</p>
          													<div className="notes-editor">
          														<div className="note-edit-wrap">
          															<div className="mb-3">
          																<div className="summernote">Write a new comment, send your team notification by typing @ followed by their name</div>
          															</div>
          															<div className="mb-3 flex items-center justify-end">
          																<a href="javascript:void(0);" className="border me-3 btn btn-outline-light add-cancel">Cancel</a>
          																<a href="javascript:void(0);" className="btn btn-primary">Save</a>
          															</div>
          														</div>
          														<div>
          															<a href="javascript:void(0);" className="text-primary font-medium flex items-center justify-end add-comment">
          																<i className="me-1 ti ti-circle-plus"></i>
          																Add Comment
          															</a>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="tab-pane" id="bottom-justified-tab3" role="tabpanel">
          									<div className="border-0 card">
          										<div className="card-header">
          											<div className="flex-wrap flex items-center justify-between row-gap-3">
          												<h5>Calls</h5>
          												<a href="javascript:void(0);" className="text-primary font-medium inline-flex items-center" data-bs-toggle="modal" data-bs-target="#add_call">
          													<i className="me-1 ti ti-circle-plus"></i>
          													Add New
          												</a>
          											</div>
          										</div>
          										<div className="card-body">
          											<div className="border rounded p-3 mb-3">
          												<div className="flex-wrap mb-3 flex items-center justify-between row-gap-3">
          													<div className="flex items-center">
          														<span className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          															<img src="/assets/img/profiles/avatar-02.jpg" alt="Img" />
          														</span>
          														<div>
          															<p className="font-medium"><span className="text-gray-900">Darlee Robertson </span> logged a call on 23 Jul 2023, 10:00 pm</p>
          														</div>
          													</div>
          													<div className="flex items-center">
          														<div className="me-2 dropdown">
          															<a href="#" className="border-0 dropdown-toggle btn btn-sm bg-danger-transparent" data-bs-toggle="dropdown" aria-expanded="false">Busy<i className="ms-1 las la-angle-down"></i></a>
          															<div className="p-3 dropdown-menu dropdown-menu-end">
          																<a className="rounded-sm dropdown-item" href="javascript:void(0);">Busy</a>
          																<a className="rounded-sm dropdown-item" href="javascript:void(0);">No Answer</a>
          																<a className="rounded-sm dropdown-item" href="javascript:void(0);">Unavailable</a>
          																<a className="rounded-sm dropdown-item" href="javascript:void(0);">Wrong Number</a>
          																<a className="rounded-sm dropdown-item" href="javascript:void(0);">Left Voice Message</a>
          																<a className="rounded-sm dropdown-item" href="javascript:void(0);">Moving Forward</a>
          															</div>
          														</div>
          														<a href="javascript:void(0);" className="text-xl btn btn-icon btn-sm"><i className="ti ti-trash"></i></a>
          													</div>
          												</div>
          												<div>
          													<p>A project review evaluates the success of an initiative and identifies areas for 
          														improvement. It can also evaluate a current project 
          														to determine whether it's on the right track. Or, it can determine the success of a completed project
          													</p>
          												</div>
          											</div>
          											<div className="border rounded p-3 mb-3">
          												<div className="flex-wrap mb-3 flex items-center justify-between row-gap-3">
          													<div className="flex items-center">
          														<span className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          															<img src="/assets/img/profiles/avatar-03.jpg" alt="Img" />
          														</span>
          														<div>
          															<p className="font-medium"><span className="text-gray-900">Sharon Roy </span>  logged a call on 28 Jul 2023, 09:00 pm</p>
          														</div>
          													</div>
          													<div className="flex items-center">
          														<div className="me-2 dropdown">
          															<a href="#" className="border-0 dropdown-toggle btn btn-sm bg-transparent-purple" data-bs-toggle="dropdown" aria-expanded="false">No Answer<i className="ms-1 las la-angle-down"></i></a>
          															<div className="p-3 dropdown-menu dropdown-menu-end">
          																<a className="rounded-sm dropdown-item" href="javascript:void(0);">Busy</a>
          																<a className="rounded-sm dropdown-item" href="javascript:void(0);">No Answer</a>
          																<a className="rounded-sm dropdown-item" href="javascript:void(0);">Unavailable</a>
          																<a className="rounded-sm dropdown-item" href="javascript:void(0);">Wrong Number</a>
          																<a className="rounded-sm dropdown-item" href="javascript:void(0);">Left Voice Message</a>
          																<a className="rounded-sm dropdown-item" href="javascript:void(0);">Moving Forward</a>
          															</div>
          														</div>
          														<a href="javascript:void(0);" className="text-xl btn btn-icon btn-sm"><i className="ti ti-trash"></i></a>
          													</div>
          												</div>
          												<div>
          													<p>
          														A project plan typically contains a list of the essential elements of a project, 
          														such as stakeholders, scope, timelines, estimated cost and communication methods. 
          														The project manager typically lists the information based on the assignment.
          													</p>
          												</div>
          											</div>
          											<div className="border rounded p-3">
          												<div className="flex-wrap mb-3 flex items-center justify-between row-gap-3">
          													<div className="flex items-center">
          														<span className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          															<img src="/assets/img/profiles/avatar-04.jpg" alt="Img" />
          														</span>
          														<div>
          															<p className="font-medium"><span className="text-gray-900">Vaughan Lewis </span> logged a call on 30 Jul 2023, 08:00 pm</p>
          														</div>
          													</div>
          													<div className="flex items-center">
          														<div className="me-2 dropdown">
          															<a href="#" className="border-0 dropdown-toggle btn btn-sm bg-transparent-purple" data-bs-toggle="dropdown" aria-expanded="false">No Answer<i className="ms-1 las la-angle-down"></i></a>
          															<div className="p-3 dropdown-menu dropdown-menu-end">
          																<a className="rounded-sm dropdown-item" href="javascript:void(0);">Busy</a>
          																<a className="rounded-sm dropdown-item" href="javascript:void(0);">No Answer</a>
          																<a className="rounded-sm dropdown-item" href="javascript:void(0);">Unavailable</a>
          																<a className="rounded-sm dropdown-item" href="javascript:void(0);">Wrong Number</a>
          																<a className="rounded-sm dropdown-item" href="javascript:void(0);">Left Voice Message</a>
          																<a className="rounded-sm dropdown-item" href="javascript:void(0);">Moving Forward</a>
          															</div>
          														</div>
          														<a href="javascript:void(0);" className="text-xl btn btn-icon btn-sm"><i className="ti ti-trash"></i></a>
          													</div>
          												</div>
          												<div>
          													<p>
          														Projects play a crucial role in the success of organizations, and their importance cannot be 
          														overstated. Whether it's launching a new product, improving an existing
          													</p>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="tab-pane" id="bottom-justified-tab4" role="tabpanel">
          									<div className="border-0 card">
          										<div className="card-header">
          											<div className="flex-wrap flex items-center justify-between row-gap-3">
          												<h5>Files</h5>
          											</div>
          										</div>
          										<div className="card-body">
          											<div className="border rounded p-3 mb-3">
          												<div className="flex-wrap flex items-center justify-between row-gap-3">
          													<div>
          														<h6 className="mb-1 font-medium">Manage Documents</h6>
          														<p>Send customizable quotes, proposals and contracts to close deals faster.</p>
          													</div>
          													<div>
          														<a href="#" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#create_file">Create Document</a>
          													</div>
          												</div>
          											</div>
          											<div className="border rounded p-3 mb-3">
          												<div className="flex-wrap mb-2 flex items-center justify-between row-gap-3">
          													<div>
          														<h6 className="mb-1 font-medium">Collier-Turner Proposal</h6>
          														<p>Send customizable quotes, proposals and contracts to close deals faster.</p>
          													</div>
          													<div className="flex items-center">
          														<a href="javascript:void(0);" className="text-xl btn btn-icon btn-sm"><i className="ti ti-download"></i></a>
          														<a href="javascript:void(0);" className="text-xl btn btn-icon btn-sm"><i className="ti ti-edit"></i></a>
          														<a href="javascript:void(0);" className="text-xl btn btn-icon btn-sm"><i className="ti ti-trash"></i></a>
          													</div>
          												</div>
          												<div className="flex-wrap flex items-center justify-between row-gap-3">
          													<div className="flex items-center">
          														<span className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          															<img src="/assets/img/profiles/avatar-02.jpg" alt="Img" />
          														</span>
          														<div>
          															<span className="mb-1 inline-flex">Owner</span>
          															<h6 className="font-medium">Darlee Robertson</h6>
          														</div>
          													</div>
          													<div className="flex items-center">
          														<span className="me-2 badge bg-pink-transparent">Proposal</span>
          														<span className="badge badge-dark-transparent"><i className="ti ti-point-filled"></i>Proposal</span>
          													</div>
          												</div>
          											</div>
          											<div className="border rounded p-3 mb-3">
          												<div className="flex-wrap mb-2 flex items-center justify-between row-gap-3">
          													<div>
          														<h6 className="mb-1 font-medium">Collier-Turner Proposal</h6>
          														<p>Send customizable quotes, proposals and contracts to close deals faster.</p>
          													</div>
          													<div className="flex items-center">
          														<a href="javascript:void(0);" className="text-xl btn btn-icon btn-sm"><i className="ti ti-download"></i></a>
          														<a href="javascript:void(0);" className="text-xl btn btn-icon btn-sm"><i className="ti ti-edit"></i></a>
          														<a href="javascript:void(0);" className="text-xl btn btn-icon btn-sm"><i className="ti ti-trash"></i></a>
          													</div>
          												</div>
          												<div className="flex-wrap flex items-center justify-between row-gap-3">
          													<div className="flex items-center">
          														<span className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          															<img src="/assets/img/profiles/avatar-01.jpg" alt="Img" />
          														</span>
          														<div>
          															<span className="mb-1 inline-flex">Owner</span>
          															<h6 className="font-medium">Sharon Roy</h6>
          														</div>
          													</div>
          													<div className="flex items-center">
          														<span className="me-2 badge badge-soft-info">Quote</span>
          														<span className="badge badge-soft-success"><i className="ti ti-point-filled"></i>Sent</span>
          													</div>
          												</div>
          											</div>
          											<div className="border rounded p-3">
          												<div className="flex-wrap mb-2 flex items-center justify-between row-gap-3">
          													<div>
          														<h6 className="mb-1 font-medium">Collier-Turner Proposal</h6>
          														<p>Send customizable quotes, proposals and contracts to close deals faster.</p>
          													</div>
          													<div className="flex items-center">
          														<a href="javascript:void(0);" className="text-xl btn btn-icon btn-sm"><i className="ti ti-download"></i></a>
          														<a href="javascript:void(0);" className="text-xl btn btn-icon btn-sm"><i className="ti ti-edit"></i></a>
          														<a href="javascript:void(0);" className="text-xl btn btn-icon btn-sm"><i className="ti ti-trash"></i></a>
          													</div>
          												</div>
          												<div className="flex-wrap flex items-center justify-between row-gap-3">
          													<div className="flex items-center">
          														<span className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          															<img src="/assets/img/profiles/avatar-04.jpg" alt="Img" />
          														</span>
          														<div>
          															<span className="mb-1 inline-flex">Owner</span>
          															<h6 className="font-medium">Vaughan Lewis</h6>
          														</div>
          													</div>
          													<div className="flex items-center">
          														<span className="me-2 badge bg-pink-transparent">Proposal</span>
          														<span className="badge badge-dark-transparent"><i className="ti ti-point-filled"></i>Proposal</span>
          													</div>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="tab-pane" id="bottom-justified-tab5" role="tabpanel">
          									<div className="border-0 card">
          										<div className="card-header">
          											<div className="flex-wrap flex items-center justify-between row-gap-3">
          												<h5>Email</h5>
          											</div>
          										</div>
          										<div className="card-body">
          											<div className="border rounded p-3">
          												<div className="flex-wrap flex items-center justify-between row-gap-3">
          													<div>
          														<h6 className="mb-1 font-medium">Manage Emails</h6>
          														<p>You can send and reply to emails directly via this section.</p>
          													</div>
          													<div>
          														<a href="#" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#connect_account">Connect Account</a>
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
          
          			<div className="bg-white p-3 hidden sm:flex items-center justify-between border-t footer">
          				<p className="mb-0">2014 - 2025 &copy; SmartHR.</p>
          				<p>Designed &amp; Developed By <a href="javascript:void(0);" className="text-primary">Dreams</a></p>
          			</div>
        </div>
      </div>
    </MainWrapper>
  );
}
