import { MainWrapper } from "@/components/layout/main-wrapper";

export default function CitiesPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Cities</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Content
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Cities</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          					
          						<div className="mb-2">
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_cities" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add City</a>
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
          						<h5>Cities List</h5>
          						<div className="flex-wrap flex items-center my-xl-auto right-content row-gap-3">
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
          										<th>City Name</th>
          										<th>State Name</th>
          										<th>Country Name</th>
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
                                                      <h6 className="font-medium"><a href="#">Los Angeles</a></h6>
                                                  </td>
                                                  <td>California</td>
                                                  <td>United States</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>								
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" data-bs-toggle="modal" data-bs-target="#edit_cities" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                      <h6 className="font-medium"><a href="#">New York City</a></h6>
                                                  </td>
                                                  <td>California</td>
                                                  <td>United States</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>								
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" data-bs-toggle="modal" data-bs-target="#edit_cities" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                      <h6 className="font-medium"><a href="#">Houston</a></h6>
                                                  </td>
                                                  <td>Texas</td>
                                                  <td>United States</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>								
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" data-bs-toggle="modal" data-bs-target="#edit_cities" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                      <h6 className="font-medium"><a href="#">Munich</a></h6>
                                                  </td>
                                                  <td>Bavaria</td>
                                                  <td>Germany</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>								
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" data-bs-toggle="modal" data-bs-target="#edit_cities" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                      <h6 className="font-medium"><a href="#">Montreal</a></h6>
                                                  </td>
                                                  <td>Quebec</td>
                                                  <td>Canada</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>								
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" data-bs-toggle="modal" data-bs-target="#edit_cities" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                      <h6 className="font-medium"><a href="#">Toronto</a></h6>
                                                  </td>
                                                  <td>Ontario</td>
                                                  <td>Canada</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>								
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" data-bs-toggle="modal" data-bs-target="#edit_cities" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                      <h6 className="font-medium"><a href="#">Miami</a></h6>
                                                  </td>
                                                  <td>Florida</td>
                                                  <td>United States</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>								
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" data-bs-toggle="modal" data-bs-target="#edit_cities" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                      <h6 className="font-medium"><a href="#">Calgary</a></h6>
                                                  </td>
                                                  <td>Berlin</td>
                                                  <td>Germany</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>								
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" data-bs-toggle="modal" data-bs-target="#edit_cities" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                      <h6 className="font-medium"><a href="#">Melbourne</a></h6>
                                                  </td>
                                                  <td>Victoria</td>
                                                  <td>Australia</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>								
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" data-bs-toggle="modal" data-bs-target="#edit_cities" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                      <h6 className="font-medium"><a href="#">Johannesburg</a></h6>
                                                  </td>
                                                  <td>Gauteng</td>
                                                  <td>Egypt</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>								
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" data-bs-toggle="modal" data-bs-target="#edit_cities" className="me-2"><i className="ti ti-edit"></i></a>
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
