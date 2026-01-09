import { MainWrapper } from "@/components/layout/main-wrapper";

export default function ExpensesReportPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Expense Report</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									HR
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Expense Report</li>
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
          							<div className="flex col-md-6">
          								<div className="flex-1 relative card">
          									<span className="absolute start-0 bottom-0">
          										<img src="/assets/img/reports-img/total-expense.svg" alt="img" className="img-fluid" />		
          									</span>
          									<div className="card-body">
          										<div className="mb-2 flex items-center justify-between">
          											<div>
          												<span className="mb-1 text-sm font-normal truncate">Total Expense</span>
          												<h5>$45,221</h5>
          											</div>
          											<a href="#" className="border avatar avatar-md avatar-rounded bg-transparent-primary border-primary">
          												<span className="text-primary"><i className="ti ti-brand-shopee"></i></span>
          											</a>
          										</div>
          										<p className="text-xs font-normal flex items-center truncate">
          											<span className="me-1 text-green-600 text-xs flex items-center">
          												<i className="me-1 ti ti-arrow-wave-right-up"></i>+20.01% 
          											</span> from last week
          										</p>
          									</div>
          								</div>
          							</div>
          							<div className="flex col-md-6">
          								<div className="flex-1 relative card">
          									<span className="absolute start-0 bottom-0">
          										<img src="/assets/img/reports-img/approved-expense.svg" alt="img" className="img-fluid" />		
          									</span>
          									<div className="card-body">
          										<div className="mb-2 flex items-center justify-between">
          											<div>
          												<span className="mb-1 text-sm font-normal truncate">Approved Expense</span>
          												<h5>$45,221</h5>
          											</div>
          											<a href="#" className="border avatar avatar-md avatar-rounded bg-transparent-success border-success">
          												<span className="text-green-600"><i className="ti ti-brand-shopee"></i></span>
          											</a>
          										</div>
          										<p className="text-xs font-normal flex items-center truncate">
          											<span className="me-1 text-green-600 text-xs flex items-center">
          												<i className="me-1 ti ti-arrow-wave-right-up"></i>+17.01% 
          											</span> from last week
          										</p>
          									</div>
          								</div>
          							</div>
          							<div className="flex col-md-6">
          								<div className="flex-1 relative card">
          									<span className="absolute start-0 bottom-0">
          										<img src="/assets/img/reports-img/pending-expense.svg" alt="img" className="img-fluid" />		
          									</span>
          									<div className="card-body">
          										<div className="mb-2 flex items-center justify-between">
          											<div>
          												<span className="mb-1 text-sm font-normal truncate">Net Pay</span>
          												<h5>$45,221,45</h5>
          											</div>
          											<a href="#" className="border avatar avatar-md avatar-rounded bg-transparent-skyblue border-skyblue">
          												<span className="text-skyblue"><i className="ti ti-brand-shopee"></i></span>
          											</a>
          										</div>
          										<p className="text-xs font-normal flex items-center truncate">
          											<span className="me-1 text-green-600 text-xs flex items-center">
          												<i className="me-1 ti ti-arrow-wave-right-up"></i>+10.13% 
          											</span> from last week
          										</p>
          									</div>
          								</div>
          							</div>
          							<div className="flex col-md-6">
          								<div className="flex-1 relative card">
          									<span className="absolute start-0 bottom-0">
          										<img src="/assets/img/reports-img/reject-expense.svg" alt="img" className="img-fluid" />		
          									</span>
          									<div className="card-body">
          										<div className="mb-2 flex items-center justify-between">
          											<div>
          												<span className="mb-1 text-sm font-normal truncate">Allowances</span>
          												<h5>$45,221,45</h5>
          											</div>
          											<a href="#" className="border avatar avatar-md avatar-rounded bg-transparent-danger border-danger">
          												<span className="text-red-600"><i className="ti ti-brand-shopee"></i></span>
          											</a>
          										</div>
          										<p className="text-xs font-normal flex items-center truncate">
          											<span className="me-1 text-red-600 text-xs flex items-center">
          												<i className="me-1 ti ti-arrow-wave-right-up"></i>-10.17% 
          											</span> from last week
          										</p>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-xl-6">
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
          								<div id="expense-analysis"></div>
          							</div>
          						</div>
          					</div>
          					
          					 
          				</div>
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Expense List</h5>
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
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">$3800</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">$4500</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">$3400</a>
          									</li>
          								</ul>
          							</div>
          							<div className="me-3 dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Payment Type
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Cash</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Cheque</a>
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
          										<th>Expense Name</th>
          										<th>Date</th>
          										<th>Payment Method</th>
          										<th>Amount</th>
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
          											<h6 className="text-sm font-medium">Online Course</h6>
          										</td>
          										<td>14 Jan 2024</td>
          										<td>Cash</td>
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
          											<h6 className="text-sm font-medium">Travel</h6>
          										</td>
          										<td>20 Feb 2024</td>
          										<td>Cheque</td>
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
          											<h6 className="text-sm font-medium">Office Supplies</h6>
          										</td>
          										<td>15 Mar 2024</td>
          										<td>Cash</td>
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
          											<h6 className="text-sm font-medium">Welcome Kit</h6>
          										</td>
          										<td>12 Apr 2024</td>
          										<td>Cheque</td>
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
          											<h6 className="text-sm font-medium">Equipment</h6>
          										</td>
          										<td>20 Apr 2024</td>
          										<td>Cheque</td>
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
          											<h6 className="text-sm font-medium">Miscellaneous</h6>
          										</td>
          										<td>06 Jul 2024</td>
          										<td>Cash</td>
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
          											<h6 className="text-sm font-medium">Payroll</h6>
          										</td>
          										<td>02 Sep 2024</td>
          										<td>Cheque</td>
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
          											<h6 className="text-sm font-medium">Cafeteria</h6>
          										</td>
          										<td>15 Nov 2024</td>
          										<td>Cash</td>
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
          											<h6 className="text-sm font-medium">Cleaning Supplies</h6>
          										</td>
          										<td>10 Dec 2024</td>
          										<td>Cheque</td>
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
