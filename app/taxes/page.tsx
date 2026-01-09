import { MainWrapper } from "@/components/layout/main-wrapper";

export default function TaxesPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
                          
                          <div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
                              <div className="my-auto mb-2">
                                  <h2 className="mb-1">Taxes</h2>
                                  <nav>
                                      <ol className="mb-0 breadcrumb">
                                          <li className="breadcrumb-item">
                                              <a href="/dashboard"><i className="ti ti-smart-home"></i></a>
                                          </li>
                                          <li className="breadcrumb-item">
                                              HR
                                          </li>
                                          <li className="breadcrumb-item active" aria-current="page">Taxes</li>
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
                                  <div className="mb-2">
                                      <a href="#" data-bs-toggle="modal" data-bs-target="#add_tax" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Tax</a>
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
                                  <h5>Tax List</h5>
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
          									Taxes List
          								</a>
                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                              <li>
                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">VAT</a>
                                              </li>
                                              <li>
                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">GST</a>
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
                                                  <th>Tax Name</th>
                                                  <th>Tax Percentage(%)</th>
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
                                                      <div className="flex items-center">
                                                          <h6 className="me-2 text-sm font-medium text-gray-9">VAT</h6>
                                                          <a href="#" className="text-blue-600" data-bs-toggle="tooltip" data-bs-placement="right" title="Comprehensive tax on the supply of goods and services.">
                                                              <i className="ti ti-info-circle"></i>
                                                          </a>
                                                      </div>
                                                  </td>
                                                  <td>20%</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span> Active
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Active</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>Inactive</a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_tax"><i className="ti ti-edit"></i></a>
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
                                                      <div className="flex items-center">
                                                          <h6 className="me-2 text-sm font-medium text-gray-9">GST</h6>
                                                          <a href="#" className="text-blue-600" data-bs-toggle="tooltip" data-bs-placement="right" title="Comprehensive tax on the supply of goods and services.">
                                                              <i className="ti ti-info-circle"></i>
                                                          </a>
                                                      </div>
                                                  </td>
                                                  <td>18%</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span> Active
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Active</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>Inactive</a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_tax"><i className="ti ti-edit"></i></a>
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
                                                      <div className="flex items-center">
                                                          <h6 className="me-2 text-sm font-medium text-gray-9">Income Tax</h6>
                                                          <a href="#" className="text-blue-600" data-bs-toggle="tooltip" data-bs-placement="right" title="Comprehensive tax on the supply of goods and services.">
                                                              <i className="ti ti-info-circle"></i>
                                                          </a>
                                                      </div>
                                                  </td>
                                                  <td>30%</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span> Inactive
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Active</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>Inactive</a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_tax"><i className="ti ti-edit"></i></a>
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
                                                      <div className="flex items-center">
                                                          <h6 className="me-2 text-sm font-medium text-gray-9">Corporate Tax</h6>
                                                          <a href="#" className="text-blue-600" data-bs-toggle="tooltip" data-bs-placement="right" title="Comprehensive tax on the supply of goods and services.">
                                                              <i className="ti ti-info-circle"></i>
                                                          </a>
                                                      </div>
                                                  </td>
                                                  <td>25%</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span> Inactive
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Active</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>Inactive</a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_tax"><i className="ti ti-edit"></i></a>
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
