import { MainWrapper } from "@/components/layout/main-wrapper";

export default function BackupPage() {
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
          						<a className="nav-link" href="/payment-gateways"><i className="me-2 ti ti-settings-dollar"></i>Financial Settings</a>
          					</li>
          					<li className="nav-item">
          						<a className="nav-link active" href="/custom-css"><i className="me-2 ti ti-settings-2"></i>Other Settings</a>
          					</li>
          				</ul>
          				<div className="row">
          					<div className="col-xl-3 theiaStickySidebar">
          						<div className="card">
          							<div className="card-body">
          								<div className="flex flex-col list-group settings-list">
          									<a href="/custom-css" className="rounded py-2 px-3 inline-flex items-center">Custom CSS</a>
          									<a href="/custom-js" className="rounded py-2 px-3 inline-flex items-center">Custom JS</a>
          									<a href="/cronjob" className="rounded py-2 px-3 inline-flex items-center">Cronjob</a>
          									<a href="/storage-settings" className="rounded py-2 px-3 inline-flex items-center">Storage</a>
          									<a href="/ban-ip-address" className="rounded py-2 px-3 inline-flex items-center">Ban IP Address</a>
          									<a href="/backup" className="rounded py-2 px-3 inline-flex items-center active"><i className="me-2 ti ti-arrow-badge-right"></i>Backup</a>
          									<a href="/clear-cache" className="rounded py-2 px-3 inline-flex items-center">Clear Cache</a>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-9">
          						<div className="card">
                                      <div className="px-0 mx-3 card-header">
                                          <div className="flex items-center justify-between">
                                              <h4>Backup</h4>
                                          </div>
                                      </div>
                                      <div className="pb-0 card-body">
                                          <div className="flex items-center justify-between">
                                              <nav className="flex-col nav nav-pills flex-sm-row" role="tablist">
                                                  <a className="flex-sm-fill text-sm-center nav-link tab-dark active" data-bs-toggle="tab"
                                                      role="tab" aria-current="page" href="#system-backup"
                                                      aria-selected="true">System Backup</a>
                                                  <a className="flex-sm-fill text-sm-center nav-link tab-dark" data-bs-toggle="tab" role="tab"
                                                      aria-current="page" href="#database-backup" aria-selected="false">Database Backup</a>
                                              </nav>
                                              <a href="#" className="btn btn-sm btn-primary" data-bs-toggle="modal" data-bs-target="#generate_backup">Generate Backup</a>
                                          </div>
                                          <div className="mt-3 tab-content">
          									<div className="text-gray-500 tab-pane show active" id="system-backup" role="tabpanel">
                                                  <div className="mb-3 card">
                                                      <div className="flex-wrap flex items-center justify-between card-header row-gap-3">
                                                          <h5>System Backup List</h5>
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
                                                                          <th>File Name</th>
                                                                          <th>Date</th>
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
                                                                              <p className="text-sm font-medium text-gray-900">Transaction_Logs_Backup_2024_09_Weekly.txt</p>
                                                                          </td>
                                                                          <td>11 Sep 2024</td>
                                                                          <td>
                                                                              <div className="inline-flex action-icon">
                                                                                  <a href="#" className="me-2"><i className="ti ti-download"></i></a>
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
                                                                              <p className="text-sm font-medium text-gray-900">Scheduled_Tasks_Backup_Sep_2024.txt</p>
                                                                          </td>
                                                                          <td>11 Sep 2024</td>
                                                                          <td>
                                                                              <div className="inline-flex action-icon">
                                                                                  <a href="#" className="me-2"><i className="ti ti-download"></i></a>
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
                                                                              <p className="text-sm font-medium text-gray-900">Employee_Session_Log_Sep_2024.txt</p>
                                                                          </td>
                                                                          <td>11 Sep 2024</td>
                                                                          <td>
                                                                              <div className="inline-flex action-icon">
                                                                                  <a href="#" className="me-2"><i className="ti ti-download"></i></a>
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
          									<div className="text-gray-500 tab-pane show" id="database-backup" role="tabpanel">
                                                  <div className="mb-3 card">
                                                      <div className="flex-wrap flex items-center justify-between card-header row-gap-3">
                                                          <h5>Datebase Backup List</h5>
                                                      </div>
                                                      <div className="p-0 card-body">
                                                          <div className="table-responsive">
                                                              <table className="table">
                                                                  <thead className="thead-light">
                                                                      <tr>
                                                                          <th className="no-sort">
                                                                              <div className="form-check form-check-md">
                                                                                  <input className="form-check-input" type="checkbox" id="select-all2" />
                                                                              </div>
                                                                          </th>
                                                                          <th>File Name</th>
                                                                          <th>Date</th>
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
                                                                              <p className="text-sm font-medium text-gray-900">Full_Database_Backup_2024-09-11.sql</p>
                                                                          </td>
                                                                          <td>11 Sep 2024</td>
                                                                          <td>
                                                                              <div className="inline-flex action-icon">
                                                                                  <a href="#" className="me-2"><i className="ti ti-download"></i></a>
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
                                                                              <p className="text-sm font-medium text-gray-900">Full_Database_Backup_2024-09-11.sql</p>
                                                                          </td>
                                                                          <td>11 Sep 2024</td>
                                                                          <td>
                                                                              <div className="inline-flex action-icon">
                                                                                  <a href="#" className="me-2"><i className="ti ti-download"></i></a>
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
                                                                              <p className="text-sm font-medium text-gray-900">Full_Database_Backup_2024-09-11.sql</p>
                                                                          </td>
                                                                          <td>11 Sep 2024</td>
                                                                          <td>
                                                                              <div className="inline-flex action-icon">
                                                                                  <a href="#" className="me-2"><i className="ti ti-download"></i></a>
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
