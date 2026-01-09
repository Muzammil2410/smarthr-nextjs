import { MainWrapper } from "@/components/layout/main-wrapper";

export default function DealsDashboardPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Deals Dashboard</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Dashboard
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Deals Dashboard</li>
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
          					<div className="flex col-xl-6">
          						<div className="flex-1 row">
          							<div className="col-sm-6">
          								<div className="relative card bg-linear-gradiant border-white border-2 overlay-bg-3">
          									<div className="card-body">
          										<div className="flex-wrap mb-3 flex justify-between items-center">
          											<div>
          												<p className="mb-1 font-medium">Total Deals</p>
          												<h5>$45,221,45</h5>
          											</div>
          											<div className="bg-primary avatar avatar-md br-10 icon-rotate">
          												<span className="flex items-center"><i className="text-white text-base ti ti-delta"></i></span>
          											</div>
          										</div>
          										<div className="mb-2 progress progress-xs">
          											<div className="bg-primary progress-bar" role="progressbar" style="width: 40%"></div>
          										</div>
          										<p className="text-sm font-medium"><span className="text-red-600 text-xs"><i className="me-1 ti ti-arrow-wave-right-up"></i>-4.01% </span> from last week</p>
          									</div>
          								</div>
          								<div className="relative card bg-linear-gradiant border-white border-2 overlay-bg-3">
          									<div className="card-body">
          										<div className="flex-wrap mb-3 flex justify-between items-center">
          											<div>
          												<p className="mb-1 font-medium">Deal Value</p>
          												<h5>$12,545,68</h5>
          											</div>
          											<div className="bg-secondary avatar avatar-md br-10 icon-rotate">
          												<span className="flex items-center"><i className="text-white text-base ti ti-currency"></i></span>
          											</div>
          										</div>
          										<div className="mb-2 progress progress-xs">
          											<div className="bg-secondary progress-bar" role="progressbar" style="width: 40%"></div>
          										</div>
          										<p className="text-sm font-medium"><span className="text-green-600 text-xs"><i className="me-1 ti ti-arrow-wave-right-up"></i>+20.01% </span> from last week</p>
          									</div>
          								</div>
          								<div className="relative card bg-linear-gradiant border-white border-2 overlay-bg-3">
          									<div className="card-body">
          										<div className="flex-wrap mb-3 flex justify-between items-center">
          											<div>
          												<p className="mb-1 font-medium">Revenue this month </p>
          												<h5>$46,548,48</h5>
          											</div>
          											<div className="avatar avatar-md br-10 icon-rotate bg-pink">
          												<span className="flex items-center"><i className="text-white text-base ti ti-stairs-up"></i></span>
          											</div>
          										</div>
          										<div className="mb-2 progress progress-xs">
          											<div className="progress-bar bg-pink" role="progressbar" style="width: 40%"></div>
          										</div>
          										<p className="text-sm font-medium"><span className="text-green-600 text-xs"><i className="me-1 ti ti-arrow-wave-right-up"></i>+55% </span> from last week</p>
          									</div>
          								</div>
          							</div>
          							<div className="col-sm-6">
          								<div className="relative card bg-linear-gradiant border-white border-2 overlay-bg-3">
          									<div className="card-body">
          										<div className="flex-wrap mb-3 flex justify-between items-center">
          											<div>
          												<p className="mb-1 font-medium">Total Customers</p>
          												<h5>9895</h5>
          											</div>
          											<div className="avatar avatar-md br-10 icon-rotate bg-purple">
          												<span className="flex items-center"><i className="text-white text-base ti ti-users-group"></i></span>
          											</div>
          										</div>
          										<div className="mb-2 progress progress-xs">
          											<div className="progress-bar bg-purple" role="progressbar" style="width: 40%"></div>
          										</div>
          										<p className="text-sm font-medium"><span className="text-green-600 text-xs"><i className="me-1 ti ti-arrow-wave-right-up"></i>+55% </span> from last week</p>
          									</div>
          								</div>
          								<div className="relative card bg-linear-gradiant border-white border-2 overlay-bg-3">
          									<div className="card-body">
          										<div className="flex-wrap mb-3 flex justify-between items-center">
          											<div>
          												<p className="mb-1 font-medium">Conversion Rate</p>
          												<h5>51.96%</h5>
          											</div>
          											<div className="bg-blue-600 avatar avatar-md br-10 icon-rotate">
          												<span className="flex items-center"><i className="text-white text-base ti ti-swipe"></i></span>
          											</div>
          										</div>
          										<div className="mb-2 progress progress-xs">
          											<div className="bg-blue-600 progress-bar" role="progressbar" style="width: 40%"></div>
          										</div>
          										<p className="text-sm font-medium"><span className="text-red-600 text-xs"><i className="me-1 ti ti-arrow-wave-right-up"></i>-6.01% </span> from last week</p>
          									</div>
          								</div>
          								<div className="relative card bg-linear-gradiant border-white border-2 overlay-bg-3">
          									<div className="card-body">
          										<div className="flex-wrap mb-3 flex justify-between items-center">
          											<div>
          												<p className="mb-1 font-medium">Active Customers </p>
          												<h5>8987</h5>
          											</div>
          											<div className="bg-yellow-600 avatar avatar-md br-10 icon-rotate">
          												<span className="flex items-center"><i className="text-white text-base ti ti-star"></i></span>
          											</div>
          										</div>
          										<div className="mb-2 progress progress-xs">
          											<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 40%"></div>
          										</div>
          										<p className="text-sm font-medium"><span className="text-red-600 text-xs"><i className="me-1 ti ti-arrow-wave-right-up"></i>-3.22% </span> from last week</p>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="flex col-xl-6">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex items-center justify-between">
          									<h5>Pipeline Stages</h5>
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
          								<div id="pipeline_chart"></div>
          								<div>
          									<h6 className="mb-3">Leads Values By Stages</h6>
          									<div className="justify-center row g-2">
          										<div className="col-md col-sm-4 col-6">
          											<div className="border rounded text-center p-2">
          												<p className="mb-1"><i className="text-primary ti ti-point-filled"></i>Marketing</p>
          												<h6>$5,221,45</h6>
          											</div>
          										</div>
          										<div className="col-md col-sm-4 col-6">
          											<div className="border rounded text-center p-2">
          												<p className="mb-1"><i className="text-primary ti ti-point-filled"></i>Sales</p>
          												<h6>$30,424</h6>
          											</div>
          										</div>
          										<div className="col-md col-sm-4 col-6">
          											<div className="border rounded text-center p-2">
          												<p className="mb-1"><i className="text-primary ti ti-point-filled"></i>Email</p>
          												<h6>$21,135</h6>
          											</div>
          										</div>
          										<div className="col-md col-sm-4 col-6">
          											<div className="border rounded text-center p-2">
          												<p className="mb-1"><i className="text-primary ti ti-point-filled"></i>Chat</p>
          												<h6>$15,235</h6>
          											</div>
          										</div>
          										<div className="col-md col-sm-4 col-6">
          											<div className="border rounded text-center p-2">
          												<p className="mb-1"><i className="text-primary ti ti-point-filled"></i>Operational</p>
          												<h6>$10,557</h6>
          											</div>
          										</div>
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
          									<h5>Deals by Stage</h5>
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
          							<div className="pb-0 card-body">
          								<div>
          									<div className="flex items-center">
          										<h3 className="me-2">98%</h3>
          										<span className="me-1 badge badge-outline-success bg-success-transparent rounded-pill">12%</span>
          										<span>vs last years</span>
          									</div>
          									<div id="deals_stage"></div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="flex col-xl-4">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h5>Deals By Companies</h5>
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
          													<p className="truncate">Closing Deal date 05 April, 2025</p>
          												</div>
          											</div>
          											<div>
          												<h6>$3655</h6>
          											</div>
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
          													<p className="truncate">Closing Deal date 05 May, 2025</p>
          												</div>
          											</div>
          											<div>
          												<h6>$2185</h6>
          											</div>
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
          													<p className="truncate">Closing Deal date 29 April, 2025</p>
          												</div>
          											</div>
          											<div>
          												<h6>$1583</h6>
          											</div>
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
          													<p className="truncate">Closing Deal date 23 Mar, 2025</p>
          												</div>
          											</div>
          											<div>
          												<h6>$6584</h6>
          											</div>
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
          													<p className="truncate">Closing Deal date 23 Feb, 2025</p>
          												</div>
          											</div>
          											<div>
          												<h6>$2153</h6>
          											</div>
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
          									<h5>Top Deals</h5>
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
          								<div className="text-center">
          									<canvas id="deal_chart" className="mx-auto mb-3" height="200"></canvas>
          								</div>
          								<div>
          									<h6 className="mb-3">Status</h6>
          									<div className="mb-2 flex items-center justify-between">
          										<p className="mb-0 f-13"><i className="me-1 text-primary ti ti-circle-filled"></i>Marketing</p>
          										<p className="font-medium f-13 text-gray-9">$5,69,877</p>
          									</div>
          									<div className="mb-2 flex items-center justify-between">
          										<p className="mb-0 f-13"><i className="me-1 ti ti-circle-filled text-purple"></i>Chat</p>
          										<p className="font-medium f-13 text-gray-9">$4,84,575</p>
          									</div>
          									<div className="flex items-center justify-between">
          										<p className="mb-0 f-13"><i className="me-1 text-green-600 ti ti-circle-filled"></i>Email</p>
          										<p className="font-medium f-13 text-gray-9">$1,84,575</p>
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
          									<h5>Deals By Country</h5>
          									<div>
          										<a href="/countries" className="px-3 btn btn-light btn-sm">View All</a>
          									</div>
          								</div>
          							</div>
          							<div className="py-2 card-body">
          								<div className="pt-1 table-responsive">	
          									<table className="mb-0 table table-nowrap table-borderless">
          										<tbody>
          											<tr>
          												<td className="px-0">
          													<div className="mb-2 flex items-center">
          														<a href="/countries" className="border rounded-full avatar border-2">
          															<img src="/assets/img/payment-gateway/country-01.svg" className="rounded-full img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="mb-1 font-medium"><a href="/countries">USA</a></h6>
          															<span className="text-sm inline-flex items-center">Deals : 350</span>
          														</div>
          													</div>
          												</td>
          												<td>
          													<div className="text-center mb-2">
          														<span className="country-chart-1" data-width="100%">0,3,0,2,1,3,1</span>
          													</div>
          												</td>
          												<td className="px-0 text-right">
          													<div className="mb-2">
          														<p className="mb-1 text-sm">Total Value</p>
          														<h6 className="font-medium">$1065.00</h6>
          													</div>
          												</td>
          											</tr>
          											<tr>
          												<td className="px-0">
          													<div className="mb-2 flex items-center">
          														<a href="/countries" className="border rounded-full avatar border-2">
          															<img src="/assets/img/payment-gateway/country-02.svg" className="rounded-full img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="mb-1 font-medium"><a href="/countries">UAE</a></h6>
          															<span className="text-sm inline-flex items-center">Deals : 221</span>
          														</div>
          													</div>
          												</td>
          												<td>
          													<div className="text-center mb-2">
          														<span className="country-chart-1" data-width="100%">0,3,0,2,1,3,1</span>
          													</div>
          												</td>
          												<td className="px-0 text-right">
          													<div className="mb-2">
          														<p className="mb-1 text-sm">Total Value</p>
          														<h6 className="font-medium">$966.00</h6>
          													</div>
          												</td>
          											</tr>
          											<tr>
          												<td className="px-0">
          													<div className="mb-2 flex items-center">
          														<a href="/countries" className="border rounded-full avatar border-2">
          															<img src="/assets/img/payment-gateway/country-03.svg" className="rounded-full img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="mb-1 font-medium"><a href="/countries">Singapore</a></h6>
          															<span className="text-sm inline-flex items-center">Deals : 236</span>
          														</div>
          													</div>
          												</td>
          												<td>
          													<div className="text-center mb-2">
          														<span className="country-chart-2" data-width="100%">0,3,0,2,1,3,1</span>
          													</div>
          												</td>
          												<td className="px-0 text-right">
          													<div className="mb-2">
          														<p className="mb-1 text-sm">Total Value</p>
          														<h6 className="font-medium">$959.00</h6>
          													</div>
          												</td>
          											</tr>
          											<tr>
          												<td className="px-0">
          													<div className="mb-2 flex items-center">
          														<a href="/countries" className="border rounded-full avatar border-2">
          															<img src="/assets/img/payment-gateway/country-04.svg" className="rounded-full img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="mb-1 font-medium"><a href="/countries">France</a></h6>
          															<span className="text-sm inline-flex items-center">Deals : 589</span>
          														</div>
          													</div>
          												</td>
          												<td>
          													<div className="text-center mb-2">
          														<span className="country-chart-1" data-width="100%">0,3,0,2,1,3,1</span>
          													</div>
          												</td>
          												<td className="px-0 text-right">
          													<div className="mb-2">
          														<p className="mb-1 text-sm">Total Value</p>
          														<h6 className="font-medium">$879.00</h6>
          													</div>
          												</td>
          											</tr>
          											<tr>
          												<td className="px-0">
          													<div className="flex items-center">
          														<a href="/countries" className="border rounded-full avatar border-2">
          															<img src="/assets/img/payment-gateway/country-05.svg" className="rounded-full img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="mb-1 font-medium"><a href="/countries">Norway</a></h6>
          															<span className="text-sm inline-flex items-center">Deals : 221</span>
          														</div>
          													</div>
          												</td>
          												<td>
          													<div className="text-center">
          														<span className="country-chart-2" data-width="100%">0,3,0,2,1,3,1</span>
          													</div>
          												</td>
          												<td className="px-0 text-right">
          													<p className="mb-1 text-sm">Total Value</p>
          													<h6 className="font-medium">$632.00</h6>
          												</td>
          											</tr>
          										</tbody>
          									</table>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="flex col-xl-4">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h5>Won Deals Stage</h5>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="border-0 inline-flex items-center btn btn-white dropdown-toggle btn-sm" data-bs-toggle="dropdown">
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
          							<div className="card-body">
          								<div className="text-center mb-4">
          									<p className="mb-1 font-medium">Stages Won This Year</p>
          									<div className="flex items-center justify-center">
          										<h3 className="me-2">$45,899,79</h3>
          										<span className="border me-1 badge badge-soft-danger border-danger rounded-pill">$45,899,79</span>
          									</div>
          								</div>
          								<div className="stage-chart-main">
          									<div className="deal-stage-chart">
          										<div className="text-center bg-secondary flex items-center justify-center flex-col rounded-full chart-stage-1">
          											<span className="text-white mb-1 block">Conversion</span>
          											<h6 className="text-white">48%</h6>
          										</div>
          										<div className="text-center bg-red-600 flex items-center justify-center flex-col rounded-full chart-stage-2">
          											<span className="text-white mb-1 block">Calls</span>
          											<h6 className="text-white">24%</h6>
          										</div>
          										<div className="text-center bg-yellow-600 flex items-center justify-center flex-col rounded-full chart-stage-3">
          											<span className="text-white mb-1 block">Email</span>
          											<h6 className="text-white">39%</h6>
          										</div>
          										<div className="text-center bg-green-600 flex items-center justify-center flex-col rounded-full chart-stage-4">
          											<span className="text-white mb-1 block">Chats</span>
          											<h6 className="text-white">20%</h6>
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
          									<div className="flex items-center"><a href="#" className="btn btn-light btn-icon btn-sm"><i className="text-base ti ti-phone"></i></a>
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
          											<img src="/assets/img/users/user-44.jpg" className="border rounded-full border-2" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="mb-1 text-sm font-medium truncate"><a href="#">Stephan Peralt</a></h6>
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
          				</div>
          				<div className="row">
          					<div className="flex col-xl-8">
          						<div className="flex-1 card">
          							<div className="flex-wrap flex items-center justify-between card-header row-gap-2">
          								<h5>Recent Deals</h5>
          								<div className="flex items-center">
          									<div>
          										<a href="/deals" className="px-3 btn btn-sm btn-light">View All</a>
          									</div>
          								</div>
          							</div>
          							<div className="p-0 card-body">
          								<div className="table-responsive">	
          									<table className="mb-0 table table-nowrap dashboard-table">
          										<thead>
          											<tr>
          												<th>Deal Name</th>
          												<th>Stage</th>
          												<th>Deal Value</th>
          												<th>Owner</th>
          												<th>Closed Date</th>
          											</tr>
          										</thead>
          										<tbody>
          											<tr>
          												<td><h6 className="font-medium"><a href="/deals-details">Collins</a></h6></td>
          												<td>Quality To Buy</td>
          												<td>
          													$4,50,000
          												</td>
          												<td>
          													<div className="flex items-center">
          														<a href="#" className="flex-shrink-0 me-2 avatar avatar-rounded">
          															<img src="/assets/img/users/user-32.jpg" alt="Img" />
          														</a>
          														<h6 className="font-medium"><a href="#">Anthony Lewis</a></h6>
          													</div>
          												</td>
          												<td>14 Jan 2024</td>
          											</tr>
          											<tr>
          												<td><h6 className="font-medium"><a href="/deals-details">Konopelski</a></h6></td>
          												<td>Proposal Made</td>
          												<td>
          													$3,15,000
          												</td>
          												<td>
          													<div className="flex items-center">
          														<a href="#" className="flex-shrink-0 me-2 avatar avatar-rounded">
          															<img src="/assets/img/users/user-09.jpg" alt="Img" />
          														</a>
          														<h6 className="font-medium"><a href="#">Brian Villalobos</a></h6>
          													</div>
          												</td>
          												<td>21 Jan 2024</td>
          											</tr>
          											<tr>
          												<td><h6 className="font-medium"><a href="/deals-details">Adams</a></h6></td>
          												<td>Contact Made</td>
          												<td>
          													$8,40,000
          												</td>
          												<td>
          													<div className="flex items-center">
          														<a href="#" className="flex-shrink-0 me-2 avatar avatar-rounded">
          															<img src="/assets/img/users/user-01.jpg" alt="Img" />
          														</a>
          														<h6 className="font-medium"><a href="#">Harvey Smith</a></h6>
          													</div>
          												</td>
          												<td>20 Feb 2024</td>
          											</tr>
          											<tr>
          												<td><h6 className="font-medium"><a href="/deals-details">Schumm</a></h6></td>
          												<td>Quality To Buy</td>
          												<td>
          													$6,10,000
          												</td>
          												<td>
          													<div className="flex items-center">
          														<a href="#" className="flex-shrink-0 me-2 avatar avatar-rounded">
          															<img src="/assets/img/users/user-33.jpg" alt="Img" />
          														</a>
          														<h6 className="font-medium"><a href="#">Stephan Peralt</a></h6>
          													</div>
          												</td>
          												<td>15 Mar 2024</td>
          											</tr>
          											<tr>
          												<td><h6 className="font-medium"><a href="/deals-details">Wisozk</a></h6></td>
          												<td>Presentation</td>
          												<td>
          													$4,70,000
          												</td>
          												<td>
          													<div className="flex items-center">
          														<a href="#" className="flex-shrink-0 me-2 avatar avatar-rounded">
          															<img src="/assets/img/users/user-34.jpg" alt="Img" />
          														</a>
          														<h6 className="font-medium"><a href="#">Doglas Martini</a></h6>
          													</div>
          												</td>
          												<td>12 Apr 2024</td>
          											</tr>
          										</tbody>
          									</table>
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
          										<i className="text-base ti ti-phone-filled"></i>
          									</div>
          									<div className="pb-4 ps-3 flex-1 timeline-flow">
          										<p className="mb-1 font-medium text-gray-9"><a href="/activity">Drain responded to your appointment schedule question.</a></p>
          										<span>09:25 PM</span>
          									</div>
          								</div>
          								<div className="flex items-start">
          									<div className="flex-shrink-0 bg-blue-600 avatar avatar-md avatar-rounded">
          										<i className="text-base ti ti-message-circle-2-filled"></i>
          									</div>
          									<div className="pb-4 ps-3 flex-1 timeline-flow">
          										<p className="mb-1 font-medium text-gray-9"><a href="/activity">You sent 1 Message to the James.</a></p>
          										<span>10:25 PM</span>
          									</div>
          								</div>
          								<div className="flex items-start">
          									<div className="flex-shrink-0 bg-green-600 avatar avatar-md avatar-rounded">
          										<i className="text-base ti ti-phone-filled"></i>
          									</div>
          									<div className="pb-4 ps-3 flex-1 timeline-flow">
          										<p className="mb-1 font-medium text-gray-9"><a href="/activity">Denwar responded to your appointment on 25 Jan 2025, 08:15 PM</a></p>
          										<span>09:25 PM</span>
          									</div>
          								</div>
          								<div className="flex items-start">
          									<div className="flex-shrink-0 avatar avatar-md avatar-rounded bg-purple">
          										<i className="text-base ti ti-user-circle"></i>
          									</div>
          									<div className="ps-3 flex-1 timeline-flow">
          										<p className="mb-1 font-medium text-gray-9"><a href="/activity" className="flex items-center">Meeting With <img src="/assets/img/users/user-58.jpg" className="mx-2 rounded-full avatar avatar-sm" alt="Img" />Abraham</a></p>
          										<span>09:25 PM</span>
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
