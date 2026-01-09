import { MainWrapper } from "@/components/layout/main-wrapper";

export default function BlogTagsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Blog Tags</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Content
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Blog Tags</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
                                  <div className="mb-2">
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_blog-tags" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Tag</a>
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
          						<h5>Blog Tags List</h5>
          						<div className="flex-wrap flex items-center my-xl-auto right-content row-gap-3">
          							<div className="me-3">
          								<div className="relative input-icon-end">
          									<input type="text" className="form-control date-range bookingrange" placeholder="dd/mm/yyyy - dd/mm/yyyy" />
          									<span className="input-icon-addon">
          										<i className="ti ti-chevron-down"></i>
          									</span>
          								</div>
          							</div>
          							<div className="dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Sort By : Last 7 Days
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">15 Jan 2024</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">25 Jan 2024</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">22 Feb 2024</a>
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
          										<th>Tag</th>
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
                                                  <td className="text-gray-900">hrms</td>
          										<td>12 Sep 2024</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_blog-tags"><i className="ti ti-edit"></i></a>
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
                                                  <td className="text-gray-900">recruitment</td>
          										<td>24 Oct 2024</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_blog-tags"><i className="ti ti-edit"></i></a>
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
                                                  <td className="text-gray-900">hrtech</td>
          										<td>18 Feb 2024</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_blog-tags"><i className="ti ti-edit"></i></a>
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
                                                  <td className="text-gray-900">hrmsfuture</td>
          										<td>17 Oct 2024</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_blog-tags"><i className="ti ti-edit"></i></a>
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
                                                  <td className="text-gray-900">datasecurity</td>
          										<td>20 Jul 2024</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_blog-tags"><i className="ti ti-edit"></i></a>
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
                                                  <td className="text-gray-900">hrsoftware</td>
          										<td>10 Apr 2024</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_blog-tags"><i className="ti ti-edit"></i></a>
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
                                                  <td className="text-gray-900">htrrends</td>
          										<td>29 Aug 2024</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_blog-tags"><i className="ti ti-edit"></i></a>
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
                                                  <td className="text-gray-900">hrmsbenefits</td>
          										<td>22 Feb 2024</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_blog-tags"><i className="ti ti-edit"></i></a>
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
                                                  <td className="text-gray-900">hrmstools</td>
          										<td>03 Nov 2024</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_blog-tags"><i className="ti ti-edit"></i></a>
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
                                                  <td className="text-gray-900">hrtechinnovation</td>
          										<td>17 Dec 2024</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_blog-tags"><i className="ti ti-edit"></i></a>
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
