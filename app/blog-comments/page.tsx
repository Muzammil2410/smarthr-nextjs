import { MainWrapper } from "@/components/layout/main-wrapper";

export default function BlogCommentsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Blog Comments</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Comments
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Blog Comments</li>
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
          				
          
          			
          
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Blog Comments List</h5>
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
          										<th>Comment</th>
                                                  <th>Created Date</th>
          										<th>Review</th>
          										<th>Blog</th>
          										<th>By</th>
                                                  <th></th>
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
                                                
          										<td>Useful breakdown of HRMS evolution!</td>
                                                  <td>12 Sep 2024</td>
                                                  <td><span className="text-yellow-600">
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          										</span></td>
          										<td>The Evolution of HRMS: From Manual to Digital</td>
          										<td>Gertrude</td>
          										<td>
                                                  <div className="me-3 dropdown">
                                                      <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                         unpublish
                                                      </a>
                                                      <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">unpublish</a>
                                                          </li>
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">publish</a>
                                                          </li>
                                                         
                                                      </ul>
                                                  </div>
          									</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											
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
                                                
          										<td>Easy-to-follow HRMS guide!</td>
                                                  <td>24 Oct 2024</td>
                                                  <td><span className="text-yellow-600">
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          										</span></td>
          										<td>HRMS Implementation: A Step-by-Step Guide</td>
          										<td>Edward</td>
          										<td>
                                                  <div className="me-3 dropdown">
                                                      <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                         unpublish
                                                      </a>
                                                      <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">unpublish</a>
                                                          </li>
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">publish</a>
                                                          </li>
                                                         
                                                      </ul>
                                                  </div>
          									</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											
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
                                                
          										<td>Essential tips on HRMS data security!</td>
                                                  <td>18 Feb 2024</td>
                                                  <td><span className="text-yellow-600">
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          										</span></td>
          										<td> Data Security in HRMS: What Matters</td>
          										<td>Mark</td>
          										<td>
                                                  <div className="me-3 dropdown">
                                                      <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                         unpublish
                                                      </a>
                                                      <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">unpublish</a>
                                                          </li>
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">publish</a>
                                                          </li>
                                                         
                                                      </ul>
                                                  </div>
          									</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											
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
                                                
          										<td>Great HRMS recruitment tips</td>
                                                  <td>17 Oct 2024</td>
                                                  <td><span className="text-yellow-600">
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          										</span></td>
          										<td> Improving Recruitment with HRMS</td>
          										<td>Nidia</td>
          										<td>
                                                  <div className="me-3 dropdown">
                                                      <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                         unpublish
                                                      </a>
                                                      <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">unpublish</a>
                                                          </li>
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">publish</a>
                                                          </li>
                                                         
                                                      </ul>
                                                  </div>
          									</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											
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
                                                
          										<td>Great look at how HRMS affects culture</td>
                                                  <td>20 Jul 2024</td>
                                                  <td><span className="text-yellow-600">
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          										</span></td>
          										<td> Impact of HRMS on Company Culture</td>
          										<td>Rebecca</td>
          										<td>
                                                  <div className="me-3 dropdown">
                                                      <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                         unpublish
                                                      </a>
                                                      <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">unpublish</a>
                                                          </li>
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">publish</a>
                                                          </li>
                                                         
                                                      </ul>
                                                  </div>
          									</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											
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
                                                
          										<td>Valuable points on HRMS benefits</td>
                                                  <td>10 Apr 2024</td>
                                                  <td><span className="text-yellow-600">
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          										</span></td>
          										<td> Key Benefits of Implementing HRMS</td>
          										<td>Jimmy</td>
          										<td>
                                                  <div className="me-3 dropdown">
                                                      <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                         unpublish
                                                      </a>
                                                      <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">unpublish</a>
                                                          </li>
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">publish</a>
                                                          </li>
                                                         
                                                      </ul>
                                                  </div>
          									</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											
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
                                                
          										<td>Great points on why an HRMS is crucial</td>
                                                  <td>29 Aug 2024</td>
                                                  <td><span className="text-yellow-600">
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          										</span></td>
          										<td> Why Your Company Needs an HRMS</td>
          										<td>Richard</td>
          										<td>
                                                  <div className="me-3 dropdown">
                                                      <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                         unpublish
                                                      </a>
                                                      <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">unpublish</a>
                                                          </li>
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">publish</a>
                                                          </li>
                                                         
                                                      </ul>
                                                  </div>
          									</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											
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
                                                
          										<td>Great take on HRMS technology’s future</td>
                                                  <td>22 Feb 2024</td>
                                                  <td><span className="text-yellow-600">
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          										</span></td>
          										<td> The Future of HRMS Technology</td>
          										<td>Rachael</td>
          										<td>
                                                  <div className="me-3 dropdown">
                                                      <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                         unpublish
                                                      </a>
                                                      <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">unpublish</a>
                                                          </li>
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">publish</a>
                                                          </li>
                                                         
                                                      </ul>
                                                  </div>
          									</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											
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
                                                
          										<td>Valuable insights on scaling HR with HRMS!</td>
                                                  <td>03 Nov 2024</td>
                                                  <td><span className="text-yellow-600">
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          										</span></td>
          										<td> Scaling Your HR Operations with HRMS</td>
          										<td>Tammy</td>
          										<td>
                                                  <div className="me-3 dropdown">
                                                      <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                         unpublish
                                                      </a>
                                                      <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">unpublish</a>
                                                          </li>
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">publish</a>
                                                          </li>
                                                         
                                                      </ul>
                                                  </div>
          									</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											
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
                                                
          										<td>Useful points on how HRMS drives success</td>
                                                  <td>17 Dec 2024</td>
                                                  <td><span className="text-yellow-600">
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          											<i className="ti ti-star-filled"></i>
          										</span></td>
          										<td> How HRMS Drives Organizational Success</td>
          										<td>Judith</td>
          										<td>
                                                  <div className="me-3 dropdown">
                                                      <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                         unpublish
                                                      </a>
                                                      <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">unpublish</a>
                                                          </li>
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">publish</a>
                                                          </li>
                                                         
                                                      </ul>
                                                  </div>
          									</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											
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
