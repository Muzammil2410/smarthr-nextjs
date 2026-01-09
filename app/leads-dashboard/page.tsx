import { MainWrapper } from "@/components/layout/main-wrapper";

export default function LeadsDashboardPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Leads Dashboard</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Dashboard
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Leads Dashboard</li>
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
          						<div className="mb-2 relative input-icon">
          							<span className="input-icon-addon">
          								<i className="ti ti-calendar text-gray-9"></i>
          							</span>
          							<input type="text" className="form-control date-range bookingrange" placeholder="dd/mm/yyyy - dd/mm/yyyy" />
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          				<div className="row">
          					<div className="col-xl-3 col-md-6">
          						<div className="relative card">
          							<div className="card-body">
          								<div className="mb-3 flex items-center">
          									<div className="flex-shrink-0 bg-primary avatar avatar-md br-10 icon-rotate">
          										<span className="flex items-center"><i className="text-white text-base ti ti-delta"></i></span>
          									</div>
          									<div className="ms-3">
          										<p className="mb-1 font-medium truncate">Total No of Leads</p>
          										<h5>6000</h5>
          									</div>
          								</div>
          								<div className="mb-2 progress progress-xs">
          									<div className="bg-primary progress-bar" role="progressbar" style="width: 40%"></div>
          								</div>
          								<p className="mb-0 font-medium text-sm"><span className="text-red-600 text-xs"><i className="me-1 ti ti-arrow-wave-right-up"></i>-4.01% </span> from last week</p>
          								<span className="absolute top-0 end-0"><img src="/assets/img/bg/card-bg-04.png" alt="Img" /></span>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-md-6">
          						<div className="relative card">
          							<div className="card-body">
          								<div className="mb-3 flex items-center">
          									<div className="flex-shrink-0 bg-secondary avatar avatar-md br-10 icon-rotate">
          										<span className="flex items-center"><i className="text-white text-base ti ti-currency"></i></span>
          									</div>
          									<div className="ms-3">
          										<p className="mb-1 font-medium truncate">No of New Leads</p>
          										<h5>120</h5>
          									</div>
          								</div>
          								<div className="mb-2 progress progress-xs">
          									<div className="bg-secondary progress-bar" role="progressbar" style="width: 40%"></div>
          								</div>
          								<p className="mb-0 font-medium text-sm"><span className="text-green-600 text-xs"><i className="me-1 ti ti-arrow-wave-right-up"></i>+20.01% </span> from last week</p>
          								<span className="absolute top-0 end-0"><img src="/assets/img/bg/card-bg-04.png" alt="Img" /></span>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-md-6">
          						<div className="relative card">
          							<div className="card-body">
          								<div className="mb-3 flex items-center">
          									<div className="flex-shrink-0 bg-red-600 avatar avatar-md br-10 icon-rotate">
          										<span className="flex items-center"><i className="text-white text-base ti ti-stairs-up"></i></span>
          									</div>
          									<div className="ms-3">
          										<p className="mb-1 font-medium truncate">No of Lost Leads</p>
          										<h5>30</h5>
          									</div>
          								</div>
          								<div className="mb-2 progress progress-xs">
          									<div className="progress-bar bg-pink" role="progressbar" style="width: 40%"></div>
          								</div>
          								<p className="mb-0 font-medium text-sm"><span className="text-green-600 text-xs"><i className="me-1 ti ti-arrow-wave-right-up"></i>+55% </span> from last week</p>
          								<span className="absolute top-0 end-0"><img src="/assets/img/bg/card-bg-04.png" alt="Img" /></span>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-md-6">
          						<div className="relative card">
          							<div className="card-body">
          								<div className="mb-3 flex items-center">
          									<div className="flex-shrink-0 avatar avatar-md br-10 icon-rotate bg-purple">
          										<span className="flex items-center"><i className="text-white text-base ti ti-users-group"></i></span>
          									</div>
          									<div className="ms-3">
          										<p className="mb-1 font-medium truncate">No of  Total Customers</p>
          										<h5>9895</h5>
          									</div>
          								</div>
          								<div className="mb-2 progress progress-xs">
          									<div className="progress-bar bg-purple" role="progressbar" style="width: 40%"></div>
          								</div>
          								<p className="mb-0 font-medium text-sm"><span className="text-green-600 text-xs"><i className="me-1 ti ti-arrow-wave-right-up"></i>+55% </span> from last week</p>
          								<span className="absolute top-0 end-0"><img src="/assets/img/bg/card-bg-04.png" alt="Img" /></span>
          							</div>
          						</div>
          					</div>
          				</div>
          				<div className="row">
          					<div className="flex col-xl-8">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h5>Pipeline Stages</h5>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="border inline-flex items-center btn btn-white btn-sm" data-bs-toggle="dropdown">
          											<i className="me-1 ti ti-calendar"></i>2023 - 2024
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">2023 - 2024</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">2022 - 2023</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">2021 - 2023</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="pb-0 card-body">
          								<div className="mb-3 justify-center row g-2">
          									<div className="col-md col-sm-4 col-6">
          										<div className="border rounded p-2">
          											<p className="mb-1"><i className="text-primary ti ti-point-filled"></i>Contacted</p>
          											<h6>50000</h6>
          										</div>
          									</div>
          									<div className="col-md col-sm-4 col-6">
          										<div className="border rounded p-2">
          											<p className="mb-1"><i className="text-primary ti ti-point-filled"></i>Oppurtunity</p>
          											<h6>25985</h6>
          										</div>
          									</div>
          									<div className="col-md col-sm-4 col-6">
          										<div className="border rounded p-2">
          											<p className="mb-1"><i className="text-primary ti ti-point-filled"></i>Not Contacted</p>
          											<h6>12566</h6>
          										</div>
          									</div>
          									<div className="col-md col-sm-4 col-6">
          										<div className="border rounded p-2">
          											<p className="mb-1"><i className="text-primary ti ti-point-filled"></i>Closed</p>
          											<h6>8965</h6>
          										</div>
          									</div>
          									<div className="col-md col-sm-4 col-6">
          										<div className="border rounded p-2">
          											<p className="mb-1"><i className="text-primary ti ti-point-filled"></i>Lost</p>
          											<h6>2452</h6>
          										</div>
          									</div>
          								</div>
          								<div id="revenue-income"></div>
          							</div>
          						</div>
          					</div>
          					<div className="flex col-xl-4">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h5>New Leads</h5>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="border inline-flex items-center btn btn-white btn-sm" data-bs-toggle="dropdown">
          											<i className="me-1 ti ti-calendar"></i>This Week
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Week</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Month</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Year</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="pb-0 card-body">
          								<div id="heat_chart"></div>
          							</div>
          						</div>
          					</div>
          				</div>
          				<div className="row">
          					<div className="flex col-xl-4">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h5>Lost Leads By Reason</h5>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="border-0 inline-flex items-center btn btn-white dropdown-toggle btn-sm" data-bs-toggle="dropdown" aria-expanded="false">
          											Sales Pipeline
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Month</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Week</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last Week</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="py-0 card-body">
          								<div>
          									<div id="leads_stage"></div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="flex col-xl-4">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h5>Leads By Companies</h5>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="border inline-flex items-center btn btn-white btn-sm" data-bs-toggle="dropdown">
          											<i className="me-1 ti ti-calendar"></i>This Week
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Month</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Week</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last Week</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="card-body">
          								<div>
          									<div className="border rounded p-2 mb-2 border-dashed bg-transparent-light">
          										<div className="flex items-center justify-between">
          											<div className="flex items-center">
          												<a href="javascript:void(0);" className="flex-shrink-0 me-2 rounded-full avatar avatar-md bg-gray-100">
          													<img src="/assets/img/company/company-24.svg" className="w-auto h-auto" alt="Img" />
          												</a>
          												<div>
          													<h6 className="mb-1 font-medium">Pitch</h6>
          													<p className="truncate">Value : $45,985</p>
          												</div>
          											</div>
          											<span className="inline-flex items-center badge badge-purple">
          												<i className="me-1 ti ti-point-filled"></i> Not Contacted
          											</span>
          										</div>
          									</div>
          									<div className="border rounded p-2 mb-2 border-dashed bg-transparent-light">
          										<div className="flex items-center justify-between">
          											<div className="flex items-center">
          												<a href="javascript:void(0);" className="flex-shrink-0 me-2 rounded-full avatar avatar-md bg-gray-100">
          													<img src="/assets/img/company/company-25.svg" className="w-auto h-auto" alt="Img" />
          												</a>
          												<div>
          													<h6 className="mb-1 font-medium">Initech</h6>
          													<p className="truncate">Value : $21,145</p>
          												</div>
          											</div>
          											<span className="inline-flex items-center badge badge-success">
          												<i className="me-1 ti ti-point-filled"></i>Closed
          											</span>
          										</div>
          									</div>
          									<div className="border rounded p-2 mb-2 border-dashed bg-transparent-light">
          										<div className="flex items-center justify-between">
          											<div className="flex items-center">
          												<a href="javascript:void(0);" className="flex-shrink-0 me-2 rounded-full avatar avatar-md bg-gray-100">
          													<img src="/assets/img/company/company-26.svg" className="w-auto h-auto" alt="Img" />
          												</a>
          												<div>
          													<h6 className="mb-1 font-medium">Umbrella Corp</h6>
          													<p className="truncate">Value : $15,685</p>
          												</div>
          											</div>
          											<span className="inline-flex items-center badge badge-secondary">
          												<i className="me-1 ti ti-point-filled"></i>Contacted
          											</span>
          										</div>
          									</div>
          									<div className="border rounded p-2 mb-2 border-dashed bg-transparent-light">
          										<div className="flex items-center justify-between">
          											<div className="flex items-center">
          												<a href="javascript:void(0);" className="flex-shrink-0 me-2 rounded-full avatar avatar-md bg-gray-100">
          													<img src="/assets/img/company/company-27.svg" className="w-auto h-auto" alt="Img" />
          												</a>
          												<div>
          													<h6 className="mb-1 font-medium">Capital Partners</h6>
          													<p className="truncate">Value : $12,105</p>
          												</div>
          											</div>
          											<span className="inline-flex items-center badge badge-secondary">
          												<i className="me-1 ti ti-point-filled"></i>Contacted
          											</span>
          										</div>
          									</div>
          									<div className="border rounded p-2 border-dashed bg-transparent-light">
          										<div className="flex items-center justify-between">
          											<div className="flex items-center">
          												<a href="javascript:void(0);" className="flex-shrink-0 me-2 rounded-full avatar avatar-md bg-gray-100">
          													<img src="/assets/img/company/company-28.svg" className="w-auto h-auto" alt="Img" />
          												</a>
          												<div>
          													<h6 className="mb-1 font-medium">Massive Dynamic</h6>
          													<p className="truncate">Value : $2,546</p>
          												</div>
          											</div>
          											<span className="inline-flex items-center badge badge-danger">
          												<i className="me-1 ti ti-point-filled"></i>Lost
          											</span>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="flex col-xl-4">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h5>Leads by Source</h5>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="border inline-flex items-center btn btn-white btn-sm" data-bs-toggle="dropdown">
          											<i className="me-1 ti ti-calendar"></i>This Week
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Month</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">This Week</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last Week</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="card-body">
          								<div id="donut-chart-2"></div>
          								<div>
          									<h6 className="mb-3">Status</h6>
          									<div className="mb-2 flex items-center justify-between">
          										<p className="mb-0 f-13"><i className="me-1 text-secondary ti ti-circle-filled"></i>Google</p>
          										<p className="font-medium f-13 text-gray-9">40%</p>
          									</div>
          									<div className="mb-2 flex items-center justify-between">
          										<p className="mb-0 f-13"><i className="me-1 text-yellow-600 ti ti-circle-filled"></i>Paid</p>
          										<p className="font-medium f-13 text-gray-9">35%</p>
          									</div>
          									<div className="mb-2 flex items-center justify-between">
          										<p className="mb-0 f-13"><i className="me-1 ti ti-circle-filled text-pink"></i>Campaigns</p>
          										<p className="font-medium f-13 text-gray-9">15%</p>
          									</div>
          									<div className="flex items-center justify-between">
          										<p className="mb-0 f-13"><i className="me-1 ti ti-circle-filled text-purple"></i>Referals</p>
          										<p className="font-medium f-13 text-gray-9">10%</p>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				<div className="row">
          					<div className="flex col-xl-4">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h5>Recent Follow Up</h5>
          									<div>
          										<a href="#" className="px-3 btn btn-light btn-sm">View All</a>
          									</div>
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="mb-4 flex items-center justify-between">
          									<div className="flex items-center">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          											<img src="/assets/img/users/user-27.jpg" className="border rounded-full border-2" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="mb-1 text-sm font-medium truncate"><a href="#">Alexander Jermai</a></h6>
          											<p className="text-sm">UI/UX Designer</p>
          										</div>
          									</div>
          									<div className="flex items-center">
          										<a href="#" className="btn btn-light btn-icon btn-sm"><i className="text-base ti ti-mail-bolt"></i></a>
          									</div>
          								</div>
          								<div className="mb-4 flex items-center justify-between">
          									<div className="flex items-center">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          											<img src="/assets/img/users/user-42.jpg" className="border rounded-full border-2" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="mb-1 text-sm font-medium truncate"><a href="#">Doglas Martini</a></h6>
          											<p className="text-sm">Product Designer</p>
          										</div>
          									</div>
          									<div className="flex items-center"><a href="#" className="btn btn-light btn-icon btn-sm"><i className="text-base ti ti-phone-x"></i></a>
          									</div>
          								</div>
          								<div className="mb-4 flex items-center justify-between">
          									<div className="flex items-center">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          											<img src="/assets/img/users/user-43.jpg" className="border rounded-full border-2" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="mb-1 text-sm font-medium truncate"><a href="#">Daniel Esbella</a></h6>
          											<p className="text-sm">Project Manager</p>
          										</div>
          									</div>
          									<div className="flex items-center">
          										<a href="#" className="btn btn-light btn-icon btn-sm"><i className="text-base ti ti-mail-bolt"></i></a>
          									</div>
          								</div>
          								<div className="mb-4 flex items-center justify-between">
          									<div className="flex items-center">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          											<img src="/assets/img/users/user-11.jpg" className="border rounded-full border-2" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="mb-1 text-sm font-medium truncate"><a href="#">Daniel Esbella</a></h6>
          											<p className="text-sm">Team Lead</p>
          										</div>
          									</div>
          									<div className="flex items-center">
          										<a href="#" className="btn btn-light btn-icon btn-sm"><i className="text-base ti ti-brand-hipchat"></i></a>
          									</div>
          								</div>
          								<div className="flex items-center justify-between">
          									<div className="flex items-center">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          											<img src="/assets/img/users/user-45.jpg" className="border rounded-full border-2" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="mb-1 text-sm font-medium truncate"><a href="#">Doglas Martini</a></h6>
          											<p className="text-sm">Team Lead</p>
          										</div>
          									</div>
          									<div className="flex items-center">
          										<a href="#" className="btn btn-light btn-icon btn-sm"><i className="text-base ti ti-brand-hipchat"></i></a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="flex col-xl-4">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h5>Recent Activities</h5>
          									<div>
          										<a href="/activity" className="px-3 btn btn-sm btn-light">View All</a>
          									</div>
          								</div>
          							</div>
          							<div className="card-body schedule-timeline activity-timeline">
          								<div className="flex items-start">
          									<div className="flex-shrink-0 bg-green-600 avatar avatar-md avatar-rounded">
          										<i className="text-xl ti ti-phone"></i>
          									</div>
          									<div className="pb-4 ps-3 flex-1 timeline-flow">
          										<p className="mb-1 font-medium text-gray-9"><a href="/activity">Drain responded to your appointment schedule question.</a></p>
          										<span>09:25 PM</span>
          									</div>
          								</div>
          								<div className="flex items-start">
          									<div className="flex-shrink-0 bg-blue-600 avatar avatar-md avatar-rounded">
          										<i className="text-xl ti ti-message-circle-2"></i>
          									</div>
          									<div className="pb-4 ps-3 flex-1 timeline-flow">
          										<p className="mb-1 font-medium text-gray-9"><a href="/activity">You sent 1 Message to the James.</a></p>
          										<span>10:25 PM</span>
          									</div>
          								</div>
          								<div className="flex items-start">
          									<div className="flex-shrink-0 bg-green-600 avatar avatar-md avatar-rounded">
          										<i className="text-xl ti ti-phone"></i>
          									</div>
          									<div className="pb-4 ps-3 flex-1 timeline-flow">
          										<p className="mb-1 font-medium text-gray-9"><a href="/activity">Denwar responded to your appointment on 25 Jan 2025, 08:15 PM</a></p>
          										<span>09:25 PM</span>
          									</div>
          								</div>
          								<div className="flex items-start">
          									<div className="flex-shrink-0 avatar avatar-md avatar-rounded bg-purple">
          										<i className="text-xl ti ti-user-circle"></i>
          									</div>
          									<div className="ps-3 flex-1 timeline-flow">
          										<p className="mb-1 font-medium text-gray-9"><a href="/activity" className="flex items-center">Meeting With <img src="/assets/img/users/user-58.jpg" className="mx-2 rounded-full avatar avatar-sm" alt="Img" />Abraham</a></p>
          										<span>09:25 PM</span>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="flex col-xl-4">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between">
          									<h5>Notifications</h5>
          									<div>
          										<a href="#" className="px-3 btn btn-light btn-sm">View All</a>
          									</div>
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="mb-4 flex items-start">
          									<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          										<img src="/assets/img/users/user-27.jpg" className="border rounded-full border-2" alt="img" />
          									</a>
          									<div className="ms-2">
          										<h6 className="mb-1 text-sm font-medium truncate">Lex Murphy requested access to UNIX </h6>
          										<p className="mb-2 text-sm">Today at 9:42 AM</p>
          										<div className="flex items-center">
          											<a href="#" className="border flex-shrink-0 me-2 avatar avatar-sm"><img src="/assets/img/social/pdf-icon.svg" className="w-auto h-auto" alt="Img" /></a>
          											<h6 className="font-normal"><a href="#">EY_review.pdf</a></h6>
          										</div>
          									</div>
          								</div>
          								<div className="mb-4 flex items-start">
          									<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          										<img src="/assets/img/users/user-28.jpg" className="border rounded-full border-2" alt="img" />
          									</a>
          									<div className="ms-2">
          										<h6 className="mb-1 text-sm font-medium truncate">Lex Murphy requested access to UNIX </h6>
          										<p className="mb-0 text-sm">Today at 10:00 AM</p>
          									</div>
          								</div>
          								<div className="mb-4 flex items-start">
          									<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          										<img src="/assets/img/users/user-29.jpg" className="border rounded-full border-2" alt="img" />
          									</a>
          									<div className="ms-2">
          										<h6 className="mb-1 text-sm font-medium truncate">Lex Murphy requested access to UNIX </h6>
          										<p className="mb-2 text-sm">Today at 10:50 AM</p>
          										<div className="flex items-center">
          											<a href="#" className="me-2 btn btn-primary btn-sm">Approve</a>
          											<a href="#" className="btn btn-outline-primary btn-sm">Decline</a>
          										</div>
          									</div>
          								</div>
          								<div className="flex items-start">
          									<a href="javascript:void(0);" className="flex-shrink-0 avatar">
          										<img src="/assets/img/users/user-33.jpg" className="border rounded-full border-2" alt="img" />
          									</a>
          									<div className="ms-2">
          										<h6 className="mb-1 text-sm font-medium truncate">Lex Murphy requested access to UNIX </h6>
          										<p className="mb-0 text-sm">Today at 05:00 PM</p>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				<div className="row">
          					<div className="flex col-xl-5">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h5>Top Countries</h5>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="border-0 inline-flex items-center btn btn-white dropdown-toggle btn-sm" data-bs-toggle="dropdown" aria-expanded="false">
          											Referrals
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Referrals</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Sales Pipeline</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="items-center row">
          									<div className="col-xxl-5 col-sm-6">
          										<div className="pe-3 border-r">
          											<div className="mb-4 flex items-center">
          												<span className="me-2"><i className="text-primary text-base ti ti-point-filled"></i></span>
          												<a href="/countries" className="flex-shrink-0 border rounded-full avatar border-2">
          													<img src="/assets/img/payment-gateway/country-03.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="mb-1 font-medium truncate"><a href="/countries">Singapore</a></h6>
          													<span className="text-sm truncate">Leads : 236</span>
          												</div>
          											</div>
          											<div className="mb-4 flex items-center">
          												<span className="me-2"><i className="text-secondary text-base ti ti-point-filled"></i></span>
          												<a href="/countries" className="flex-shrink-0 border rounded-full avatar border-2">
          													<img src="/assets/img/payment-gateway/country-04.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="mb-1 font-medium truncate"><a href="/countries">France</a></h6>
          													<span className="text-sm truncate">Leads : 589</span>
          												</div>
          											</div>
          											<div className="mb-4 flex items-center">
          												<span className="me-2"><i className="text-blue-600 text-base ti ti-point-filled"></i></span>
          												<a href="/countries" className="flex-shrink-0 border rounded-full avatar border-2">
          													<img src="/assets/img/payment-gateway/country-05.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="mb-1 font-medium truncate"><a href="/countries">Norway</a></h6>
          													<span className="text-sm truncate">Leads : 221</span>
          												</div>
          											</div>
          											<div className="mb-4 flex items-center">
          												<span className="me-2"><i className="text-red-600 text-base ti ti-point-filled"></i></span>
          												<a href="/countries" className="flex-shrink-0 border rounded-full avatar border-2">
          													<img src="/assets/img/payment-gateway/country-01.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="mb-1 font-medium truncate"><a href="/countries">USA</a></h6>
          													<span className="text-sm truncate">Leads : 350</span>
          												</div>
          											</div>
          											<div className="flex items-center">
          												<span className="me-2"><i className="text-yellow-600 text-base ti ti-point-filled"></i></span>
          												<a href="/countries" className="flex-shrink-0 border rounded-full avatar border-2">
          													<img src="/assets/img/payment-gateway/country-02.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="mb-1 font-medium truncate"><a href="/countries">UAE</a></h6>
          													<span className="text-sm truncate">Leads : 221</span>
          												</div>
          											</div>
          										</div>
          									</div>
          									<div className="col-xxl-7 col-sm-6">
          										<div id="donut-chart-3"></div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="flex col-xl-7">
          						<div className="flex-1 card">
          							<div className="flex-wrap flex items-center justify-between card-header row-gap-2">
          								<h5>Recent Leads</h5>
          								<div className="flex items-center">
          									<div>
          										<a href="/leads" className="px-3 btn btn-sm btn-light">View All</a>
          									</div>
          								</div>
          							</div>
          							<div className="p-0 card-body">
          								<div className="table-responsive">	
          									<table className="mb-0 table table-nowrap dashboard-table">
          										<thead>
          											<tr>
          												<th>Lead Name</th>
          												<th>Company Name</th>
          												<th>Stage</th>
          												<th>Created Date</th>
          												<th>Lead Owner</th>
          											</tr>
          										</thead>
          										<tbody>
          											<tr>
          												<td><h6 className="font-medium"><a href="/leads-details">Collins</a></h6></td>
          												<td>
          													<div className="flex items-center file-name-icon">
          														<a href="/company-details" className="border rounded-full avatar">
          															<img src="/assets/img/company/company-01.svg" className="img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="/company-details">BrightWave Innovations</a></h6>
          														</div>
          													</div>
          												</td>
          												<td>
          													<span className="inline-flex items-center badge badge-secondary">
          														<i className="me-1 ti ti-point-filled"></i>
          														Contacted
          													</span>
          												</td>
          												<td>
          													14 Jan 2024
          												</td>
          												<td>Hendry</td>
          											</tr>
          											<tr>
          												<td><h6 className="font-medium"><a href="/leads-details">Konopelski</a></h6></td>
          												<td>
          													<div className="flex items-center file-name-icon">
          														<a href="/company-details" className="border rounded-full avatar">
          															<img src="/assets/img/company/company-02.svg" className="img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="/company-details">Stellar Dynamics</a></h6>
          														</div>
          													</div>
          												</td>
          												<td>
          													<span className="inline-flex items-center badge badge-success">
          														<i className="me-1 ti ti-point-filled"></i>
          														Closed
          													</span>
          												</td>
          												<td>
          													21 Jan 2024
          												</td>
          												<td>Guilory</td>
          											</tr>
          											<tr>
          												<td><h6 className="font-medium"><a href="/leads-details">Adams</a></h6></td>
          												<td>
          													<div className="flex items-center file-name-icon">
          														<a href="/company-details" className="border rounded-full avatar">
          															<img src="/assets/img/company/company-03.svg" className="img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="/company-details">Quantum Nexus</a></h6>
          														</div>
          													</div>
          												</td>
          												<td>
          													<span className="inline-flex items-center badge badge-danger">
          														<i className="me-1 ti ti-point-filled"></i>
          														Lost
          													</span>
          												</td>
          												<td>
          													20 Feb 2024
          												</td>
          												<td>Jami</td>
          											</tr>
          											<tr>
          												<td><h6 className="font-medium"><a href="/leads-details">Schumm</a></h6></td>
          												<td>
          													<div className="flex items-center file-name-icon">
          														<a href="/company-details" className="border rounded-full avatar">
          															<img src="/assets/img/company/company-04.svg" className="img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="/company-details">EcoVision Enterprises</a></h6>
          														</div>
          													</div>
          												</td>
          												<td>
          													<span className="inline-flex items-center badge badge-purple">
          														<i className="me-1 ti ti-point-filled"></i>
          														Not Contacted
          													</span>
          												</td>
          												<td>
          													15 Mar 2024
          												</td>
          												<td>Theresa</td>
          											</tr>
          											<tr>
          												<td><h6 className="font-medium"><a href="/leads-details">Wisozk</a></h6></td>
          												<td>
          													<div className="flex items-center file-name-icon">
          														<a href="/company-details" className="border rounded-full avatar">
          															<img src="/assets/img/company/company-05.svg" className="img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="/company-details">Aurora Technologies</a></h6>
          														</div>
          													</div>
          												</td>
          												<td>
          													<span className="inline-flex items-center badge badge-success">
          														<i className="me-1 ti ti-point-filled"></i>
          														Closed
          													</span>
          												</td>
          												<td>
          													12 Apr 2024
          												</td>
          												<td>Smith</td>
          											</tr>
          										</tbody>
          									</table>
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
