import { MainWrapper } from "@/components/layout/main-wrapper";

export default function AnalyticsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Analytics</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									CRM
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Analytics</li>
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
          						<div className="mb-2 relative input-icon w-120">
          							<span className="input-icon-addon">
          								<i className="ti ti-calendar text-gray-9"></i>
          							</span>
          							<input type="text" className="form-control datetimepicker" value="15 Apr 2025" />
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          				<div className="row">
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h5>Recently Created Contacts</h5>
          									<div className="mb-2 dropdown">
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
          							<div className="p-0 card-body">
          								<div className="table-responsive">	
          									<table className="mb-0 table table-nowrap">
          										<thead>
          											<tr>
          												<th>Contact</th>
          												<th>Email</th>
          												<th>Phone</th>
          												<th>Created at</th>
          											</tr>
          										</thead>
          										<tbody>
          											<tr>
          												<td>
          													<div className="flex items-center file-name-icon">
          														<a href="/contact-details" className="border avatar avatar-md avatar-rounded">
          															<img src="/assets/img/users/user-49.jpg" className="img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="/contact-details">Darlee Robertson</a></h6>
          															<span className="text-xs font-normal">Facility Manager</span>
          														</div>
          													</div>
          												</td>
          												<td>darlee@example.com	</td>
          												<td>(163) 2459 315</td>
          												<td>14 Jan 2024</td>
          											</tr>
          											<tr>
          												<td>
          													<div className="flex items-center file-name-icon">
          														<a href="/contact-details" className="border avatar avatar-md avatar-rounded">
          															<img src="/assets/img/users/user-50.jpg" className="img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="/contact-details">Sharon Roy</a></h6>
          															<span className="text-xs font-normal">Installer</span>
          														</div>
          													</div>
          												</td>
          												<td>darlee@example.com	</td>
          												<td>(146) 1249 296	</td>
          												<td>15 Jan 2024</td>
          											</tr>
          											<tr>
          												<td>
          													<div className="flex items-center file-name-icon">
          														<a href="/contact-details" className="border avatar avatar-md avatar-rounded">
          															<img src="/assets/img/users/user-51.jpg" className="img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="/contact-details">Vaughan Lewis</a></h6>
          															<span className="text-xs font-normal">Senior  Manager</span>
          														</div>
          													</div>
          												</td>
          												<td>vaughan@example.com	</td>
          												<td>(135) 3489 516</td>
          												<td>16 Jan 2024</td>
          											</tr>
          											<tr>
          												<td>
          													<div className="flex items-center file-name-icon">
          														<a href="/contact-details" className="border avatar avatar-md avatar-rounded">
          															<img src="/assets/img/users/user-02.jpg" className="img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="/contact-details">Jessica Louise</a></h6>
          															<span className="text-xs font-normal">Test Engineer</span>
          														</div>
          													</div>
          												</td>
          												<td>jessica@example.com</td>
          												<td>jessica@example.com</td>
          												<td>17 Jan 2024</td>
          											</tr>
          											<tr>
          												<td>
          													<div className="flex items-center file-name-icon">
          														<a href="/contact-details" className="border avatar avatar-md avatar-rounded">
          															<img src="/assets/img/users/user-52.jpg" className="img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="/contact-details">Carol Thomas</a></h6>
          															<span className="text-xs font-normal">UI /UX Designer</span>
          														</div>
          													</div>
          												</td>
          												<td>carol@example.com</td>
          												<td>(196) 4862 196</td>
          												<td>18 Jan 2024</td>
          											</tr>
          										</tbody>
          									</table>
          								</div>
          							</div>
          						</div>
          						<div className="card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h6>Won Deals Stage</h6>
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
          						<div className="card">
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
          									<table className="mb-0 table table-nowrap">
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
          												<td><h6><a href="/deals-details">Collins</a></h6></td>
          												<td>Quality To Buy</td>
          												<td>
          													$4,50,000
          												</td>
          												<td>
          													<div className="flex items-center">
          														<a href="#" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          															<img src="/assets/img/users/user-32.jpg" alt="Img" />
          														</a>
          														<h6><a href="#">Anthony Lewis</a></h6>
          													</div>
          												</td>
          												<td>14 Jan 2024</td>
          											</tr>
          											<tr>
          												<td><h6><a href="/deals-details">Konopelski</a></h6></td>
          												<td>Proposal Made</td>
          												<td>
          													$3,15,000
          												</td>
          												<td>
          													<div className="flex items-center">
          														<a href="#" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          															<img src="/assets/img/users/user-09.jpg" alt="Img" />
          														</a>
          														<h6><a href="#">Brian Villalobos</a></h6>
          													</div>
          												</td>
          												<td>21 Jan 2024</td>
          											</tr>
          											<tr>
          												<td><h6><a href="/deals-details">Adams</a></h6></td>
          												<td>Contact Made</td>
          												<td>
          													$8,40,000
          												</td>
          												<td>
          													<div className="flex items-center">
          														<a href="#" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          															<img src="/assets/img/users/user-01.jpg" alt="Img" />
          														</a>
          														<h6><a href="#">Harvey Smith</a></h6>
          													</div>
          												</td>
          												<td>20 Feb 2024</td>
          											</tr>
          											<tr>
          												<td><h6><a href="/deals-details">Schumm</a></h6></td>
          												<td>Quality To Buy</td>
          												<td>
          													$6,10,000
          												</td>
          												<td>
          													<div className="flex items-center">
          														<a href="#" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          															<img src="/assets/img/users/user-33.jpg" alt="Img" />
          														</a>
          														<h6><a href="#">Stephan Peralt</a></h6>
          													</div>
          												</td>
          												<td>15 Mar 2024</td>
          											</tr>
          											<tr>
          												<td><h6><a href="/deals-details">Wisozk</a></h6></td>
          												<td>Presentation</td>
          												<td>
          													$4,70,000
          												</td>
          												<td>
          													<div className="flex items-center">
          														<a href="#" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          															<img src="/assets/img/users/user-34.jpg" alt="Img" />
          														</a>
          														<h6><a href="#">Doglas Martini</a></h6>
          													</div>
          												</td>
          												<td>12 Apr 2024</td>
          											</tr>
          										</tbody>
          									</table>
          								</div>
          							</div>
          						</div>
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
          									<table className="mb-0 table table-nowrap">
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
          												<td><h6><a href="/leads-details">Collins</a></h6></td>
          												<td>
          													<div className="flex items-center file-name-icon">
          														<a href="/company-details" className="border rounded-full avatar avatar-md">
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
          												<td><h6><a href="/leads-details">Konopelski</a></h6></td>
          												<td>
          													<div className="flex items-center file-name-icon">
          														<a href="/company-details" className="border rounded-full avatar avatar-md">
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
          												<td><h6><a href="/leads-details">Adams</a></h6></td>
          												<td>
          													<div className="flex items-center file-name-icon">
          														<a href="/company-details" className="border rounded-full avatar avatar-md">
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
          												<td><h6><a href="/leads-details">Schumm</a></h6></td>
          												<td>
          													<div className="flex items-center file-name-icon">
          														<a href="/company-details" className="border rounded-full avatar avatar-md">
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
          												<td><h6><a href="/leads-details">Wisozk</a></h6></td>
          												<td>
          													<div className="flex items-center file-name-icon">
          														<a href="/company-details" className="border rounded-full avatar avatar-md">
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
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h6>Deals by Stage</h6>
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
          						<div className="card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h6>Recent Activities</h6>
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
          										<p className="mb-1 font-medium text-gray-9"><a href="/activity" className="flex items-center">Meeting With 
          											<img src="/assets/img/users/user-58.jpg" className="mx-2 rounded-full avatar avatar-sm" alt="Img" />Abraham</a>
          										</p>
          										<span>09:25 PM</span>
          									</div>
          								</div>
          							</div>
          						</div>
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h6>Leads by Source</h6>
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
          						<div className="card">
          							<div className="card-header">
          								<div className="flex-wrap flex items-center justify-between row-gap-2">
          									<h5>Recently Created Companies</h5>
          									<div className="mb-2 dropdown">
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
          							<div className="p-0 card-body">
          								<div className="table-responsive">	
          									<table className="mb-0 table table-nowrap">
          										<thead>
          											<tr>
          												<th>Company Name</th>
          												<th>Email</th>
          												<th>Phone</th>
          												<th>Created at</th>
          											</tr>
          										</thead>
          										<tbody>
          											<tr>
          												<td>
          													<div className="flex items-center file-name-icon">
          														<a href="/company-details" className="border rounded-full avatar avatar-md">
          															<img src="/assets/img/company/company-01.svg" className="img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="/company-details">BrightWave Innovations</a></h6>
          														</div>
          													</div>
          												</td>
          												<td>darlee@example.com	</td>
          												<td>(163) 2459 315</td>
          												<td>14 Jan 2024</td>
          											</tr>
          											<tr>
          												<td>
          													<div className="flex items-center file-name-icon">
          														<a href="/company-details" className="border rounded-full avatar avatar-md">
          															<img src="/assets/img/company/company-02.svg" className="img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="/company-details">Stellar Dynamics</a></h6>
          														</div>
          													</div>
          												</td>
          												<td>darlee@example.com	</td>
          												<td>(146) 1249 296	</td>
          												<td>15 Jan 2024</td>
          											</tr>
          											<tr>
          												<td>
          													<div className="flex items-center file-name-icon">
          														<a href="/company-details" className="border rounded-full avatar avatar-md">
          															<img src="/assets/img/company/company-03.svg" className="img-fluid" alt="img" />
          														</a>
          														<div className="ms-2">
          															<h6 className="font-medium"><a href="/company-details">Quantum Nexus</a></h6>
          														</div>
          													</div>
          												</td>
          												<td>jessica@example.com</td>
          												<td>(148) 1229 235</td>
          												<td>17 Jan 2024</td>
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
