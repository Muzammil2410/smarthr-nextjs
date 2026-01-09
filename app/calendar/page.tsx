import { MainWrapper } from "@/components/layout/main-wrapper";

export default function CalendarPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Calendar</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Application
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Calendar</li>
          							</ol>
          						</nav>
          						
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="relative input-icon-end">
          								<input type="text" className="form-control date-range bookingrange" placeholder="dd/mm/yyyy - dd/mm/yyyy" />
          								<span className="input-icon-addon">
          									<i className="ti ti-chevron-down"></i>
          								</span>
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_event" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Create</a>
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          
          				<div className="row">
          
          					
          					<div className="col-xxl-3 col-xl-4">
          						<div className="card">
          							<div className="p-3 card-body">
          								<div className="pb-2 mb-4 border-b">
          									<div className="datepic"></div> 
          								</div>
          
          								
          								<div className="pb-4 mb-4 border-b">
          									<div className="mb-2 flex items-center justify-between">
          										<h5>Event </h5>
          										<a href="#" className="link-primary" data-bs-toggle="modal" data-bs-target="#add_event"><i className="text-base ti ti-square-rounded-plus-filled"></i></a>
          									</div>
          									<p className="mb-2 text-xs">Drag and drop your event or click in the calendar</p>
          									<div id='external-events'>
          										<div className="mb-1 fc-event bg-transparent-success" data-event='{ "title": "Team Events" }' data-event-classname="bg-transparent-success">
          											<i className="me-2 text-green-600 ti ti-square-rounded"></i>Team Events
          										</div>
          										<div className="mb-1 fc-event bg-transparent-warning" data-event='{ "title": "Team Events" }' data-event-classname="bg-transparent-warning">
          											<i className="me-2 text-yellow-600 ti ti-square-rounded"></i>Work
          										</div>
          										<div className="mb-1 fc-event bg-transparent-danger" data-event='{ "title": "External" }' data-event-classname="bg-transparent-danger">
          											<i className="me-2 text-red-600 ti ti-square-rounded"></i>External
          										</div>
          										<div className="mb-1 fc-event bg-transparent-skyblue" data-event='{ "title": "Projects" }' data-event-classname="bg-transparent-skyblue">
          											<i className="me-2 ti ti-square-rounded text-skyblue"></i>Projects
          										</div>
          										<div className="mb-1 fc-event bg-transparent-purple" data-event='{ "title": "Applications" }' data-event-classname="bg-transparent-purple">
          											<i className="me-2 ti ti-square-rounded text-purple"></i>Applications
          										</div>
          										<div className="mb-0 fc-event bg-transparent-info" data-event='{ "title": "Desgin" }' data-event-classname="bg-transparent-info">
          											<i className="me-2 text-blue-600 ti ti-square-rounded"></i>Desgin
          										</div>
          									</div>
          								</div>
          								
          
          								
          								<div className="pb-2 mb-4 border-b">
          									<h5 className="mb-2">Upcoming Event<span className="ms-2 badge badge-success rounded-pill">15</span></h5>
          									<div className="mb-3 border-l border-purple border-3">
          										<div className="ps-3">
          											<h6 className="mb-1 font-medium">Meeting with Team Dev</h6>
          											<p className="text-xs"><i className="me-2 text-blue-600 ti ti-calendar-check"></i>15 Mar 2025</p>
          										</div>
          									</div>
          									<div className="mb-3 border-l border-pink border-3">
          										<div className="ps-3">
          											<h6 className="mb-1 font-medium">Design System With Client</h6>
          											<p className="text-xs"><i className="me-2 text-blue-600 ti ti-calendar-check"></i>24 Mar 2025</p>
          										</div>
          									</div>
          									<div className="mb-3 border-l border-success border-3">
          										<div className="ps-3">
          											<h6 className="mb-1 font-medium">UI/UX Team Call</h6>
          											<p className="text-xs"><i className="me-2 text-blue-600 ti ti-calendar-check"></i>28 Mar 2025</p>
          										</div>
          									</div>
          								</div>
          								
          
          								
          								<div className="rounded text-center p-4 bg-gray-900 relative">
          									<span className="bg-white mb-2 rounded-full avatar avatar-lg">
          										<i className="text-gray-900 ti ti-alert-triangle"></i>
          									</span>
          									<h6 className="text-white mb-3">Enjoy Unlimited Access on a small price monthly.</h6>
          									<a href="#" className="btn btn-white">Upgrade Now <i className="ti ti-arrow-right"></i></a>
          									<div className="box-bg">
          										<span className="bg-right"><img src="/assets/img/bg/email-bg-01.png" alt="Img" /></span>
          										<span className="bg-left"><img src="/assets/img/bg/email-bg-02.png" alt="Img" /></span>
          									</div>
          								</div>
          								
          
          							</div>
          						</div>					
          
          					</div>
          					
          
          					<div className="col-xxl-9 col-xl-8 theiaStickySidebar">	
          						<div className="border-0 card">
          							<div className="card-body">			
          								<div id="calendar"></div>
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
