import { MainWrapper } from "@/components/layout/main-wrapper";

export default function InvoiceReportPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Invoice Report</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									HR
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Invoice Report</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="mb-2">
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
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          				<div className="row">
          
          					
          					<div className="flex col-xl-7">
          						<div className="flex-1 row">
          							<div className="flex col-lg-6 col-md-6">
          								<div className="flex-1 card invoice-report">
          									<span className="invoice-report-badge">
          									</span>
          									<div className="flex-wrap flex items-center justify-between card-body">
          										<div className="overflow-hidden flex items-center flex-col">
          											<div>
          												<div>
          													<span className="mb-1 text-sm font-normal truncate">Total Invoice</span>
          													<h5>600</h5>
          												</div>		
          											</div>
          										</div>
          										<div className="flex-wrap flex justify-between items-center">
          											<span className="me-3 badge badge-sm badge-success">+19.01%</span>
          											<a href="#" className="border avatar avatar-md br-10 bg-transparent-primary border-primary">
          												<span className="text-primary"><i className="ti ti-file-invoice"></i></span>
          											</a>
          											
          										</div>
          										
          									</div>
          								</div>
          							</div>
          							<div className="flex col-lg-6 col-md-6">
          								<div className="flex-1 card invoice-report">
          									<span className="invoice-report-badge-warning">
          									</span>
          									<div className="flex-wrap flex items-center justify-between card-body">
          										<div className="overflow-hidden flex items-center flex-col">
          											<div>
          												<div>
          													<span className="mb-1 text-sm font-normal truncate">Partially Paid</span>
          													<h5>80</h5>
          												</div>		
          											</div>
          										</div>
          										<div className="flex-wrap flex justify-between items-center">
          											<span className="me-3 badge badge-sm badge-success">+19.01%</span>
          											<a href="#" className="border avatar avatar-md br-10 bg-transparent-primary border-primary">
          												<span className="text-primary"><i className="ti ti-file-invoice"></i></span>
          											</a>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="flex col-lg-6 col-md-6">
          								<div className="flex-1 card invoice-report">
          									<span className="invoice-report-badge-success">
          									</span>
          									<div className="flex-wrap flex items-center justify-between card-body">
          										<div className="overflow-hidden flex items-center flex-col">
          											<div>
          												<div>
          													<span className="mb-1 text-sm font-normal truncate">Paid Invoices</span>
          													<h5>450</h5>
          												</div>		
          											</div>
          										</div>
          										<div className="flex-wrap flex justify-between items-center">
          											<span className="me-3 badge badge-sm badge-success">+19.01%</span>
          											<a href="#" className="border avatar avatar-md br-10 bg-transparent-primary border-primary">
          												<span className="text-primary"><i className="ti ti-file-invoice"></i></span>
          											</a>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="flex col-lg-6 col-md-6">
          								<div className="flex-1 card invoice-report">
          									<span className="invoice-report-badge-purple">
          									</span>
          									<div className="flex-wrap flex items-center justify-between card-body">
          										<div className="overflow-hidden flex items-center flex-col">
          											<div>
          												<div>
          													<span className="mb-1 text-sm font-normal truncate">Overdue Invoices</span>
          													<h5>40</h5>
          												</div>		
          											</div>
          										</div>
          										<div className="flex-wrap flex justify-between items-center">
          											<span className="me-3 badge badge-sm badge-success">+19.01%</span>
          											<a href="#" className="border avatar avatar-md br-10 bg-transparent-primary border-primary">
          												<span className="text-primary"><i className="ti ti-file-invoice"></i></span>
          											</a>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="flex col-lg-6 col-md-6">
          								<div className="flex-1 card invoice-report">
          									<span className="invoice-report-badge-danger">
          									</span>
          									<div className="flex-wrap flex items-center justify-between card-body">
          										<div className="overflow-hidden flex items-center flex-col">
          											<div>
          												<div>
          													<span className="mb-1 text-sm font-normal truncate">Unpaid Invoices</span>
          													<h5>150</h5>
          												</div>		
          											</div>
          										</div>
          										<div className="flex-wrap flex justify-between items-center">
          											<span className="me-3 badge badge-sm badge-success">+19.01%</span>
          											<a href="#" className="border avatar avatar-md br-10 bg-transparent-primary border-primary">
          												<span className="text-primary"><i className="ti ti-file-invoice"></i></span>
          											</a>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="flex col-lg-6 col-md-6">
          								<div className="flex-1 card invoice-report">
          									<span className="invoice-report-badge-skyblue">
          									</span>
          									<div className="flex-wrap flex items-center justify-between card-body">
          										<div className="overflow-hidden flex items-center flex-col">
          											<div>
          												<div>
          													<span className="mb-1 text-sm font-normal truncate">Revenue</span>
          													<h5>$25,340</h5>
          												</div>		
          											</div>
          										</div>
          										<div className="flex-wrap flex justify-between items-center">
          											<span className="me-3 badge badge-sm badge-success">+19.01%</span>
          											<a href="#" className="border avatar avatar-md br-10 bg-transparent-primary border-primary">
          												<span className="text-primary"><i className="ti ti-file-invoice"></i></span>
          											</a>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          						
          					</div>
          					
          
          					
          					<div className="flex col-xl-5">
          						<div className="flex-1 card">
          							<div className="border-0 pb-0 card-header">
          								<div className="flex-wrap flex justify-between items-center">
          									<div className="flex items-center">
          										<span className="me-2"><i className="text-red-600 ti ti-chart-area-line"></i></span>
          										<h5>Expense </h5>
          									</div>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="text-xs inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          											This Year
          										</a>
          										<ul className="p-2 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">2024</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">2023</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">2022</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="py-0 card-body">
          								<div id="invoice-report"></div>
          							</div>
          						</div>
          					</div>
          					
          				</div>
          
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Invoice List</h5>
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
          									$0.00 - $00
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">$10 - $20</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">$20 - $30</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">$30 - $40</a>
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
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Sent</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Partially Paid</a>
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
          										<th>Invoice ID</th>
          										<th>Client Name</th>
          										<th>Company Name</th>
          										<th>Created Date</th>
          										<th>Due Date</th>
          										<th>Amount</th>
          										<th>Status</th>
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
          											Inv-001
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-39.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Michael Walker</a></h6>
          													<span className="text-xs font-normal">CEO</span>
          												</div>
          											</div>
          										</td>
          										<td>BrightWave Innovations</td>
          										<td>
          											14 Jan 2024
          										</td>
          										<td>
          											15 Jan 2024
          										</td>
          										<td>
          											$3000
          										</td>
          										<td>
          											<span className="badge badge-success-transparent">Paid</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											Inv-002
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-40.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Sophie Headrick</a></h6>
          													<span className="text-xs font-normal">Manager</span>
          												</div>
          											</div>
          										</td>
          										<td>Stellar Dynamics</td>
          										<td>
          											21 Jan 2024
          										</td>
          										<td>
          											25 Jan 2024
          										</td>
          										<td>
          											$2500
          										</td>
          										<td>
          											<span className="badge badge-purple-transparent">Sent</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											Inv-003
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-41.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Cameron Drake</a></h6>
          													<span className="text-xs font-normal">Director</span>
          												</div>
          											</div>
          										</td>
          										<td>Quantum Nexus</td>
          										<td>
          											20 Feb 2024
          										</td>
          										<td>
          											22 Feb 2024
          										</td>
          										<td>
          											$2800
          										</td>
          										<td>
          											<span className="badge badge-warning-transparent">Partially Paid</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											Inv-004
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-42.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Doris Crowley</a></h6>
          													<span className="text-xs font-normal">Consultant</span>
          												</div>
          											</div>
          										</td>
          										<td>EcoVision Enterprises</td>
          										<td>
          											15 Mar 2024
          										</td>
          										<td>
          											17 Mar 2024
          										</td>
          										<td>
          											$3300
          										</td>
          										<td>
          											<span className="badge badge-purple-transparent">Sent</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											Inv-005
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-43.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Thomas Bordelon</a></h6>
          													<span className="text-xs font-normal">Manager</span>
          												</div>
          											</div>
          										</td>
          										<td>Aurora Technologies</td>
          										<td>
          											12 Apr 2024
          										</td>
          										<td>
          											16 Apr 2024
          										</td>
          										<td>
          											$3600
          										</td>
          										<td>
          											<span className="badge badge-success-transparent">Paid</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											Inv-006
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-44.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Kathleen Gutierrez</a></h6>
          													<span className="text-xs font-normal">Director</span>
          												</div>
          											</div>
          										</td>
          										<td>BlueSky Ventures</td>
          										<td>
          											20 Apr 2024
          										</td>
          										<td>
          											21 Apr 2024
          										</td>
          										<td>
          											$2000
          										</td>
          										<td>
          											<span className="badge badge-warning-transparent">Partially Paid</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											Inv-007
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-45.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Bruce Wright</a></h6>
          													<span className="text-xs font-normal">CEO</span>
          												</div>
          											</div>
          										</td>
          										<td>TerraFusion Energy</td>
          										<td>
          											06 Jul 2024
          										</td>
          										<td>
          											06 Jul 2024
          										</td>
          										<td>
          											$3400
          										</td>
          										<td>
          											<span className="badge badge-purple-transparent">Sent</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											Inv-008
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-46.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Estelle Morgan</a></h6>
          													<span className="text-xs font-normal">Manager</span>
          												</div>
          											</div>
          										</td>
          										<td>UrbanPulse Design</td>
          										<td>
          											02 Sep 2024
          										</td>
          										<td>
          											04 Sep 2024
          										</td>
          										<td>
          											$4000
          										</td>
          										<td>
          											<span className="badge badge-success-transparent">Paid</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											Inv-009
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-47.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Stephen Dias</a></h6>
          													<span className="text-xs font-normal">CEO</span>
          												</div>
          											</div>
          										</td>
          										<td>Nimbus Networks</td>
          										<td>
          											15 Nov 2024
          										</td>
          										<td>
          											15 Nov 2024
          										</td>
          										<td>
          											$4500
          										</td>
          										<td>
          											<span className="badge badge-warning-transparent">Partially Paid</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											Inv-010
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-48.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Angela Thomas</a></h6>
          													<span className="text-xs font-normal">Consultant</span>
          												</div>
          											</div>
          										</td>
          										<td>Epicurean Delights</td>
          										<td>
          											10 Dec 2024
          										</td>
          										<td>
          											11 Dec 2024
          										</td>
          										<td>
          											$3800
          										</td>
          										<td>
          											<span className="badge badge-success-transparent">Paid</span>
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
