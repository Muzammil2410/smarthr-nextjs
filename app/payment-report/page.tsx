import { MainWrapper } from "@/components/layout/main-wrapper";

export default function PaymentReportPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Payment Report</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									HR
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Payment Report</li>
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
          
          					
          					<div className="flex col-xl-6">
          						<div className="flex-1 row">
          							<div className="flex col-lg-6 col-md-6">
          								<div className="flex-1 card">
          									<div className="card-body">
          										<div
          											className="flex-wrap pb-2 flex items-center justify-between border-b">
          											<div className="overflow-hidden flex items-center flex-col">
          												<div>
          													<div>
          														<span className="mb-1 text-sm font-normal truncate">Total
          															Payments</span>
          														<h5>$45,221,45</h5>
          													</div>
          												</div>
          											</div>
          											<div className="flex-wrap flex justify-between items-center">
          												<a href="#"
          													className="border avatar avatar-md br-5 payment-report-icon bg-transparent-primary border-primary">
          													<span className="text-primary"><i
          															className="ti ti-currency-dollar"></i></span>
          												</a>
          
          											</div>
          										</div>
          										<div className="mt-2 flex justify-center">
          											<p className="text-xs font-normal flex items-center truncate"><span
          													className="me-1 text-green-600 text-xs flex items-center"><i
          														className="me-1 ti ti-arrow-wave-right-up"></i>+20.01%</span>from
          												last week</p>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="flex col-lg-6 col-md-6">
          								<div className="flex-1 card">
          									<div className="card-body">
          										<div
          											className="flex-wrap pb-2 flex items-center justify-between border-b">
          											<div className="overflow-hidden flex items-center flex-col">
          												<div>
          													<div>
          														<span className="mb-1 text-sm font-normal truncate">Pending
          															Payments</span>
          														<h5>$45,221,45</h5>
          													</div>
          												</div>
          											</div>
          											<div className="flex-wrap flex justify-between items-center">
          												<a href="#"
          													className="border avatar avatar-md br-5 payment-report-icon bg-transparent-skyblue border-skyblue">
          													<span className="text-skyblue"><i
          															className="ti ti-currency-dollar"></i></span>
          												</a>
          
          											</div>
          										</div>
          										<div className="mt-2 flex justify-center">
          											<p className="text-xs font-normal flex items-center truncate"><span
          													className="me-1 text-green-600 text-xs flex items-center"><i
          														className="me-1 ti ti-arrow-wave-right-up"></i>+20.01%</span> from
          												last week</p>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="flex col-lg-6 col-md-6">
          								<div className="flex-1 card">
          									<div className="card-body">
          										<div
          											className="flex-wrap pb-2 flex items-center justify-between border-b">
          											<div className="overflow-hidden flex items-center flex-col">
          												<div>
          													<div>
          														<span className="mb-1 text-sm font-normal truncate">Failed
          															Payments</span>
          														<h5>$10,470</h5>
          													</div>
          												</div>
          											</div>
          											<div className="flex-wrap flex justify-between items-center">
          												<a href="#"
          													className="border avatar avatar-md br-5 payment-report-icon bg-transparent-danger border-danger">
          													<span className="text-red-600"><i
          															className="ti ti-currency-dollar"></i></span>
          												</a>
          
          											</div>
          										</div>
          										<div className="mt-2 flex justify-center">
          											<p className="text-xs font-normal flex items-center truncate"><span
          													className="me-1 text-red-600 text-xs flex items-center"><i
          														className="me-1 ti ti-arrow-wave-right-up"></i>+20.01%</span> from
          												last week</p>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="flex col-lg-6 col-md-6">
          								<div className="flex-1 card">
          									<div className="card-body">
          										<div
          											className="flex-wrap pb-2 flex items-center justify-between border-b">
          											<div className="overflow-hidden flex items-center flex-col">
          												<div>
          													<div>
          														<span className="mb-1 text-sm font-normal truncate">Payment Success
          															Rate</span>
          														<h5>90%</h5>
          													</div>
          												</div>
          											</div>
          											<div className="flex-wrap flex justify-between items-center">
          												<a href="#"
          													className="border avatar avatar-md br-5 payment-report-icon bg-pink-transparent border-pink">
          													<span className="text-pink"><i className="ti ti-currency-dollar"></i></span>
          												</a>
          
          											</div>
          										</div>
          										<div className="mt-2 flex justify-center">
          											<p className="text-xs font-normal flex items-center truncate"><span
          													className="me-1 text-green-600 text-xs flex items-center"><i
          														className="me-1 ti ti-arrow-wave-right-up"></i>+20.01%</span> from
          												last week</p>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          
          					</div>
          					
          
          					
          					<div className="flex col-xl-6">
          						<div className="flex-1 card">
          							<div className="border-0 card-header">
          								<div className="flex-wrap flex justify-between items-center row-gap-2">
          									<div className="flex items-center">
          										<span className="me-2"><i className="text-red-600 ti ti-chart-donut"></i></span>
          										<h5>Payments By Payment Methods </h5>
          									</div>
          									<div className="dropdown">
          										<a href="javascript:void(0);"
          											className="text-xs inline-flex items-center dropdown-toggle btn btn-sm btn-white"
          											data-bs-toggle="dropdown">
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
          							<div className="pt-0 flex items-center justify-between card-body">
          								<div className="items-center row">
          									<div className="col-md-6">
          										<div className="relative payment-total">
          											<div id="payment-report" ></div>
          										<div className="payment-total-content">
          											<span className="font-bold display-3 fs-24 text-skyblue">+14%</span>
          											<p className="text-base font-normal">vs last year</p>
          										</div>
          										</div>
          									</div>
          									<div className="col-md-6">
          										<div className="row gy-4">
          											<div className="col-md-6">
          												<h6 className="mb-1 text-base font-normal text-gray-5 side-badge">Paypal</h6>
          												<h5 className="text-xl font-bold">$54,071 </h5>
          											</div>
          											<div className="col-md-6">
          												<h6 className="mb-1 text-base font-normal text-gray-5 side-badge-pink"> Debit Card</h6>
          												<h5 className="text-xl font-bold">$54,071 </h5>
          											</div>
          											<div className="col-md-6">
          												<h6 className="mb-1 text-base font-normal text-gray-5 side-badge-purple"> Bank Transfer</h6>
          												<h5 className="text-xl font-bold">$32,210  </h5>
          											</div>
          											<div className="col-md-6">
          												<h6 className="mb-1 text-base font-normal text-gray-5 side-badge-warning"> Credit Card</h6>
          												<h5 className="text-xl font-bold">$32,210 </h5>
          											</div>
          										</div>
          									</div>
          								</div>
          								
          
          							</div>
          						</div>
          					</div>
          					
          
          
          				</div>
          
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Payment List</h5>
          						<div className="flex-wrap flex items-center my-xl-auto right-content row-gap-3">
          							<div className="me-3">
          								<div className="relative input-icon-end">
          									<input type="text" className="form-control date-range bookingrange"
          										placeholder="dd/mm/yyyy - dd/mm/yyyy" />
          									<span className="input-icon-addon">
          										<i className="ti ti-chevron-down"></i>
          									</span>
          								</div>
          							</div>
          							<div className="me-3 dropdown">
          								<a href="javascript:void(0);"
          									className="inline-flex items-center dropdown-toggle btn btn-white"
          									data-bs-toggle="dropdown">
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
          								<a href="javascript:void(0);"
          									className="inline-flex items-center dropdown-toggle btn btn-white"
          									data-bs-toggle="dropdown">
          									Payment Type
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Paypal</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Cash</a>
          									</li>
          								</ul>
          							</div>
          							<div className="dropdown">
          								<a href="javascript:void(0);"
          									className="inline-flex items-center dropdown-toggle btn btn-white"
          									data-bs-toggle="dropdown">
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
          										<th>Payment Type</th>
          										<th>Paid Date</th>
          										<th>Paid Amount</th>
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
          											<a href="/invoice-details" className="link-default">Inv-001</a>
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
          											Paypal
          										</td>
          										<td>
          											15 Jan 2024
          										</td>
          										<td>
          											$3000
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<a href="/invoice-details" className="link-default">Inv-002</a>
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
          											Paypal
          										</td>
          										<td>
          											25 Jan 2024
          										</td>
          										<td>
          											$2500
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<a href="/invoice-details" className="link-default">Inv-003</a>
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
          											Paypal
          										</td>
          										<td>
          											22 Feb 2024
          										</td>
          										<td>
          											$2800
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<a href="/invoice-details" className="link-default">Inv-004</a>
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
          											Paypal
          										</td>
          										<td>
          											15 Mar 2024
          										</td>
          										<td>
          											$3300
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<a href="/invoice-details" className="link-default">Inv-005</a>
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
          											Paypal
          										</td>
          										<td>
          											16 Apr 2024
          										</td>
          										<td>
          											$3600
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<a href="/invoice-details" className="link-default">Inv-006</a>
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
          											Paypal
          										</td>
          										<td>
          											21 Apr 2024
          										</td>
          										<td>
          											$2000
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<a href="/invoice-details" className="link-default">Inv-007</a>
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
          											Paypal
          										</td>
          										<td>
          											06 Jul 2024
          										</td>
          										<td>
          											$3400
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<a href="/invoice-details" className="link-default">Inv-008</a>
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
          											Paypal
          										</td>
          										<td>
          											04 Sep 2024
          										</td>
          										<td>
          											$4000
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<a href="/invoice-details" className="link-default">Inv-009</a>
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
          											Paypal
          										</td>
          										<td>
          											15 Nov 2024
          										</td>
          										<td>
          											$4500
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<a href="/invoice-details" className="link-default">Inv-010</a>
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
          											Paypal
          										</td>
          										<td>
          											11 Dec 2024
          										</td>
          										<td>
          											$3800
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
