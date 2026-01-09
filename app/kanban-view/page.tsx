import { MainWrapper } from "@/components/layout/main-wrapper";

export default function KanbanViewPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Kanban View</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Application
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Kanban View</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="dropdown">
          							<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          								<i className="me-2 ti ti-file-export"></i>
          								Export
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
          						<div className="ms-2 mb-0 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h4>Projects</h4>
          						<div className="flex-wrap flex items-center row-gap-3">
          							<div className="me-3 avatar-list-stacked avatar-group-sm">
          								<span className="avatar avatar-rounded">
          									<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          								</span>
          								<span className="avatar avatar-rounded">
          									<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          								</span>
          								<span className="avatar avatar-rounded">
          									<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          								</span>
          								<span className="bg-primary text-xs avatar avatar-rounded">
          									1+
          								</span>
          							</div>
          							<div className="me-3 flex items-center">
          								<p className="mb-0 me-3 pe-3 text-sm border-r">Total Task : <span className="text-gray-900"> 55 </span></p>
          								<p className="mb-0 me-3 pe-3 text-sm border-r">Pending : <span className="text-gray-900"> 15 </span></p>
          								<p className="mb-0 text-sm">Completed : <span className="text-gray-900"> 40 </span></p>
          							</div>
          							<div className="relative input-icon-start">
          								<span className="input-icon-addon">
          									<i className="ti ti-search"></i>
          								</span>
          								<input type="text" className="form-control" placeholder="Search Project" />
          							</div>
          						</div>
          					</div>
          					<div className="card-body">
          						<div className="row">
          							<div className="col-lg-4">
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
          							<div className="col-lg-8">
          								<div className="flex-wrap mb-3 flex items-center justify-content-lg-end row-gap-3">
          									<div className="me-2 dropdown">
          										<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          											Clients
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Clients</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Sophie</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Cameron</a>
          											</li>
          											<li>	
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Doris</a>
          											</li>
          										</ul>
          									</div>
          									<div className="me-2 relative input-icon w-120">
          										<span className="input-icon-addon">
          											<i className="ti ti-calendar text-gray-9"></i>
          										</span>
          										<input type="text" className="form-control datetimepicker" placeholder="Created Date" />
          									</div>
          									<div className="me-2 relative input-icon w-120">
          										<span className="input-icon-addon">
          											<i className="ti ti-calendar text-gray-9"></i>
          										</span>
          										<input type="text" className="form-control datetimepicker" placeholder="Due Date" />
          									</div>
          									<div className="me-2 dropdown">
          										<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          											Select Status
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Inprogress</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">On-hold</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Completed</a>
          											</li>
          										</ul>
          									</div>
          									<div className="border p-2 rounded flex items-center">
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
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last 7 Days</a>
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
          								<div className="overflow-auto pb-4 flex items-start project-status">
          									<div className="p-3 rounded me-3 w-full bg-transparent-secondary">
          										<div className="bg-white p-2 rounded mb-2">
          											<div className="flex items-center justify-between">
          												<div className="flex items-center">
          													<span className="p-1 me-2 flex rounded-full bg-soft-pink"><span className="p-1 rounded-full block bg-pink"></span></span>
          													<h5 className="me-2">New</h5>
          													<span className="bg-gray-100 badge rounded-pill">02</span>
          												</div>
          												<div className="dropdown">
          													<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          														<i className="ti ti-dots-vertical"></i>
          													</a>
          													<ul className="p-3 dropdown-menu dropdown-menu-end">
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          														</li>
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          														</li>
          													</ul>
          												</div>
          											</div>
          										</div>
          										<div className="kanban-drag-wrap">
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="bg-green-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Low</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-154</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="flex items-center justify-center badge bg-purple badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-155</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="pt-2">
          											<a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
          												<i className="me-2 ti ti-plus"></i>
          												New Project
          											</a>
          										</div>
          									</div>
          									<div className="p-3 rounded me-3 w-full bg-transparent-secondary">
          										<div className="bg-white p-2 rounded mb-2">
          											<div className="flex items-center justify-between">
          												<div className="flex items-center">
          													<span className="p-1 me-2 flex rounded-full bg-soft-skyblue"><span className="p-1 rounded-full block bg-skyblue"></span></span>
          													<h5 className="me-2">Inprogress</h5>
          													<span className="bg-gray-100 badge rounded-pill">13</span>
          												</div>
          												<div className="dropdown">
          													<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          														<i className="ti ti-dots-vertical"></i>
          													</a>
          													<ul className="p-3 dropdown-menu dropdown-menu-end">
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          														</li>
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          														</li>
          													</ul>
          												</div>
          											</div>
          										</div>
          										<div className="kanban-drag-wrap">
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="flex items-center justify-center badge bg-purple badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-156</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="bg-yellow-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Medium</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-157</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="flex items-center justify-center badge bg-purple badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-158</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="pt-2">
          											<a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
          												<i className="me-2 ti ti-plus"></i>
          												New Project
          											</a>
          										</div>
          									</div>
          									<div className="p-3 rounded me-3 w-full bg-transparent-secondary">
          										<div className="bg-white p-2 rounded mb-2">
          											<div className="flex items-center justify-between">
          												<div className="flex items-center">
          													<span className="p-1 me-2 flex rounded-full bg-soft-danger"><span className="p-1 bg-red-600 rounded-full block"></span></span>
          													<h5 className="me-2">On-hold</h5>
          													<span className="bg-gray-100 badge rounded-pill">04</span>
          												</div>
          												<div className="dropdown">
          													<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          														<i className="ti ti-dots-vertical"></i>
          													</a>
          													<ul className="p-3 dropdown-menu dropdown-menu-end">
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          														</li>
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          														</li>
          													</ul>
          												</div>
          											</div>
          										</div>
          										<div className="kanban-drag-wrap">
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="bg-green-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Low</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-159</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="bg-green-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Low</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-160</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="pt-2">
          											<a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
          												<i className="me-2 ti ti-plus"></i>
          												New Project
          											</a>
          										</div>
          									</div>
          									<div className="p-3 rounded w-full bg-transparent-secondary">
          										<div className="bg-white p-2 rounded mb-2">
          											<div className="flex items-center justify-between">
          												<div className="flex items-center">
          													<span className="p-1 me-2 flex rounded-full bg-soft-success"><span className="p-1 bg-green-600 rounded-full block"></span></span>
          													<h5 className="me-2">Completed</h5>
          													<span className="bg-gray-100 badge rounded-pill">10</span>
          												</div>
          												<div className="dropdown">
          													<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          														<i className="ti ti-dots-vertical"></i>
          													</a>
          													<ul className="p-3 dropdown-menu dropdown-menu-end">
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          														</li>
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          														</li>
          													</ul>
          												</div>
          											</div>
          										</div>
          										<div className="kanban-drag-wrap">
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="bg-yellow-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Medium</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-161</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="pt-2">
          											<a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
          												<i className="me-2 ti ti-plus"></i>
          												New Project
          											</a>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="tab-pane fade" id="pills-contact" role="tabpanel">
          								<div className="overflow-auto pb-4 flex items-start project-status">
          									<div className="p-3 rounded me-3 w-full bg-transparent-secondary">
          										<div className="bg-white p-2 rounded mb-2">
          											<div className="flex items-center justify-between">
          												<div className="flex items-center">
          													<span className="p-1 me-2 flex rounded-full bg-soft-pink"><span className="p-1 rounded-full block bg-pink"></span></span>
          													<h5 className="me-2">New</h5>
          													<span className="bg-gray-100 badge rounded-pill">02</span>
          												</div>
          												<div className="dropdown">
          													<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          														<i className="ti ti-dots-vertical"></i>
          													</a>
          													<ul className="p-3 dropdown-menu dropdown-menu-end">
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          														</li>
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          														</li>
          													</ul>
          												</div>
          											</div>
          										</div>
          										<div className="kanban-drag-wrap">
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="flex items-center justify-center badge bg-purple badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-154</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="flex items-center justify-center badge bg-purple badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-155</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="pt-2">
          											<a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
          												<i className="me-2 ti ti-plus"></i>
          												New Project
          											</a>
          										</div>
          									</div>
          									<div className="p-3 rounded me-3 w-full bg-transparent-secondary">
          										<div className="bg-white p-2 rounded mb-2">
          											<div className="flex items-center justify-between">
          												<div className="flex items-center">
          													<span className="p-1 me-2 flex rounded-full bg-soft-skyblue"><span className="p-1 rounded-full block bg-skyblue"></span></span>
          													<h5 className="me-2">Inprogress</h5>
          													<span className="bg-gray-100 badge rounded-pill">13</span>
          												</div>
          												<div className="dropdown">
          													<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          														<i className="ti ti-dots-vertical"></i>
          													</a>
          													<ul className="p-3 dropdown-menu dropdown-menu-end">
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          														</li>
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          														</li>
          													</ul>
          												</div>
          											</div>
          										</div>
          										<div className="kanban-drag-wrap">
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="flex items-center justify-center badge bg-purple badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-156</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="flex items-center justify-center badge bg-purple badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-157</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="pt-2">
          											<a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
          												<i className="me-2 ti ti-plus"></i>
          												New Project
          											</a>
          										</div>
          									</div>
          									<div className="p-3 rounded me-3 w-full bg-transparent-secondary">
          										<div className="bg-white p-2 rounded mb-2">
          											<div className="flex items-center justify-between">
          												<div className="flex items-center">
          													<span className="p-1 me-2 flex rounded-full bg-soft-danger"><span className="p-1 bg-red-600 rounded-full block"></span></span>
          													<h5 className="me-2">On-hold</h5>
          													<span className="bg-gray-100 badge rounded-pill">04</span>
          												</div>
          												<div className="dropdown">
          													<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          														<i className="ti ti-dots-vertical"></i>
          													</a>
          													<ul className="p-3 dropdown-menu dropdown-menu-end">
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          														</li>
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          														</li>
          													</ul>
          												</div>
          											</div>
          										</div>
          										<div className="kanban-drag-wrap">
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="flex items-center justify-center badge bg-purple badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-159</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="pt-2">
          											<a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
          												<i className="me-2 ti ti-plus"></i>
          												New Project
          											</a>
          										</div>
          									</div>
          									<div className="p-3 rounded w-full bg-transparent-secondary">
          										<div className="bg-white p-2 rounded mb-2">
          											<div className="flex items-center justify-between">
          												<div className="flex items-center">
          													<span className="p-1 me-2 flex rounded-full bg-soft-success"><span className="p-1 bg-green-600 rounded-full block"></span></span>
          													<h5 className="me-2">Completed</h5>
          													<span className="bg-gray-100 badge rounded-pill">10</span>
          												</div>
          												<div className="dropdown">
          													<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          														<i className="ti ti-dots-vertical"></i>
          													</a>
          													<ul className="p-3 dropdown-menu dropdown-menu-end">
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          														</li>
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          														</li>
          													</ul>
          												</div>
          											</div>
          										</div>
          										<div className="kanban-drag-wrap">
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="flex items-center justify-center badge bg-purple badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-161</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="pt-2">
          											<a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
          												<i className="me-2 ti ti-plus"></i>
          												New Project
          											</a>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="tab-pane fade" id="pills-medium" role="tabpanel">
          								<div className="overflow-auto pb-4 flex items-start project-status">
          									<div className="p-3 rounded me-3 w-full bg-transparent-secondary">
          										<div className="bg-white p-2 rounded mb-2">
          											<div className="flex items-center justify-between">
          												<div className="flex items-center">
          													<span className="p-1 me-2 flex rounded-full bg-soft-pink"><span className="p-1 rounded-full block bg-pink"></span></span>
          													<h5 className="me-2">New</h5>
          													<span className="bg-gray-100 badge rounded-pill">02</span>
          												</div>
          												<div className="dropdown">
          													<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          														<i className="ti ti-dots-vertical"></i>
          													</a>
          													<ul className="p-3 dropdown-menu dropdown-menu-end">
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          														</li>
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          														</li>
          													</ul>
          												</div>
          											</div>
          										</div>
          										<div className="kanban-drag-wrap">
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="bg-yellow-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Medium</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-154</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="bg-yellow-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Medium</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-155</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="pt-2">
          											<a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
          												<i className="me-2 ti ti-plus"></i>
          												New Project
          											</a>
          										</div>
          									</div>
          									<div className="p-3 rounded me-3 w-full bg-transparent-secondary">
          										<div className="bg-white p-2 rounded mb-2">
          											<div className="flex items-center justify-between">
          												<div className="flex items-center">
          													<span className="p-1 me-2 flex rounded-full bg-soft-skyblue"><span className="p-1 rounded-full block bg-skyblue"></span></span>
          													<h5 className="me-2">Inprogress</h5>
          													<span className="bg-gray-100 badge rounded-pill">13</span>
          												</div>
          												<div className="dropdown">
          													<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          														<i className="ti ti-dots-vertical"></i>
          													</a>
          													<ul className="p-3 dropdown-menu dropdown-menu-end">
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          														</li>
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          														</li>
          													</ul>
          												</div>
          											</div>
          										</div>
          										<div className="kanban-drag-wrap">
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="bg-yellow-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Medium</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-156</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="bg-yellow-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Medium</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-157</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="pt-2">
          											<a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
          												<i className="me-2 ti ti-plus"></i>
          												New Project
          											</a>
          										</div>
          									</div>
          									<div className="p-3 rounded me-3 w-full bg-transparent-secondary">
          										<div className="bg-white p-2 rounded mb-2">
          											<div className="flex items-center justify-between">
          												<div className="flex items-center">
          													<span className="p-1 me-2 flex rounded-full bg-soft-danger"><span className="p-1 bg-red-600 rounded-full block"></span></span>
          													<h5 className="me-2">On-hold</h5>
          													<span className="bg-gray-100 badge rounded-pill">04</span>
          												</div>
          												<div className="dropdown">
          													<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          														<i className="ti ti-dots-vertical"></i>
          													</a>
          													<ul className="p-3 dropdown-menu dropdown-menu-end">
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          														</li>
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          														</li>
          													</ul>
          												</div>
          											</div>
          										</div>
          										<div className="kanban-drag-wrap">
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="bg-yellow-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Medium</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-159</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="pt-2">
          											<a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
          												<i className="me-2 ti ti-plus"></i>
          												New Project
          											</a>
          										</div>
          									</div>
          									<div className="p-3 rounded w-full bg-transparent-secondary">
          										<div className="bg-white p-2 rounded mb-2">
          											<div className="flex items-center justify-between">
          												<div className="flex items-center">
          													<span className="p-1 me-2 flex rounded-full bg-soft-success"><span className="p-1 bg-green-600 rounded-full block"></span></span>
          													<h5 className="me-2">Completed</h5>
          													<span className="bg-gray-100 badge rounded-pill">10</span>
          												</div>
          												<div className="dropdown">
          													<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          														<i className="ti ti-dots-vertical"></i>
          													</a>
          													<ul className="p-3 dropdown-menu dropdown-menu-end">
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          														</li>
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          														</li>
          													</ul>
          												</div>
          											</div>
          										</div>
          										<div className="kanban-drag-wrap">
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="bg-yellow-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Medium</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-161</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="pt-2">
          											<a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
          												<i className="me-2 ti ti-plus"></i>
          												New Project
          											</a>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="tab-pane fade" id="pills-low" role="tabpanel">
          								<div className="overflow-auto pb-4 flex items-start project-status">
          									<div className="p-3 rounded me-3 w-full bg-transparent-secondary">
          										<div className="bg-white p-2 rounded mb-2">
          											<div className="flex items-center justify-between">
          												<div className="flex items-center">
          													<span className="p-1 me-2 flex rounded-full bg-soft-pink"><span className="p-1 rounded-full block bg-pink"></span></span>
          													<h5 className="me-2">New</h5>
          													<span className="bg-gray-100 badge rounded-pill">02</span>
          												</div>
          												<div className="dropdown">
          													<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          														<i className="ti ti-dots-vertical"></i>
          													</a>
          													<ul className="p-3 dropdown-menu dropdown-menu-end">
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          														</li>
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          														</li>
          													</ul>
          												</div>
          											</div>
          										</div>
          										<div className="kanban-drag-wrap">
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="bg-green-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Low</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-154</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="bg-green-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Low</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-155</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="pt-2">
          											<a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
          												<i className="me-2 ti ti-plus"></i>
          												New Project
          											</a>
          										</div>
          									</div>
          									<div className="p-3 rounded me-3 w-full bg-transparent-secondary">
          										<div className="bg-white p-2 rounded mb-2">
          											<div className="flex items-center justify-between">
          												<div className="flex items-center">
          													<span className="p-1 me-2 flex rounded-full bg-soft-skyblue"><span className="p-1 rounded-full block bg-skyblue"></span></span>
          													<h5 className="me-2">Inprogress</h5>
          													<span className="bg-gray-100 badge rounded-pill">13</span>
          												</div>
          												<div className="dropdown">
          													<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          														<i className="ti ti-dots-vertical"></i>
          													</a>
          													<ul className="p-3 dropdown-menu dropdown-menu-end">
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          														</li>
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          														</li>
          													</ul>
          												</div>
          											</div>
          										</div>
          										<div className="kanban-drag-wrap">
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="bg-green-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Low</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-156</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="bg-green-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Low</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-157</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="pt-2">
          											<a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
          												<i className="me-2 ti ti-plus"></i>
          												New Project
          											</a>
          										</div>
          									</div>
          									<div className="p-3 rounded me-3 w-full bg-transparent-secondary">
          										<div className="bg-white p-2 rounded mb-2">
          											<div className="flex items-center justify-between">
          												<div className="flex items-center">
          													<span className="p-1 me-2 flex rounded-full bg-soft-danger"><span className="p-1 bg-red-600 rounded-full block"></span></span>
          													<h5 className="me-2">On-hold</h5>
          													<span className="bg-gray-100 badge rounded-pill">04</span>
          												</div>
          												<div className="dropdown">
          													<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          														<i className="ti ti-dots-vertical"></i>
          													</a>
          													<ul className="p-3 dropdown-menu dropdown-menu-end">
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          														</li>
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          														</li>
          													</ul>
          												</div>
          											</div>
          										</div>
          										<div className="kanban-drag-wrap">
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="bg-green-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Low</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-159</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="pt-2">
          											<a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
          												<i className="me-2 ti ti-plus"></i>
          												New Project
          											</a>
          										</div>
          									</div>
          									<div className="p-3 rounded w-full bg-transparent-secondary">
          										<div className="bg-white p-2 rounded mb-2">
          											<div className="flex items-center justify-between">
          												<div className="flex items-center">
          													<span className="p-1 me-2 flex rounded-full bg-soft-success"><span className="p-1 bg-green-600 rounded-full block"></span></span>
          													<h5 className="me-2">Completed</h5>
          													<span className="bg-gray-100 badge rounded-pill">10</span>
          												</div>
          												<div className="dropdown">
          													<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          														<i className="ti ti-dots-vertical"></i>
          													</a>
          													<ul className="p-3 dropdown-menu dropdown-menu-end">
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          														</li>
          														<li>
          															<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          														</li>
          													</ul>
          												</div>
          											</div>
          										</div>
          										<div className="kanban-drag-wrap">
          											<div>
          												<div className="mb-2 card kanban-card">
          													<div className="card-body">
          														<div className="mb-3 flex items-center justify-between">
          															<div className="flex items-center">
          																<span className="me-2 badge bg-outline-dark">Web Layout</span>
          																<span className="bg-green-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Low</span>
          															</div>
          															<div className="dropdown">
          																<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          																	<i className="ti ti-dots-vertical"></i>
          																</a>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          																	</li>
          																	<li>
          																		<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
          																	</li>
          																</ul>
          															</div>
          														</div>
          														<div className="mb-2 flex items-center">
          															<span className="me-2 bg-yellow-600 rounded-full avatar avatar-xs">
          																<img src="/assets/img/icons/kanban-arrow.svg" className="w-auto h-auto" alt="Img" />
          															</span>
          															<h6 className="flex items-center">Project Title <span className="ms-2 text-xs text-gray">PRJ-161</span></h6>
          														</div>
          														<div className="mb-3 pb-3 flex items-center border-b">
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Budget</span>
          																<p className="text-xs text-gray-900">$24,000</p>
          															</div>
          															<div className="me-3 pe-3 border-r">
          																<span className="mb-1 font-medium text-xs block">Tasks</span>
          																<p className="text-xs text-gray-900">12/15</p>
          															</div>
          															<div className="">
          																<span className="mb-1 font-medium text-xs block">Due on</span>
          																<p className="text-xs text-gray-900">15 Apr 2024</p>
          															</div>
          														</div>
          														<div className="flex items-center justify-between">
          															<div className="me-3 avatar-list-stacked avatar-group-sm">
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
          																<span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
          																<a href="#" className="text-white bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</a>
          															</div>
          															<div className="flex items-center">
          																<a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
          																<a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="pt-2">
          											<a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
          												<i className="me-2 ti ti-plus"></i>
          												New Project
          											</a>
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
          				<p>Designed &amp; Developed By <a href="#" className="text-primary">Dreams</a></p>
          			</div>
        </div>
      </div>
    </MainWrapper>
  );
}
