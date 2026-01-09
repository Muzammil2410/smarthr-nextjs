import { MainWrapper } from "@/components/layout/main-wrapper";

export default function SubscriptionPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Subscription</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Superadmin
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Subscription</li>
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
          						<div className="head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          
          				<div className="row">
          					<div className="flex col-xl-3 col-md-6">
          						<div className="flex-1 card">
          							<div className="card-body">
          								<div className="pb-3 mb-3 border-b">
          									<div className="items-center row">
          										<div className="col-7">
          											<div>
          												<span className="mb-1 text-sm font-normal truncate">Total Transaction</span>
          												<h5>$5,340</h5>
          											</div>
          										</div>
          										<div className="col-5">
          											<div>
          												<span className="subscription-line-1" data-width="100%">6,2,8,4,3,8,1,3,6,5,9,2,8,1,4,8,9,8,2,1</span>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="flex">
          									<p className="text-xs font-normal flex items-center truncate">
          										<span className="me-1 text-primary text-xs flex items-center">
          										<i className="me-1 ti ti-arrow-wave-right-up"></i>+19.01%</span>from
          										last week
          									</p>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="flex col-xl-3 col-md-6">
          						<div className="flex-1 card">
          							<div className="card-body">
          								<div className="pb-3 mb-3 border-b">
          									<div className="items-center row">
          										<div className="col-7">
          											<div>
          												<span className="mb-1 text-sm font-normal truncate">Total Subscribers</span>
          												<h5>600</h5>
          											</div>
          										</div>
          										<div className="col-5">
          											<div>
          												<span className="subscription-line-2" data-width="100%">6,2,8,4,3,8,1,3,6,5,9,2,8,1,4,8,9,8,2,1</span>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="flex">
          									<p className="text-xs font-normal flex items-center truncate">
          										<span className="me-1 text-primary text-xs flex items-center">
          										<i className="me-1 ti ti-arrow-wave-right-up"></i>+19.01%</span>from
          										last week
          									</p>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="flex col-xl-3 col-md-6">
          						<div className="flex-1 card">
          							<div className="card-body">
          								<div className="pb-3 mb-3 border-b">
          									<div className="items-center row">
          										<div className="col-7">
          											<div>
          												<span className="mb-1 text-sm font-normal truncate">Active Subscribers</span>
          												<h5>560</h5>
          											</div>
          										</div>
          										<div className="col-5">
          											<div>
          												<span className="subscription-line-3" data-width="100%">6,2,8,4,3,8,1,3,6,5,9,2,8,1,4,8,9,8,2,1</span>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="flex">
          									<p className="text-xs font-normal flex items-center truncate">
          										<span className="me-1 text-primary text-xs flex items-center">
          										<i className="me-1 ti ti-arrow-wave-right-up"></i>+19.01%</span>from
          										last week
          									</p>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="flex col-xl-3 col-md-6">
          						<div className="flex-1 card">
          							<div className="card-body">
          								<div className="pb-3 mb-3 border-b">
          									<div className="items-center row">
          										<div className="col-7">
          											<div>
          												<span className="mb-1 text-sm font-normal truncate">Expired Subscribers</span>
          												<h5>40</h5>
          											</div>
          										</div>
          										<div className="col-5">
          											<div>
          												<span className="subscription-line-4" data-width="100%">6,2,8,4,3,8,1,3,6,5,9,2,8,1,4,8,9,8,2,1</span>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="flex">
          									<p className="text-xs font-normal flex items-center truncate">
          										<span className="me-1 text-primary text-xs flex items-center">
          										<i className="me-1 ti ti-arrow-wave-right-up"></i>+19.01%</span>from
          										last week
          									</p>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Subscription List</h5>
          						<div className="flex-wrap flex items-center my-xl-auto right-content row-gap-3">
          							<div className="me-3">
          								<div className="relative input-icon-end">
          									<input type="text" className="form-control date-range bookingrange" placeholder="dd/mm/yyyy - dd/mm/yyyy" />
          									<span className="input-icon-addon">
          										<i className="ti ti-chevron-down"></i>
          									</span>
          								</div>
          							</div>
          							<div className="me-3 dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Select Plan
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Advanced (Monthly)</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Basic (Yearly)</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Enterprise (Monthly)</a>
          									</li>
          								</ul>
          							</div>
          							<div className="me-3 dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Select Status
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Paid</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Unpaid</a>
          									</li>
          								</ul>
          							</div>
          							<div className="dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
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
          										<th>Subscriber</th>
          										<th>Plan</th>
          										<th>Billing Cycle</th>
          										<th>Payment Method</th>
          										<th>Amount</th>
          										<th>Created Date</th>
          										<th>Expiring On</th>
          										<th>Status</th>
          										<th></th>
          									</tr>
          								</thead>
          								<tbody>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border rounded-full avatar avatar-md">
          													<img src="/assets/img/company/company-01.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">BrightWave Innovations</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>Advanced (Monthly)</td>
          										<td>30 Days</td>
          										<td>Credit Card</td>
          										<td>$200</td>
          										<td>12 Sep 2024</td>
          										<td>11 Oct 2024</td>
          										<td>
          											<span className="flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Paid
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#view_invoice"><i className="ti ti-file-invoice"></i></a>
          												<a href="#" className="me-2"><i className="ti ti-download"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border rounded-full avatar avatar-md">
          													<img src="/assets/img/company/company-02.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Stellar Dynamics</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>Basic (Yearly)</td>
          										<td>365 Days</td>
          										<td>Paypal</td>
          										<td>$600</td>
          										<td>24 Oct 2024</td>
          										<td>23 Oct 2025</td>
          										<td>
          											<span className="flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Paid
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#view_invoice"><i className="ti ti-file-invoice"></i></a>
          												<a href="#" className="me-2"><i className="ti ti-download"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border rounded-full avatar avatar-md">
          													<img src="/assets/img/company/company-03.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Quantum Nexus</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>Advanced (Monthly)</td>
          										<td>30 Days</td>
          										<td>Debit Card</td>
          										<td>$200</td>
          										<td>18 Feb 2024</td>
          										<td>17 Mar 2024</td>
          										<td>
          											<span className="flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Paid
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#view_invoice"><i className="ti ti-file-invoice"></i></a>
          												<a href="#" className="me-2"><i className="ti ti-download"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border rounded-full avatar avatar-md">
          													<img src="/assets/img/company/company-04.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">EcoVision Enterprises</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>Advanced (Monthly)</td>
          										<td>30 Days</td>
          										<td>Paypal</td>
          										<td>$200</td>
          										<td>17 Oct 2024</td>
          										<td>16 Nov 2024</td>
          										<td>
          											<span className="flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Paid
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#view_invoice"><i className="ti ti-file-invoice"></i></a>
          												<a href="#" className="me-2"><i className="ti ti-download"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border rounded-full avatar avatar-md">
          													<img src="/assets/img/company/company-05.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Aurora Technologies</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>Enterprise (Monthly)</td>
          										<td>30 Days</td>
          										<td>Credit Card</td>
          										<td>$400</td>
          										<td>20 Jul 2024</td>
          										<td>19 Aug 2024</td>
          										<td>
          											<span className="flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Paid
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#view_invoice"><i className="ti ti-file-invoice"></i></a>
          												<a href="#" className="me-2"><i className="ti ti-download"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border rounded-full avatar avatar-md">
          													<img src="/assets/img/company/company-06.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">BlueSky Ventures</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>Advanced (Monthly)</td>
          										<td>30 Days</td>
          										<td>Paypal</td>
          										<td>$200</td>
          										<td>10 Apr 2024</td>
          										<td>19 Aug 2024</td>
          										<td>
          											<span className="flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Paid
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#view_invoice"><i className="ti ti-file-invoice"></i></a>
          												<a href="#" className="me-2"><i className="ti ti-download"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border rounded-full avatar avatar-md">
          													<img src="/assets/img/company/company-07.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">TerraFusion Energy</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>Enterprise (Yearly)</td>
          										<td>365 Days</td>
          										<td>Credit Card</td>
          										<td>$4800</td>
          										<td>29 Aug 2024</td>
          										<td>28 Aug 2025</td>
          										<td>
          											<span className="flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Paid
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#view_invoice"><i className="ti ti-file-invoice"></i></a>
          												<a href="#" className="me-2"><i className="ti ti-download"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border rounded-full avatar avatar-md">
          													<img src="/assets/img/company/company-08.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">UrbanPulse Design</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>Basic (Monthly)</td>
          										<td>30 Days</td>
          										<td>Credit Card</td>
          										<td>$50</td>
          										<td>22 Feb 2024</td>
          										<td>21 Mar 2024</td>
          										<td>
          											<span className="flex items-center badge badge-danger badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Unpaid
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#view_invoice"><i className="ti ti-file-invoice"></i></a>
          												<a href="#" className="me-2"><i className="ti ti-download"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border rounded-full avatar avatar-md">
          													<img src="/assets/img/company/company-09.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Nimbus Networks</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>Basic (Yearly)</td>
          										<td>365 Days</td>
          										<td>Paypal</td>
          										<td>$600</td>
          										<td>03 Nov 2024</td>
          										<td>02 Nov 2025</td>
          										<td>
          											<span className="flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Paid
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#view_invoice"><i className="ti ti-file-invoice"></i></a>
          												<a href="#" className="me-2"><i className="ti ti-download"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border rounded-full avatar avatar-md">
          													<img src="/assets/img/company/company-10.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Epicurean Delights</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>Advanced (Monthly)</td>
          										<td>30 Days</td>
          										<td>Credit Card</td>
          										<td>$200</td>
          										<td>17 Dec 2024</td>
          										<td>16 Jan 2024</td>
          										<td>
          											<span className="badge badge-success dlign-items-center badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Paid
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#view_invoice"><i className="ti ti-file-invoice"></i></a>
          												<a href="#" className="me-2"><i className="ti ti-download"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
          				<p>Designed &amp; Developed By <a href="javascript:void(0);" className="text-primary">Dreams</a></p>
          			</div>
        </div>
      </div>
    </MainWrapper>
  );
}
