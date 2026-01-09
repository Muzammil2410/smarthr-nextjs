import { MainWrapper } from "@/components/layout/main-wrapper";

export default function TestimonialsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
                          
                          <div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
                              <div className="my-auto mb-2">
                                  <h2 className="mb-1">Testimonials</h2>
                                  <nav>
                                      <ol className="mb-0 breadcrumb">
                                          <li className="breadcrumb-item">
                                              <a href="/dashboard"><i className="ti ti-smart-home"></i></a>
                                          </li>
                                          <li className="breadcrumb-item">
                                              Content
                                          </li>
                                          <li className="breadcrumb-item active" aria-current="page">Testimonials</li>
                                      </ol>
                                  </nav>
                              </div>
                              <div className="flex-wrap flex items-center my-xl-auto right-content">
                                  <div className="mb-2">
                                      <a href="#" data-bs-toggle="modal" data-bs-target="#add_testimonials" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Testimonial</a>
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
                                  <h5>Testimonials List</h5>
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
                                                  <th>Author</th>
                                                  <th>Role</th>
                                                  <th>Content</th>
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
                                                  <td>
                                                      <div className="flex items-center file-name-icon">
                                                          <a href="#" className="border avatar avatar-md avatar-rounded">
                                                              <img src="/assets/img/testimonials/user-01.jpg" className="img-fluid" alt="img" />
                                                          </a>
                                                          <div className="ms-2">
                                                              <h6 className="font-medium"><a href="#">Ivan Lucas</a></h6>
                                                          </div>
                                                      </div>
                                                  </td>
                                                  <td>HR Manager</td>
                                                  <td>This system streamlined our HR processes, saving us time and boosting team efficiency.</td>
                                                  <td>12 Sep 2024</td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" data-bs-toggle="modal" data-bs-target="#edit_testimonials" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                      <div className="flex items-center file-name-icon">
                                                          <a href="#" className="border avatar avatar-md avatar-rounded">
                                                              <img src="/assets/img/testimonials/user-02.jpg" className="img-fluid" alt="img" />
                                                          </a>
                                                          <div className="ms-2">
                                                              <h6 className="font-medium"><a href="#">John Mason</a></h6>
                                                          </div>
                                                      </div>
                                                  </td>
                                                  <td>HR Manager</td>
                                                  <td>This system has made payroll and attendance tracking so much easier for our team</td>
                                                  <td>24 Oct 2024</td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" data-bs-toggle="modal" data-bs-target="#edit_testimonials" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                      <div className="flex items-center file-name-icon">
                                                          <a href="#" className="border avatar avatar-md avatar-rounded">
                                                              <img src="/assets/img/testimonials/user-03.jpg" className="img-fluid" alt="img" />
                                                          </a>
                                                          <div className="ms-2">
                                                              <h6 className="font-medium"><a href="#">Susan Hill</a></h6>
                                                          </div>
                                                      </div>
                                                  </td>
                                                  <td>HR Manager</td>
                                                  <td>We've significantly reduced paperwork and manual errors since implementing this platform</td>
                                                  <td>18 Feb 2024</td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" data-bs-toggle="modal" data-bs-target="#edit_testimonials" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                      <div className="flex items-center file-name-icon">
                                                          <a href="#" className="border avatar avatar-md avatar-rounded">
                                                              <img src="/assets/img/testimonials/user-04.jpg" className="img-fluid" alt="img" />
                                                          </a>
                                                          <div className="ms-2">
                                                              <h6 className="font-medium"><a href="#">Gary Payton</a></h6>
                                                          </div>
                                                      </div>
                                                  </td>
                                                  <td>HR Manager</td>
                                                  <td>Managing employee leave requests and benefits is now a hassle-free process</td>
                                                  <td>17 Oct 2024</td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" data-bs-toggle="modal" data-bs-target="#edit_testimonials" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                      <div className="flex items-center file-name-icon">
                                                          <a href="#" className="border avatar avatar-md avatar-rounded">
                                                              <img src="/assets/img/testimonials/user-05.jpg" className="img-fluid" alt="img" />
                                                          </a>
                                                          <div className="ms-2">
                                                              <h6 className="font-medium"><a href="#">Jennifer Vaughn</a></h6>
                                                          </div>
                                                      </div>
                                                  </td>
                                                  <td>HR Manager</td>
                                                  <td>This platform has drastically cut down the time we spend on recruitment and onboarding.</td>
                                                  <td>20 Jul 2024</td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" data-bs-toggle="modal" data-bs-target="#edit_testimonials" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                      <div className="flex items-center file-name-icon">
                                                          <a href="#" className="border avatar avatar-md avatar-rounded">
                                                              <img src="/assets/img/testimonials/user-06.jpg" className="img-fluid" alt="img" />
                                                          </a>
                                                          <div className="ms-2">
                                                              <h6 className="font-medium"><a href="#">Ricky Easley</a></h6>
                                                          </div>
                                                      </div>
                                                  </td>
                                                  <td>HR Manager</td>
                                                  <td>The system's ease of use has greatly improved our HR team's productivity.</td>
                                                  <td>10 Apr 2024</td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" data-bs-toggle="modal" data-bs-target="#edit_testimonials" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                      <div className="flex items-center file-name-icon">
                                                          <a href="#" className="border avatar avatar-md avatar-rounded">
                                                              <img src="/assets/img/testimonials/user-07.jpg" className="img-fluid" alt="img" />
                                                          </a>
                                                          <div className="ms-2">
                                                              <h6 className="font-medium"><a href="#">David Rodriguez</a></h6>
                                                          </div>
                                                      </div>
                                                  </td>
                                                  <td>HR Manager</td>
                                                  <td>The platform allows me to update my personal details and view my payslips instantly</td>
                                                  <td>29 Aug 2024</td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" data-bs-toggle="modal" data-bs-target="#edit_testimonials" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                      <div className="flex items-center file-name-icon">
                                                          <a href="#" className="border avatar avatar-md avatar-rounded">
                                                              <img src="/assets/img/testimonials/user-08.jpg" className="img-fluid" alt="img" />
                                                          </a>
                                                          <div className="ms-2">
                                                              <h6 className="font-medium"><a href="#">Dennis Lorenzo</a></h6>
                                                          </div>
                                                      </div>
                                                  </td>
                                                  <td>Employee</td>
                                                  <td>Submitting my timesheets and checking my attendance is super easy with this tool.</td>
                                                  <td>22 Feb 2024</td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" data-bs-toggle="modal" data-bs-target="#edit_testimonials" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                      <div className="flex items-center file-name-icon">
                                                          <a href="#" className="border avatar avatar-md avatar-rounded">
                                                              <img src="/assets/img/testimonials/user-09.jpg" className="img-fluid" alt="img" />
                                                          </a>
                                                          <div className="ms-2">
                                                              <h6 className="font-medium"><a href="#">Barry Ducote</a></h6>
                                                          </div>
                                                      </div>
                                                  </td>
                                                  <td>Manager</td>
                                                  <td>Enhanced employee performance tracking and simplified payroll management effortlessly.</td>
                                                  <td>03 Nov 2024</td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" data-bs-toggle="modal" data-bs-target="#edit_testimonials" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                      <div className="flex items-center file-name-icon">
                                                          <a href="#" className="border avatar avatar-md avatar-rounded">
                                                              <img src="/assets/img/testimonials/user-10.jpg" className="img-fluid" alt="img" />
                                                          </a>
                                                          <div className="ms-2">
                                                              <h6 className="font-medium"><a href="#">Judy Walton</a></h6>
                                                          </div>
                                                      </div>
                                                  </td>
                                                  <td>Employee</td>
                                                  <td>It’s great to see all my benefits and compensation details in one user-friendly interface.</td>
                                                  <td>17 Dec 2024</td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" data-bs-toggle="modal" data-bs-target="#edit_testimonials" className="me-2"><i className="ti ti-edit"></i></a>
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
