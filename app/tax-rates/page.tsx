import { MainWrapper } from "@/components/layout/main-wrapper";

export default function TaxRatesPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
                          
                          <div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
                              <div className="my-auto mb-2">
                                  <h2 className="mb-1">Settings</h2>
                                  <nav>
                                      <ol className="mb-0 breadcrumb">
                                          <li className="breadcrumb-item">
                                              <a href="/dashboard"><i className="ti ti-smart-home"></i></a>
                                          </li>
                                          <li className="breadcrumb-item">
                                              Administration
                                          </li>
                                          <li className="breadcrumb-item active" aria-current="page">Settings</li>
                                      </ol>
                                  </nav>
                              </div>
                              <div className="ms-2 head-icons">
                                  <a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
                                      <i className="ti ti-chevrons-up"></i>
                                  </a>
                              </div>
                          </div>
                          
          
                          <ul className="mb-3 border-b nav nav-tabs nav-tabs-solid bg-transparent">
                              <li className="nav-item">
                                  <a className="nav-link" href="/profile-settings"><i className="me-2 ti ti-settings"></i>General Settings</a>
                              </li>
                              <li className="nav-item">
                                  <a className="nav-link" href="/bussiness-settings"><i className="me-2 ti ti-world-cog"></i>Website Settings</a>
                              </li>
                              <li className="nav-item">
                                  <a className="nav-link" href="/salary-settings"><i className="me-2 ti ti-device-ipad-horizontal-cog"></i>App Settings</a>
                              </li>
                              <li className="nav-item">
                                  <a className="nav-link" href="/email-settings"><i className="me-2 ti ti-server-cog"></i>System Settings</a>
                              </li>
                              <li className="nav-item">
                                  <a className="nav-link active" href="/payment-gateways"><i className="me-2 ti ti-settings-dollar"></i>Financial Settings</a>
                              </li>
                              <li className="nav-item">
                                  <a className="nav-link" href="/custom-css"><i className="me-2 ti ti-settings-2"></i>Other Settings</a>
                              </li>
                          </ul>
                          <div className="row">
                              <div className="col-xl-3 theiaStickySidebar">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="flex flex-col list-group settings-list">
                                              <a href="/payment-gateways" className="rounded py-2 px-3 inline-flex items-center">Payment Gateways</a>
                                              <a href="/tax-rates" className="rounded py-2 px-3 inline-flex items-center active"><i className="me-2 ti ti-arrow-badge-right"></i>Tax Rates</a>
                                              <a href="/currencies" className="rounded py-2 px-3 inline-flex items-center">Currencies</a>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-9">
                                  <div className="card">
                                      <div className="px-0 mx-3 card-header">
                                          <div className="items-center row g-3">
                                              <div className="col-md-6 col-sm-4">
                                                  <h4>Tax Rates</h4>
                                              </div>
                                              <div className="col-md-6 col-sm-8">
                                                  <div className="flex-wrap flex items-center justify-content-sm-end row-gap-2">
                                                      <a href="javascript:void(0);" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#add_tax_rate"><i className="me-2 ti ti-circle-plus"></i>Add Tax Rate</a>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="pb-0 card-body">
                                          <div className="mb-3 card">
                                              <div className="flex-wrap flex items-center justify-between card-header row-gap-3">
                                                  <h5>Tax Rate List</h5>
                                              </div>
                                              <div className="p-0 card-body">
                                                  <div className="table-responsive">
                                                      <table className="table">
                                                          <thead className="thead-light">
                                                              <tr>
                                                                  <th className="no-sort">
                                                                      <div className="form-check form-check-md">
                                                                          <input className="form-check-input" type="checkbox" id="select-all" />
                                                                      </div>
                                                                  </th>
                                                                  <th>Name</th>
                                                                  <th>Tax Rate</th>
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
                                                                      <h6 className="font-medium flex items-center">
                                                                          VAT
                                                                      </h6>
                                                                  </td>
                                                                  <td>16%</td>
                                                                  <td>
                                                                      <span className="inline-flex items-center badge badge-success badge-xs">
                                                                          <i className="me-1 ti ti-point-filled"></i>Active
                                                                      </span>
                                                                  </td>
                                                                  <td>
                                                                      <div className="inline-flex action-icon">
                                                                          <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_tax_rate"><i className="ti ti-edit"></i></a>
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
                                                                      <h6 className="font-medium flex items-center">
                                                                          GST
                                                                      </h6>
                                                                  </td>
                                                                  <td>14%</td>
                                                                  <td>
                                                                      <span className="inline-flex items-center badge badge-success badge-xs">
                                                                          <i className="me-1 ti ti-point-filled"></i>Active
                                                                      </span>
                                                                  </td>
                                                                  <td>
                                                                      <div className="inline-flex action-icon">
                                                                          <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_tax_rate"><i className="ti ti-edit"></i></a>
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
                                                                      <h6 className="font-medium flex items-center">
                                                                          HST
                                                                      </h6>
                                                                  </td>
                                                                  <td>12%</td>
                                                                  <td>
                                                                      <span className="inline-flex items-center badge badge-success badge-xs">
                                                                          <i className="me-1 ti ti-point-filled"></i>Active
                                                                      </span>
                                                                  </td>
                                                                  <td>
                                                                      <div className="inline-flex action-icon">
                                                                          <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_tax_rate"><i className="ti ti-edit"></i></a>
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
