import { MainWrapper } from "@/components/layout/main-wrapper";

export default function BudgetsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Budgets</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									HR
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Budgets</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="mb-2">
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_budgets" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Budget</a>
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Budget List</h5>
          						<div className="flex-wrap flex items-center my-xl-auto right-content row-gap-3">
          							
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
          										<th>Budget Title</th>
          										<th>Budget Type</th>
          										<th>Start Date</th>
          										<th>End Date</th>
          										<th>Total Revenue</th>
          										<th>Total Expense</th>
          										<th>Tax Amount</th>
          										<th>Budget Amount</th>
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
          											<h6 className="font-medium"><a href="javascript:void(0);">Office Supplies</a></h6>
          										</td>
          										<td>
          											Category
                                                  </td>
          										<td>
          											14 Jan 2024
          										</td>
          										<td>
          											13 Nov 2024
          										</td>
          										<td>
          											250000
          										</td>
          										<td>
          											150000
          										</td>
          										<td>
          											10000
          										</td>
          										<td>
          											90000
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_budgets"><i className="ti ti-edit"></i></a>
          												<a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
          											<h6 className="font-medium"><a href="javascript:void(0);">Recruitment</a></h6>
          										</td>
          										<td>
          											Category
                                                  </td>
          										<td>
          											21 Jan 2024
          										</td>
          										<td>
          											20 Nov 2024
          										</td>
          										<td>
          											300000
          										</td>
          										<td>
          											200000
          										</td>
          										<td>
          											15000
          										</td>
          										<td>
          											85000
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_budgets"><i className="ti ti-edit"></i></a>
          												<a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
          											<h6 className="font-medium"><a href="javascript:void(0);">Tender</a></h6>
          										</td>
          										<td>
          											Project
                                                  </td>
          										<td>
          											10 Feb 2024
          										</td>
          										<td>
          											08 Dec 2024
          										</td>
          										<td>
          											200000
          										</td>
          										<td>
          											170000
          										</td>
          										<td>
          											5000
          										</td>
          										<td>
          											25000
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_budgets"><i className="ti ti-edit"></i></a>
          												<a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
          											<h6 className="font-medium"><a href="javascript:void(0);">Salary 2024</a></h6>
          										</td>
          										<td>
          											Category
                                                  </td>
          										<td>
          											18 Feb 2024
          										</td>
          										<td>
          											16 Dec 2024
          										</td>
          										<td>
          											300000
          										</td>
          										<td>
          											200000
          										</td>
          										<td>
          											15000
          										</td>
          										<td>
          											85000
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_budgets"><i className="ti ti-edit"></i></a>
          												<a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
