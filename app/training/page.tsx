import { MainWrapper } from "@/components/layout/main-wrapper";

export default function TrainingPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Training</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Performance
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Add Training</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="mb-2">
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_training" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Training	</a>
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
          						<h5>Training List</h5>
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
          										<th>Training Type</th>
          										<th>Trainer</th>
          										<th>Employee</th>
          										<th>Time Duration</th>
          										<th>Description</th>
          										<th>Cost</th>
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
          											Git Training
          										</td>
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
          											<div className="avatar-list-stacked avatar-group-sm">
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-01.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-02.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-03.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-04.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-05.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 bg-primary text-xs rounded-full avatar group-counts">
          											    +4
          											</span>
          											</div>
          										</td>
          										<td>12 Jan 2024 - 12 Feb 2024</td>
          										<td>Version control and code collaboration.</td>
          										<td>$200</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_training"><i className="ti ti-edit"></i></a>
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
          											HTML Training
          										</td>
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
          											<div className="avatar-list-stacked avatar-group-sm">
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-30.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-28.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-03.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-07.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-09.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 bg-primary text-xs rounded-full avatar group-counts">
          											    +3
          											</span>
          											</div>
          										</td>
          										<td>17 Jan 2024 - 17 Feb 2024</td>
          										<td>Basics of web page structure and markup.</td>
          										<td>$100</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_training"><i className="ti ti-edit"></i></a>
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
          											React Training
          										</td>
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
          											<div className="avatar-list-stacked avatar-group-sm">
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-32.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-21.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-01.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-05.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-18.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 bg-primary text-xs rounded-full avatar group-counts">
          											    +6
          											</span>
          											</div>
          										</td>
          										<td>10 Feb 2024 - 10 Mar 2024</td>
          										<td>Dynamic web applications with components</td>
          										<td>$300</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_training"><i className="ti ti-edit"></i></a>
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
          											Nodejs Training
          										</td>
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
          											<div className="avatar-list-stacked avatar-group-sm">
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-28.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-19.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-11.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-22.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-17.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 bg-primary text-xs rounded-full avatar group-counts">
          											    +5
          											</span>
          											</div>
          										</td>
          										<td>20 Feb 2024 - 20 Mar 2024</td>
          										<td>Building scalable server-side applications</td>
          										<td>$250</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_training"><i className="ti ti-edit"></i></a>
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
          											Vuejs Training
          										</td>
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
          											<div className="avatar-list-stacked avatar-group-sm">
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-23.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-13.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-12.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-25.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-19.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 bg-primary text-xs rounded-full avatar group-counts">
          											    +7
          											</span>
          											</div>
          										</td>
          										<td>16 Mar 2024 - 16 Apr 2024</td>
          										<td>Interactive single-page applications</td>
          										<td>$280</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_training"><i className="ti ti-edit"></i></a>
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
