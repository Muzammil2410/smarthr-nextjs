import { MainWrapper } from "@/components/layout/main-wrapper";

export default function ApiKeysPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">API Keys</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Content
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">API Keys</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
                                  
          						<div className="mb-2">
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_key" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Key</a>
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
          						<h5>API Keys List</h5>
          						<div className="flex-wrap flex items-center my-xl-auto right-content row-gap-3">
          							
          							<div className="me-3 dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Select Status
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Success</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Rejected</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Warning</a>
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
          										<th>Service Name</th>
          										<th>Created By</th>
          										<th>API Key</th>
          										<th>Status</th>
          										<th>Created Date</th>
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
                                                  <td>Paytm</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-32.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Anthony Lewis</a></h6>
          												</div>
          											</div>
          										</td>
                                                  <td>
                                                      <div className="flex items-center">
                                                          <p className="me-2 mb-0">paytm1234567890abcdef</p>
                                                          <span><i className="ti ti-clipboard"></i></span>
                                                      </div>
                                                  </td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Success
          											</span>
          										</td>
          										<td>14 Jan 2024</td>										
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_key"><i className="ti ti-edit"></i></a>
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
                                                  <td>Paytm</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-09.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Brian Villalobos</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
                                                      <div className="flex items-center">
                                                          <p className="me-2 mb-0">paytm1234567890abcdef</p>
                                                          <span><i className="ti ti-clipboard"></i></span>
                                                      </div>
                                                  </td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-danger badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Rejected
          											</span>
          										</td>
          										<td>21 Jan 2024</td>										
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_key"><i className="ti ti-edit"></i></a>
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
                                                  <td>Paytm</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-01.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Harvey Smith</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
                                                      <div className="flex items-center">
                                                          <p className="me-2 mb-0">paytm1234567890abcdef</p>
                                                          <span><i className="ti ti-clipboard"></i></span>
                                                      </div>
                                                  </td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Success
          											</span>
          										</td>
          										<td>20 Feb 2024</td>										
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_key"><i className="ti ti-edit"></i></a>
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
                                                  <td>Paytm</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-33.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Stephan Peralt</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
                                                      <div className="flex items-center">
                                                          <p className="me-2 mb-0">paytm1234567890abcdef</p>
                                                          <span><i className="ti ti-clipboard"></i></span>
                                                      </div>
                                                  </td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Success
          											</span>
          										</td>
          										<td>15 Mar 2024</td>										
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_key"><i className="ti ti-edit"></i></a>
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
                                                  <td>Paytm</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-34.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Doglas Martini</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
                                                      <div className="flex items-center">
                                                          <p className="me-2 mb-0">paytm1234567890abcdef</p>
                                                          <span><i className="ti ti-clipboard"></i></span>
                                                      </div>
                                                  </td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-warning badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Warning
          											</span>
          										</td>
          										<td>12 Apr 2024</td>										
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_key"><i className="ti ti-edit"></i></a>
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
                                                  <td>Paytm</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-02.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Linda Ray</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
                                                      <div className="flex items-center">
                                                          <p className="me-2 mb-0">paytm1234567890abcdef</p>
                                                          <span><i className="ti ti-clipboard"></i></span>
                                                      </div>
                                                  </td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Success
          											</span>
          										</td>
          										<td>20 Apr 2024</td>										
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_key"><i className="ti ti-edit"></i></a>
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
                                                  <td>Paytm</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-35.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Elliot Murray</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
                                                      <div className="flex items-center">
                                                          <p className="me-2 mb-0">paytm1234567890abcdef</p>
                                                          <span><i className="ti ti-clipboard"></i></span>
                                                      </div>
                                                  </td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-warning badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Warning
          											</span>
          										</td>
          										<td>06 Jul 2024</td>										
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_key"><i className="ti ti-edit"></i></a>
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
                                                  <td>Paytm</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-36.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Rebecca Smtih</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
                                                      <div className="flex items-center">
                                                          <p className="me-2 mb-0">paytm1234567890abcdef</p>
                                                          <span><i className="ti ti-clipboard"></i></span>
                                                      </div>
                                                  </td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-danger badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Rejected
          											</span>
          										</td>
          										<td>02 Sep 2024</td>										
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_key"><i className="ti ti-edit"></i></a>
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
                                                  <td>Paytm</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-37.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Connie Waters</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
                                                      <div className="flex items-center">
                                                          <p className="me-2 mb-0">paytm1234567890abcdef</p>
                                                          <span><i className="ti ti-clipboard"></i></span>
                                                      </div>
                                                  </td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Success
          											</span>
          										</td>
          										<td>15 Nov 2024</td>										
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_key"><i className="ti ti-edit"></i></a>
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
                                                  <td>Paytm</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-38.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Lori Broaddus</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
                                                      <div className="flex items-center">
                                                          <p className="me-2 mb-0">paytm1234567890abcdef</p>
                                                          <span><i className="ti ti-clipboard"></i></span>
                                                      </div>
                                                  </td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Success
          											</span>
          										</td>
          										<td>10 Dec 2024</td>										
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_key"><i className="ti ti-edit"></i></a>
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
